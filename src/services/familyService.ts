import childrenFixture from '../data/children.json';
import transactionsFixture from '../data/transactions.json';
import permissionsFixture from '../data/permissions.json';
export type Child = typeof childrenFixture.registeredChildren[number];
export type Candidate = typeof childrenFixture.availableToAddChildren[number];
export type Transaction = typeof transactionsFixture.transactionsByChild.chd_101.items[number];
export type PermissionGroup = typeof permissionsFixture.permissionsByChild.chd_101.tabs[number];
export type PermissionState = { values: Record<string, boolean>; limits: Record<string, string> };
const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value));
const delay = () => new Promise<void>(resolve => setTimeout(resolve, 350));
const children = clone(childrenFixture.registeredChildren);
const savedPermissions = new Map<string, PermissionState>();
export const candidates = childrenFixture.availableToAddChildren;
export const parent = childrenFixture.parentInfo;
export const permissionGroups = permissionsFixture.permissionsByChild.chd_101.tabs;
function requireChild(id: string) {
  const child = children.find(item => item.id === id);
  if (!child) throw new Error('Çocuk hesabı bulunamadı.');
  return child;
}
export const familyService = {
  async listChildren() { await delay(); return clone(children); },
  async child(id: string) { await delay(); return clone(requireChild(id)); },
  async addChild(candidateId: string): Promise<Candidate> {
    await delay();
    const candidate = candidates.find(item => item.id === candidateId);
    if (!candidate) throw new Error('Kayıt bulunamadı.');
    if (candidate.verificationScenario !== 'SUCCESS') return clone(candidate);
    if (children.some(item => item.id === candidate.id)) return clone(candidate);
    if (children.length >= parent.maxAllowedChildren) throw new Error('Aile üyesi sınırına ulaştınız.');
    const template = clone(childrenFixture.registeredChildren[1].account);
    children.push({ ...candidate, status: 'ACTIVE', addedAt: new Date().toISOString(),
      account: { ...template, accountNumber: '', iban: '', card: { ...template.card, cardId: candidate.id, maskedCardNumber: 'Kart henüz tanımlanmadı' } } });
    return clone(candidate);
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
      permissionGroups.forEach(group => {
        values[group.masterToggle.id] = childId === 'chd_101' && group.masterToggle.isEnabled;
        group.permissions.forEach(permission => { values[permission.id] = childId === 'chd_101' && permission.isEnabled; });
      });
      savedPermissions.set(childId, { values, limits: { account: '1000000', card: '1000000', virtual: '0' } });
    }
    return clone(savedPermissions.get(childId)!);
  },
  async savePermissions(childId: string, state: PermissionState) {
    await delay(); requireChild(childId);
    if (Object.values(state.limits).some(value => !/^\d+(\.\d{1,2})?$/.test(value) || Number(value) < 0)) throw new Error('Geçerli bir limit girin.');
    savedPermissions.set(childId, clone(state));
    return clone(state);
  },
};
