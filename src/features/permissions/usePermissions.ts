import { useCallback, useEffect, useRef, useState } from 'react';
import { familyService, permissionGroups, type PermissionState } from '../../services/familyService';
import { useResource } from '../../hooks/useResource';
export function usePermissions(childId: string) {
  const resource = useResource(useCallback(() => familyService.permissions(childId), [childId]));
  const [edited, setEdited] = useState<PermissionState>();
  const draft = edited ?? resource.data;
  const [saved, setSaved] = useState<PermissionState>();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState(false);
  const busy = useRef(false);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(false), 4000);
    return () => clearTimeout(timer);
  }, [toast]);
  const toggle = (id: string, value: boolean) => setEdited(previous => {
    const current = previous ?? resource.data;
    if (!current) return current;
    const values = { ...current.values, [id]: value };
    if (!value) {
      const prefix = id.startsWith('virtual_') ? 'virtual_' : '';
      const permissions = permissionGroups.flatMap(group => group.permissions).map(permission => ({ ...permission, id: prefix + permission.id, dependsOn: prefix + permission.dependsOn }));
      // Dependencies include card -> domestic POS -> contactless.
      let changed = true;
      while (changed) {
        changed = false;
        for (const permission of permissions) {
          if (permission.dependsOn && !values[permission.dependsOn] && values[permission.id]) {
            values[permission.id] = false; changed = true;
          }
        }
      }
    }
    return { ...current, values };
  });
  const setLimit = (id: string, value: string) => setEdited(previous => { const current = previous ?? resource.data; return current && { ...current, limits: { ...current.limits, [id]: value.replace(',', '.') } }; });
  const save = async () => {
    if (!draft || busy.current) return;
    busy.current = true; setSaving(true); setError('');
    try { const result = await familyService.savePermissions(childId, draft); setSaved(result); setToast(true); }
    catch (reason) { setError(reason instanceof Error ? reason.message : 'Kaydedilemedi.'); }
    finally { busy.current = false; setSaving(false); }
  };
  return { ...resource, draft, saving, saveError: error, toast, toggle, setLimit, save, dirty: JSON.stringify(draft) !== JSON.stringify(saved ?? resource.data) };
}
