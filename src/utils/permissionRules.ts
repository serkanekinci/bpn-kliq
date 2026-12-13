import type {PermissionDraft, PermissionSettings, WalletKey} from '@/types/permissions';

export function validLimits(settings: PermissionDraft): settings is PermissionSettings {
    return [
        ...Object.values(settings.limits),
        ...Object.values(settings.wallet).map((item) => item.limit),
    ].every(
        (limit) =>
            limit?.currency === 'TRY' &&
            Number.isSafeInteger(limit.amountInMinorUnits) &&
            limit.amountInMinorUnits >= 0,
    );
}

export function hasChanges(draft: PermissionDraft, saved: PermissionSettings) {
    return (
        Object.entries(saved.enabled).some(
            ([key, value]) => draft.enabled[key as keyof typeof saved.enabled] !== value,
        ) ||
        draft.limits.physicalCard?.amountInMinorUnits !==
        saved.limits.physicalCard.amountInMinorUnits ||
        draft.limits.virtualCard?.amountInMinorUnits !== saved.limits.virtualCard.amountInMinorUnits ||
        (Object.keys(saved.wallet) as WalletKey[]).some((key) => {
            const a = draft.wallet[key],
                b = saved.wallet[key];
            return a.enabled !== b.enabled || a.limit?.amountInMinorUnits !== b.limit.amountInMinorUnits;
        })
    );
}
