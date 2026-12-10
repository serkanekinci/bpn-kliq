import {useCallback, useRef, useState} from 'react';
import {familyService} from '../../services/familyService';
import {useResource} from '../../hooks/useResource';
import {
  clonePermissionSettings,
  type PermissionSettings,
  type PermissionTab,
  type WalletKey,
} from '../../types/permissions';

export type PermissionArea = 'wallet' | 'physicalCard' | 'virtualCard';

function areaValue(settings: PermissionSettings, area: PermissionArea) {
    if (area === 'wallet') {
        return {
            wallet: settings.wallet,
            accountPermissions: settings.document.tabs.find((tab) => tab.tabId === 'ACCOUNT_PERMISSIONS'),
        };
    }
    if (area === 'physicalCard') {
        return {
            physicalCardLimit: settings.physicalCardLimit,
            cardPermissions: settings.document.tabs.find((tab) => tab.tabId === 'CARD_PERMISSIONS'),
        };
    }
    return settings.virtualCard;
}

export function usePermissions(childId: string) {
    const resource = useResource(useCallback(() => familyService.permissions(childId), [childId]));
    const [drafts, setDrafts] = useState<Record<string, PermissionSettings>>({});
    const [saved, setSaved] = useState<Record<string, PermissionSettings>>({});
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState('');
    const [toast, setToast] = useState(false);
    const busy = useRef(false);
    const draft = drafts[childId] ?? resource.data;
    const persisted = saved[childId] ?? resource.data;

    const updateDraft = useCallback(
        (update: (value: PermissionSettings) => void) => {
            setDrafts((current) => {
                const base = current[childId] ?? resource.data;
                if (!base) return current;
                const next = clonePermissionSettings(base);
                update(next);
                return {...current, [childId]: next};
            });
        },
        [childId, resource.data],
    );

    const setToggle = (tabId: string, permissionId: string, enabled: boolean) => {
        updateDraft((settings) => {
            const tab = settings.document.tabs.find((item) => item.tabId === tabId);
            if (!tab) return;
            if (tab.masterToggle.id === permissionId) {
                tab.masterToggle.isEnabled = enabled;
                if (!enabled)
                    tab.permissions.forEach((permission) => {
                        permission.isEnabled = false;
                    });
                return;
            }
            const permission = tab.permissions.find((item) => item.id === permissionId);
            if (!permission) return;
            permission.isEnabled = enabled;
            if (!enabled) {
                tab.permissions.forEach((dependent) => {
                    if (dependent.dependsOn === permissionId) dependent.isEnabled = false;
                });
            }
        });
    };

    const setWalletEnabled = (key: WalletKey, enabled: boolean) => {
        const baseline = saved[childId] ?? resource.data;
        updateDraft((settings) => {
            settings.wallet[key].enabled = enabled;
            if (!enabled && baseline) {
                settings.wallet[key].limit = baseline.wallet[key].limit;
            }
        });
    };

    const setWalletLimit = (key: WalletKey, limit: string) => {
        updateDraft((settings) => {
            settings.wallet[key].limit = limit;
        });
    };

    const setPhysicalCardLimit = (limit: string) => {
        updateDraft((settings) => {
            settings.physicalCardLimit = limit;
        });
    };

    const setVirtualCardValue = (
        key: 'active' | 'internetShopping' | 'internationalUse',
        value: boolean,
    ) => {
        updateDraft((settings) => {
            settings.virtualCard[key] = value;
        });
    };

    const setVirtualCardLimit = (limit: string) => {
        updateDraft((settings) => {
            settings.virtualCard.spendingLimit = limit;
        });
    };

    const discardChanges = () => {
        if (!persisted) return;
        setDrafts((current) => ({
            ...current,
            [childId]: clonePermissionSettings(persisted),
        }));
        setSaveError('');
    };

    const isTabDirty = (area: PermissionArea) =>
        !!draft &&
        !!persisted &&
        JSON.stringify(areaValue(draft, area)) !== JSON.stringify(areaValue(persisted, area));

    const isDependencyEnabled = (tab: PermissionTab, dependencyId?: string) => {
        if (!dependencyId) return true;
        if (tab.masterToggle.id === dependencyId) return tab.masterToggle.isEnabled;
        return tab.permissions.find((item) => item.id === dependencyId)?.isEnabled ?? false;
    };

    const save = async () => {
        if (!draft || busy.current) return;
        busy.current = true;
        setSaving(true);
        setSaveError('');
        try {
            const result = await familyService.savePermissions(childId, draft);
            const next = clonePermissionSettings(result);
            setSaved((current) => ({...current, [childId]: next}));
            setDrafts((current) => ({...current, [childId]: clonePermissionSettings(next)}));
            setToast(true);
        } catch (reason) {
            setSaveError(reason instanceof Error ? reason.message : 'Kaydedilemedi.');
        } finally {
            busy.current = false;
            setSaving(false);
        }
    };

    return {
        ...resource,
        draft,
        saved: persisted,
        saving,
        saveError,
        toast,
        dismissToast: () => setToast(false),
        setToggle,
        setWalletEnabled,
        setWalletLimit,
        setPhysicalCardLimit,
        setVirtualCardValue,
        setVirtualCardLimit,
        discardChanges,
        isTabDirty,
        isDependencyEnabled,
        save,
        dirty: !!draft && !!persisted && JSON.stringify(draft) !== JSON.stringify(persisted),
    };
}
