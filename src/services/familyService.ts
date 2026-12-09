import childrenFixture from '../data/children.json';
import transactionsFixture from '../data/transactions.json';
import permissionsFixture from '../data/permissions.json';

export type Child = typeof childrenFixture.registeredChildren[number] & { status: string; identityNumber?: string };
export type Candidate = typeof childrenFixture.availableToAddChildren[number] & { identityNumber?: string; phone?: string; countryCode?: string; account?: Child['account'] };
export type FamilyMember = Child | (Candidate & { status: string; addedAt: string; account: Child['account'] });
export type Transaction = typeof transactionsFixture.transactionsByChild.chd_101.items[number];
export type PermissionGroup = typeof permissionsFixture.permissionsByChild.chd_101.tabs[number];
export type PermissionState = { values: Record<string, boolean>; limits: Record<string, string> };
const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value));
const delay = () => new Promise<void>(resolve => setTimeout(resolve, 250));
// Identity numbers in this fixture are deterministic synthetic values for local flows.
const registered = clone(childrenFixture.registeredChildren) as FamilyMember[];
const candidateData = clone(childrenFixture.availableToAddChildren) as Candidate[];
let emptyScenario = false;
let scenarioChildren: FamilyMember[] = [];
const activeChildren = () => emptyScenario ? scenarioChildren : registered;
const savedPermissions = new Map<string, PermissionState>();
const sentReminders = new Map<string, { count: number; lastSentAt: string }>();
export const candidates = candidateData;
export const parent = childrenFixture.parentInfo;
export const permissionGroups = permissionsFixture.permissionsByChild.chd_101.tabs;
function requireChild(id: string) {
  const child = activeChildren().find(item => item.id === id);
  if (!child || child.status !== 'ACTIVE') throw new Error('Çocuk hesabı bulunamadı.');
  return child;
}
export const familyService = {
  isEmptyScenario: () => emptyScenario,
  setEmptyScenario(enabled: boolean) {
    if (enabled && !emptyScenario) scenarioChildren = [];
    emptyScenario = enabled;
  },
  async listChildren() { await delay(); return clone(activeChildren()); },
  async child(id: string) { await delay(); return clone(requireChild(id)); },
  async sendReminder(childId: string) {
    await delay();
    const member = activeChildren().find(item => item.id === childId);
    if (!member || member.status === 'ACTIVE') throw new Error('Hatırlatma gönderilecek bekleyen bir üyelik bulunamadı.');
    const previous = sentReminders.get(childId);
    const reminder = { count: (previous?.count ?? 0) + 1, lastSentAt: new Date().toISOString() };
    sentReminders.set(childId, reminder);
    return clone(reminder);
  },
  async inviteChild(input: { identityNumber: string; phone: string; countryCode: string }) {
    await delay();
    const existing = activeChildren().find(item => item.identityNumber === input.identityNumber);
    if (existing) return { kind: 'DUPLICATE' as const, member: clone(existing) };
    const candidate = candidates.find(item => item.identityNumber === input.identityNumber);
    if (!candidate) return { kind: 'NOT_FOUND' as const };
    if (candidate.verificationScenario !== 'SUCCESS') return { kind: 'REJECTED' as const, candidate: clone(candidate) };
    if (activeChildren().length >= parent.maxAllowedChildren) throw new Error('Aile üyesi sınırına ulaştınız.');
    const template = clone(childrenFixture.registeredChildren[1].account);
    const member = { ...clone(candidate), avatarUrl: '', status: 'PENDING_APPROVAL', addedAt: new Date().toISOString(), phone: input.phone, countryCode: input.countryCode,
      account: { ...template, accountNumber: '', iban: '', balance: 0, formattedBalance: '0,00 TL', card: { ...template.card, cardId: candidate.id, maskedCardNumber: 'Kart henüz tanımlanmadı' } } };
    activeChildren().push(member);
    return { kind: 'SUCCESS' as const, member: clone(member) };
  },
  async transactions(childId: string): Promise<Transaction[]> {
    await delay(); requireChild(childId);
    const records = transactionsFixture.transactionsByChild as Record<string, { items: Transaction[] }>;
    return clone(records[childId]?.items ?? []);
  },
  async permissions(childId: string): Promise<PermissionState> {
    await delay(); requireChild(childId);
    if (!savedPermissions.has(childId)) {
      const values: Record<string, boolean> = {};
      permissionGroups.forEach(group => { values[group.masterToggle.id] = childId === 'chd_101' && group.masterToggle.isEnabled; group.permissions.forEach(permission => { values[permission.id] = childId === 'chd_101' && permission.isEnabled; }); });
      savedPermissions.set(childId, { values, limits: { account: '1000000', card: '1000000', virtual: '0' } });
    }
    return clone(savedPermissions.get(childId)!);
  },
  async savePermissions(childId: string, state: PermissionState) {
    await delay(); requireChild(childId);
    if (Object.values(state.limits).some(value => !/^\d+(\.\d{1,2})?$/.test(value) || Number(value) < 0)) throw new Error('Geçerli bir limit girin.');
    savedPermissions.set(childId, clone(state)); return clone(state);
  },
};
