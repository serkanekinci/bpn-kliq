import children from '@/mocks/fixtures/children.json';
import {candidates, delay, members, requireMember, savedPermissions} from '@/mocks/store';
import type {FamilyMember, InviteInput, InviteResult} from '@/types/family';
import {tryMoney} from '@/types/money';
import {ServiceError} from '@/utils/errors';

export const maxChildren = children.parentInfo.maxAllowedChildren;
const reminders = new Map<string, number>();

function snapshot(member: FamilyMember): FamilyMember {
    return {...member, account: {...member.account, card: {...member.account.card}}};
}

export const familyService = {
    async listChildren() {
        await delay();
        return members.map(snapshot);
    },
    async child(id: string) {
        await delay();
        return snapshot(requireMember(id, true));
    },
    async closeAccount(id: string) {
        await delay();
        const member = requireMember(id);
        members.splice(members.indexOf(member), 1);
        savedPermissions.delete(id);
        reminders.delete(id);
        if (!candidates.some((item) => item.identityNumber === member.identityNumber)) {
            candidates.push({
                ...member,
                verificationScenario: 'SUCCESS',
            });
        }
        return snapshot(member);
    },
    async sendReminder(id: string) {
        await delay();
        if (!members.some((item) => item.id === id && item.status === 'PENDING_APPROVAL'))
            throw new ServiceError('PENDING_NOT_FOUND');
        const count = (reminders.get(id) ?? 0) + 1;
        reminders.set(id, count);
        return {count, lastSentAt: new Date().toISOString()};
    },
    async inviteChild(input: InviteInput): Promise<InviteResult> {
        await delay();
        if (members.some((item) => item.identityNumber === input.identityNumber))
            return {kind: 'DUPLICATE'};
        const candidate = candidates.find((item) => item.identityNumber === input.identityNumber);
        if (!candidate) return {kind: 'NOT_FOUND'};
        const {verificationScenario, ...person} = candidate;

        if (verificationScenario !== 'SUCCESS')
            return {kind: 'REJECTED', reason: verificationScenario, name: person.fullName};
        if (members.length >= maxChildren) throw new ServiceError('MEMBER_LIMIT');
        const member: FamilyMember = {
            ...person,
            ...input,
            avatarUrl: '',
            status: 'PENDING_APPROVAL',
            addedAt: new Date().toISOString(),
            account: {
                iban: '',
                balance: tryMoney(0),
                card: {cardId: person.id, maskedCardNumber: null},
            },
        };
        members.push(member);
        return {kind: 'SUCCESS', member: snapshot(member)};
    },
};
