import type {Money} from './money';

type Person = {
    id: string;
    fullName: string;
    identityNumber: string;
    avatarUrl: string;
    maskedIdentityNumber: string;
    birthDate: string;
    age: number;
};

export type FamilyMember = Person & {
    status: 'ACTIVE' | 'PENDING_APPROVAL';
    addedAt: string;
    phone?: string;
    countryCode?: string;
    account: {
        iban: string;
        balance: Money;
        card: { cardId: string; maskedCardNumber: string | null };
    };
};

export type RejectionReason = 'ERROR_MERNIS_CONTRACT' | 'ERROR_AGE_LIMIT';
export type Candidate = Person & { verificationScenario: 'SUCCESS' | RejectionReason };
export type InviteInput = { identityNumber: string; phone: string; countryCode: string };
export type InviteResult =
    | { kind: 'SUCCESS'; member: FamilyMember }
    | { kind: 'REJECTED'; reason: RejectionReason; name: string }
    | { kind: 'DUPLICATE' }
    | { kind: 'NOT_FOUND' };
