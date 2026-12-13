import {useEffect, useReducer} from 'react';
import {initialState, permissionsReducer} from '@/reducers/permissions';
import {permissionsService} from '@/services/permissions.service';
import type {PermissionArea, PermissionSettings} from '@/types/permissions';
import {hasChanges, validLimits} from '@/utils/permissionRules';
import {useAction} from './useAction';

export function usePermissions(id: string, initial: PermissionSettings) {
    const [state, dispatch] = useReducer(permissionsReducer, initial, initialState);
    useEffect(() => dispatch({type: 'refresh', settings: initial}), [initial]);
    const action = useAction(
        (settings: PermissionSettings) => permissionsService.save(id, settings),
        'permissions.saveError',
    );

    function selectArea(area: PermissionArea) {
        if (area === state.area || action.loading) return;
        action.clearError();
        dispatch({type: 'select', area});
    }

    async function save() {
        if (!validLimits(state.draft)) return;
        const result = await action.run(state.draft);
        if (result.status === 'success') dispatch({type: 'saved', settings: result.data});
    }

    return {
        ...state,
        selectArea,
        dispatch,
        save,
        saving: action.loading,
        error: action.error,
        canSave: validLimits(state.draft) && hasChanges(state.draft, state.saved),
        dismissToast: () => dispatch({type: 'dismissToast'}),
    };
}
