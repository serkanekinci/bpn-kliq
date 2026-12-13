import {definitions} from '@/constants/permissions';
import type {Money} from '@/types/money';
import type {PermissionArea, PermissionDraft, PermissionId, PermissionSettings, WalletKey,} from '@/types/permissions';
import {hasChanges} from '@/utils/permissionRules';

export type Change =
    | { type: 'toggle'; id: PermissionId; enabled: boolean }
    | { type: 'wallet'; key: WalletKey; enabled: boolean }
    | { type: 'walletLimit'; key: WalletKey; limit: Money | null }
    | { type: 'cardLimit'; area: 'physicalCard' | 'virtualCard'; limit: Money | null };
type Action =
    | Change
    | { type: 'select'; area: PermissionArea }
    | { type: 'saved' | 'refresh'; settings: PermissionSettings }
    | { type: 'dismissToast' };
type State = {
    area: PermissionArea;
    saved: PermissionSettings;
    draft: PermissionDraft;
    toast: boolean;
};

export function initialState(settings: PermissionSettings): State {
    return {area: 'wallet', saved: settings, draft: settings, toast: false};
}

export function permissionsReducer(state: State, action: Action): State {
    const {area, draft, saved} = state;
    switch (action.type) {
        case 'refresh':
            if (hasChanges(draft, saved)) return state;
            return {...state, saved: action.settings, draft: action.settings};
        case 'saved':
            return {...state, saved: action.settings, draft: action.settings, toast: true};
        case 'dismissToast':
            return {...state, toast: false};
        case 'select':
            return {...state, area: action.area, draft: saved};
        case 'wallet':
        case 'walletLimit': {
            const current = draft.wallet[action.key];
            const next =
                action.type === 'walletLimit'
                    ? {...current, limit: action.limit}
                    : {
                        enabled: action.enabled,
                        limit: action.enabled ? current.limit : saved.wallet[action.key].limit,
                    };
            return {...state, draft: {...draft, wallet: {...draft.wallet, [action.key]: next}}};
        }
        case 'cardLimit':
            return {
                ...state,
                draft: {...draft, limits: {...draft.limits, [action.area]: action.limit}},
            };
        case 'toggle': {
            const rules = definitions[area];
            const rule = rules.find((item) => item.id === action.id);
            if (!rule || (rule.dependsOn && !draft.enabled[rule.dependsOn])) return state;
            const enabled = {...draft.enabled, [action.id]: action.enabled};
            // Freezing a virtual card suspends its permissions without clearing them.
            if (!action.enabled && area !== 'virtualCard') {
                for (const item of rules) {
                    if (item.dependsOn && (!rule.dependsOn || item.dependsOn === action.id))
                        enabled[item.id] = false;
                }
            }
            return {...state, draft: {...draft, enabled}};
        }
    }
}
