import type {Permission, PermissionArea} from '@/types/permissions';

export const definitions: Record<PermissionArea, readonly Permission[]> = {
    wallet: [
        {
            id: 'perm_account_active',
        },
        {
            id: 'perm_money_transfer',
            dependsOn: 'perm_account_active',
            confirmation: 'permissionCopy.perm_money_transfer.warning',
        },
        {
            id: 'perm_qr_operations',
            dependsOn: 'perm_account_active',
        },
        {
            id: 'perm_bill_payment',
            dependsOn: 'perm_account_active',
        },
        {
            id: 'perm_parent_approval_mode',
            dependsOn: 'perm_account_active',
        },
    ],
    physicalCard: [
        {
            id: 'perm_card_active',
        },
        {
            id: 'perm_domestic_pos',
            dependsOn: 'perm_card_active',
        },
        {
            id: 'perm_contactless',
            dependsOn: 'perm_domestic_pos',
        },
        {
            id: 'perm_ecommerce',
            dependsOn: 'perm_card_active',
            confirmation: 'permissionCopy.perm_ecommerce.warning',
        },
        {
            id: 'perm_atm_withdraw',
            dependsOn: 'perm_card_active',
        },
        {
            id: 'perm_international',
            dependsOn: 'perm_card_active',
            confirmation: 'permissionCopy.perm_international.warning',
        },
    ],
    virtualCard: [
        {
            id: 'perm_virtual_card_active',
        },
        {
            id: 'perm_virtual_international',
            dependsOn: 'perm_virtual_card_active',
        },
        {
            id: 'perm_virtual_ecommerce',
            dependsOn: 'perm_virtual_card_active',
        },
    ],
};
