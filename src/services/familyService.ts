import childrenFixture from '../data/children.json';
import transactionsFixture from '../data/transactions.json';
import permissionsFixture from '../data/permissions.json';
import type {PermissionSettings} from '../types/permissions';
import {clonePermissionSettings} from '../types/permissions';

export type Child = (typeof childrenFixture.registeredChildren)[number] & {
    status: string;
    identityNumber?: string;
};
export type Candidate = (typeof childrenFixture.availableToAddChildren)[number] & {
    identityNumber?: string;
    phone?: string;
    countryCode?: string;
    account?: Child['account'];
};
export type CandidateExpectedModal = Candidate['expectedModal'];
export type FamilyMember =
    Child | (Candidate & { status: string; addedAt: string; account: Child['account'] });
export type Transaction = (typeof transactionsFixture.transactionsByChild.chd_101.items)[number];
const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value));
const delay = () => new Promise<void>((resolve) => setTimeout(resolve, 250));
// Identity numbers in this fixture are deterministic synthetic values for local flows.
const registered = clone(childrenFixture.registeredChildren) as FamilyMember[];
const candidateData = clone(childrenFixture.availableToAddChildren) as Candidate[];
const activeChildren = () => registered;
const savedPermissions = new Map<string, PermissionSettings>();
const sentReminders = new Map<string, { count: number; lastSentAt: string }>();
export const candidates = candidateData;
export const parent = childrenFixture.parentInfo;
const permissionDefaults = permissionsFixture.permissionsByChild.chd_101;

function createPermissionSettings(childId: string): PermissionSettings {
    const document = clone(permissionDefaults);
    const member = activeChildren().find((item) => item.id === childId);
    const cardTab = document.tabs.find((tab) => tab.tabId === 'CARD_PERMISSIONS');
    if (cardTab?.cardSummary && member?.account.card) {
        cardTab.cardSummary.maskedNumber = member.account.card.maskedCardNumber;
        cardTab.cardSummary.cardName = `${member.fullName.split(' ')[0]}'ın Genç Kartı`;
        cardTab.cardSummary.badge = cardTab.masterToggle.isEnabled ? 'AKTİF' : 'PASİF';
    }
    return {
        document,
        wallet: {
            sendMoney: {enabled: false, limit: '1000000.00'},
            receiveMoney: {enabled: false, limit: '1000000.00'},
            payments: {enabled: false, limit: '1000000.00'},
        },
        physicalCardLimit: '1000000.00',
        virtualCard: {
            active: document.virtualCard.masterToggle.isEnabled,
            spendingLimit: '1000000.00',
            internetShopping:
                document.virtualCard.permissions.find(
                    (permission) => permission.id === 'perm_virtual_ecommerce',
                )?.isEnabled ?? false,
            internationalUse:
                document.virtualCard.permissions.find(
                    (permission) => permission.id === 'perm_virtual_international',
                )?.isEnabled ?? false,
        },
    };
}

function requireChild(id: string) {
    const child = activeChildren().find((item) => item.id === id);
    if (!child || child.status !== 'ACTIVE') throw new Error('Çocuk hesabı bulunamadı.');
    return child;
}

function addClosedMemberToCandidates(member: FamilyMember) {
    if (
        !member.identityNumber ||
        candidateData.some((candidate) => candidate.identityNumber === member.identityNumber)
    ) {
        return;
    }

    candidateData.push({
        id: member.id,
        fullName: member.fullName,
        maskedIdentityNumber: member.maskedIdentityNumber,
        birthDate: member.birthDate,
        age: member.age,
        avatarUrl: member.avatarUrl ?? '',
        verificationScenario: 'SUCCESS',
        expectedModal: {
            type: 'SUCCESS',
            title: 'Çocuk Ekleme İşlemi Başarılı',
            message: `${member.fullName} başarıyla aile hesabınıza tanımlanmıştır. Artık hesap hareketlerini ve izinlerini yönetebilirsiniz.`,
            primaryButtonText: 'Çocuklarıma Git',
            secondaryButtonText: 'İzinleri Düzenle',
        },
        identityNumber: member.identityNumber,
    } as Candidate);
}

export const familyService = {
    async listChildren() {
        await delay();
        return clone(activeChildren());
    },
    async child(id: string) {
        await delay();
        return clone(requireChild(id));
    },
    async closeAccount(childId: string) {
        await delay();
        const childIndex = activeChildren().findIndex((item) => item.id === childId);
        if (childIndex < 0) throw new Error('Çocuk hesabı bulunamadı.');
        const [removedChild] = activeChildren().splice(childIndex, 1);
        addClosedMemberToCandidates(removedChild);
        savedPermissions.delete(childId);
        sentReminders.delete(childId);
        return clone(removedChild);
    },
    async sendReminder(childId: string) {
        await delay();
        const member = activeChildren().find((item) => item.id === childId);
        if (!member || member.status === 'ACTIVE')
            throw new Error('Hatırlatma gönderilecek bekleyen bir üyelik bulunamadı.');
        const previous = sentReminders.get(childId);
        const reminder = {count: (previous?.count ?? 0) + 1, lastSentAt: new Date().toISOString()};
        sentReminders.set(childId, reminder);
        return clone(reminder);
    },
    async inviteChild(input: { identityNumber: string; phone: string; countryCode: string }) {
        await delay();
        const existing = activeChildren().find((item) => item.identityNumber === input.identityNumber);
        if (existing) return {kind: 'DUPLICATE' as const, member: clone(existing)};
        const candidate = candidates.find((item) => item.identityNumber === input.identityNumber);
        if (!candidate) return {kind: 'NOT_FOUND' as const};
        if (candidate.verificationScenario !== 'SUCCESS')
            return {
                kind: 'REJECTED' as const,
                candidate: clone(candidate),
                modal: clone(candidate.expectedModal),
            };
        if (activeChildren().length >= parent.maxAllowedChildren)
            throw new Error('Aile üyesi sınırına ulaştınız.');
        const template = clone(childrenFixture.registeredChildren[1].account);
        const member = {
            ...clone(candidate),
            avatarUrl: '',
            status: 'PENDING_APPROVAL',
            addedAt: new Date().toISOString(),
            phone: input.phone,
            countryCode: input.countryCode,
            account: {
                ...template,
                accountNumber: '',
                iban: '',
                balance: 0,
                formattedBalance: '0,00 TL',
                card: {
                    ...template.card,
                    cardId: candidate.id,
                    maskedCardNumber: 'Kart henüz tanımlanmadı',
                },
            },
        };
        activeChildren().push(member);
        return {
            kind: 'SUCCESS' as const,
            member: clone(member),
            candidate: clone(candidate),
            modal: clone(candidate.expectedModal),
        };
    },
    async transactions(childId: string): Promise<Transaction[]> {
        await delay();
        requireChild(childId);
        const records = transactionsFixture.transactionsByChild as Record<
            string,
            { items: Transaction[] }
        >;
        return clone(records[childId]?.items ?? []);
    },
    async permissions(childId: string): Promise<PermissionSettings> {
        await delay();
        if (!activeChildren().some((item) => item.id === childId)) {
            throw new Error('Çocuk hesabı bulunamadı.');
        }
        if (!savedPermissions.has(childId)) {
            savedPermissions.set(childId, createPermissionSettings(childId));
        }
        return clonePermissionSettings(savedPermissions.get(childId)!);
    },
    async savePermissions(childId: string, state: PermissionSettings) {
        await delay();
        if (!activeChildren().some((item) => item.id === childId)) {
            throw new Error('Çocuk hesabı bulunamadı.');
        }
        const limits = [
            ...Object.values(state.wallet)
                .filter((operation) => operation.enabled)
                .map((operation) => operation.limit),
            state.physicalCardLimit,
            state.virtualCard.spendingLimit,
        ];
        if (limits.some((value) => !/^\d+(\.\d{1,2})?$/.test(value) || Number(value) < 0)) {
            throw new Error('Geçerli bir limit girin.');
        }
        const saved = clonePermissionSettings(state);
        const cardTab = saved.document.tabs.find((tab) => tab.tabId === 'CARD_PERMISSIONS');
        if (cardTab?.cardSummary) {
            cardTab.cardSummary.badge = cardTab.masterToggle.isEnabled ? 'AKTİF' : 'PASİF';
        }
        savedPermissions.set(childId, saved);
        return clonePermissionSettings(saved);
    },
};
