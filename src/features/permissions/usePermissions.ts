import {useCallback, useRef, useState} from 'react';
import {familyService} from '../../services/familyService';
import {useResource} from '../../hooks/useResource';
import {clonePermissionState, type PermissionState} from '../../types/permissions';

type WalletKey = keyof PermissionState['wallet'];
type CardKey = keyof PermissionState['physicalCard'];

export function usePermissions(childId: string) {
    const resource = useResource(useCallback(() => familyService.permissions(childId), [childId]));
    const [draftsByChild, setDraftsByChild] = useState<Record<string, PermissionState>>({});
    const [savedByChild, setSavedByChild] = useState<Record<string, PermissionState>>({});
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState('');
    const [toast, setToast] = useState(false);
    const busy = useRef(false);

    const draft = draftsByChild[childId] ?? resource.data;
    const saved = savedByChild[childId] ?? resource.data;

    const updateDraft = useCallback(
        (update: (current: PermissionState) => PermissionState) => {
            setDraftsByChild((current) => {
                const base = current[childId] ?? resource.data;
                if (!base) return current;
                return {...current, [childId]: update(clonePermissionState(base))};
            });
        },
        [childId, resource.data],
    );

    const toggleWallet = (key: WalletKey, enabled: boolean) => {
        updateDraft((current) => ({
            ...current,
            wallet: {...current.wallet, [key]: {...current.wallet[key], enabled}},
        }));
    };

    const setWalletLimit = (key: WalletKey, limit: string) => {
        updateDraft((current) => ({
            ...current,
            wallet: {...current.wallet, [key]: {...current.wallet[key], limit}},
        }));
    };

    const toggleCard = (kind: 'physicalCard' | 'virtualCard', key: CardKey, enabled: boolean) => {
        updateDraft((current) => ({...current, [kind]: {...current[kind], [key]: enabled}}));
    };

    const setCardLimit = (kind: 'physicalCard' | 'virtualCard', limit: string) => {
        updateDraft((current) => ({...current, [kind]: {...current[kind], spendingLimit: limit}}));
    };

    const save = async () => {
        if (!draft || busy.current) return;
        busy.current = true;
        setSaving(true);
        setSaveError('');
        try {
            const result = await familyService.savePermissions(childId, draft);
            const savedState = clonePermissionState(result);
            setSavedByChild((current) => ({...current, [childId]: savedState}));
            setDraftsByChild((current) => ({...current, [childId]: clonePermissionState(savedState)}));
            setToast(true);
        } catch (reason) {
            setSaveError(reason instanceof Error ? reason.message : 'Kaydedilemedi.');
        } finally {
            busy.current = false;
            setSaving(false);
        }
    };

    const dismissToast = () => setToast(false);

    return {
        ...resource,
        draft,
        saved,
        saving,
        saveError,
        toast,
        dismissToast,
        toggleWallet,
        setWalletLimit,
        toggleCard,
        setCardLimit,
        save,
        dirty: !!draft && !!saved && JSON.stringify(draft) !== JSON.stringify(saved),
    };
}
