import permissionsFixture from '../data/permissions.json';

export type PermissionDocument = typeof permissionsFixture.permissionsByChild.chd_101;
export type PermissionTab = PermissionDocument['tabs'][number];
export type WalletKey = 'sendMoney' | 'receiveMoney' | 'payments';

export type WalletOperation = {
    enabled: boolean;
    limit: string;
};

export type PermissionSettings = {
    document: PermissionDocument;
    wallet: Record<WalletKey, WalletOperation>;
    physicalCardLimit: string;
    virtualCard: {
        active: boolean;
        spendingLimit: string;
        internetShopping: boolean;
        internationalUse: boolean;
    };
};

export const clonePermissionSettings = (value: PermissionSettings): PermissionSettings =>
    JSON.parse(JSON.stringify(value)) as PermissionSettings;
