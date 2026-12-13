import type {Money} from './money';

export type PermissionArea = 'wallet' | 'physicalCard' | 'virtualCard';
export type WalletKey = 'sendMoney' | 'receiveMoney' | 'payments';
export type PermissionId =
    | 'perm_account_active'
    | 'perm_money_transfer'
    | 'perm_qr_operations'
    | 'perm_bill_payment'
    | 'perm_parent_approval_mode'
    | 'perm_card_active'
    | 'perm_domestic_pos'
    | 'perm_contactless'
    | 'perm_ecommerce'
    | 'perm_atm_withdraw'
    | 'perm_international'
    | 'perm_virtual_card_active'
    | 'perm_virtual_international'
    | 'perm_virtual_ecommerce';
export type Permission = {
    id: PermissionId;
    dependsOn?: PermissionId;
    confirmation?:
        | 'permissionCopy.perm_money_transfer.warning'
        | 'permissionCopy.perm_ecommerce.warning'
        | 'permissionCopy.perm_international.warning';
};
export type PermissionSettings<T = Money> = {
    wallet: Record<WalletKey, { enabled: boolean; limit: T }>;
    limits: Record<Exclude<PermissionArea, 'wallet'>, T>;
    enabled: Record<PermissionId, boolean>;
};
export type PermissionDraft = PermissionSettings<Money | null>;
export type CardInfo = { holder: string; maskedNumber: string | null; balance: Money };
