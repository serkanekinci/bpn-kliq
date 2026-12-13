import {transactions} from '@/mocks/fixtures/transactions';
import {delay, requireMember} from '@/mocks/store';
import type {Transaction} from '@/types/transactions';
import {ServiceError} from '@/utils/errors';

async function records(childId: string): Promise<Transaction[]> {
    await delay();
    requireMember(childId, true);
    return transactions[childId] ?? [];
}

export const transactionsService = {
    async list(childId: string) {
        return (await records(childId)).map((item) => ({...item}));
    },
    async detail(childId: string, id: string) {
        const item = (await records(childId)).find((item) => item.id === id);
        if (!item) throw new ServiceError('TRANSACTION_NOT_FOUND');
        return {...item};
    },
};
