import {type LocaleKey, t} from '@/locales';

const messages = {
    ACCOUNT_NOT_FOUND: 'family.accountNotFound',
    MEMBER_LIMIT: 'family.memberLimitReached',
    PENDING_NOT_FOUND: 'family.pendingMemberNotFound',
    INVALID_LIMIT: 'permissions.invalidLimit',
    TRANSACTION_NOT_FOUND: 'transactions.notFoundError',
} as const satisfies Record<string, LocaleKey>;

export class ServiceError extends Error {
    constructor(readonly code: keyof typeof messages) {
        super(code);
    }
}

export function errorMessage(reason: unknown, fallback: LocaleKey) {
    return t(reason instanceof ServiceError ? messages[reason.code] : fallback);
}
