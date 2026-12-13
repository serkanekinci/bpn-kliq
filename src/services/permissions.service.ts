import defaults from '@/mocks/fixtures/permissions.json';
import {delay, requireMember, savedPermissions} from '@/mocks/store';
import {tryMoney} from '@/types/money';
import type {PermissionSettings} from '@/types/permissions';
import {ServiceError} from '@/utils/errors';
import {validLimits} from '@/utils/permissionRules';

const limit = tryMoney(100_000_000);
const defaultSettings: PermissionSettings = {
    wallet: {
        sendMoney: {enabled: false, limit},
        receiveMoney: {enabled: false, limit},
        payments: {enabled: false, limit},
    },
    limits: {physicalCard: limit, virtualCard: limit},
    enabled: defaults,
};

function snapshot({wallet, limits, enabled}: PermissionSettings): PermissionSettings {
    return {
        wallet: {
            sendMoney: {...wallet.sendMoney},
            receiveMoney: {...wallet.receiveMoney},
            payments: {...wallet.payments},
        },
        limits: {...limits},
        enabled: {...enabled},
    };
}

export const permissionsService = {
    async load(id: string) {
        await delay();
        const {account, fullName} = requireMember(id);
        return {
            settings: snapshot(savedPermissions.get(id) ?? defaultSettings),
            card: {
                holder: fullName,
                maskedNumber: account.card.maskedCardNumber,
                balance: account.balance,
            },
        };
    },
    async save(id: string, settings: PermissionSettings) {
        await delay();
        requireMember(id);
        if (!validLimits(settings)) throw new ServiceError('INVALID_LIMIT');
        savedPermissions.set(id, snapshot(settings));
        return settings;
    },
};
