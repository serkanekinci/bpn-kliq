export type WalletOperation = {
    enabled: boolean;
    limit: string;
};

export type CardPermissionSettings = {
    active: boolean;
    spendingLimit: string;
    internetShopping: boolean;
    internationalUse: boolean;
};

export type PermissionState = {
    wallet: {
        sendMoney: WalletOperation;
        receiveMoney: WalletOperation;
        payments: WalletOperation;
    };
    physicalCard: CardPermissionSettings & {
        contactless: boolean;
        cashWithdrawal: boolean;
    };
    virtualCard: CardPermissionSettings;
};

export function clonePermissionState(state: PermissionState): PermissionState {
    return JSON.parse(JSON.stringify(state)) as PermissionState;
}
