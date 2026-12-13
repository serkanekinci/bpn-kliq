import type {Candidate, FamilyMember} from '@/types/family';
import {tryMoney} from '@/types/money';
import type {PermissionSettings} from '@/types/permissions';
import {ServiceError} from '@/utils/errors';
import children from './fixtures/children.json';

export const delay = () => new Promise<void>((resolve) => setTimeout(resolve, 250));
export const members: FamilyMember[] = children.registeredChildren.map((member) => {
    const {status} = member;
    if (status !== 'ACTIVE' && status !== 'PENDING_APPROVAL') {
        throw new Error(`Invalid member status: ${status}`);
    }
    const {iban, balanceInMinorUnits, card} = member.account;
    return {
        ...member,
        status,
        account: {
            iban,
            balance: tryMoney(balanceInMinorUnits),
            card: {cardId: card.cardId, maskedCardNumber: card.maskedCardNumber},
        },
    };
});
export const candidates: Candidate[] = children.availableToAddChildren.map((candidate) => {
    const {verificationScenario} = candidate;
    if (
        verificationScenario !== 'SUCCESS' &&
        verificationScenario !== 'ERROR_AGE_LIMIT' &&
        verificationScenario !== 'ERROR_MERNIS_CONTRACT'
    )
        throw new Error('Invalid invite scenario');
    return {...candidate, verificationScenario};
});
export const savedPermissions = new Map<string, PermissionSettings>();

export function requireMember(id: string, activeOnly = false) {
    const member = members.find((item) => item.id === id);
    if (!member || (activeOnly && member.status !== 'ACTIVE'))
        throw new ServiceError('ACCOUNT_NOT_FOUND');
    return member;
}
