import type {Transaction, TransactionKind} from '@/types/transactions';
import {formatDay} from './date';
import {presentation} from './transactionPresentation';

export const filters = [
    {key: 'ALL', labelKey: 'transactions.filterAll'},
    ...(Object.keys(presentation) as TransactionKind[]).map((key) => ({
        key,
        labelKey: presentation[key].label,
    })),
] as const;
export type FilterKey = (typeof filters)[number]['key'];
export type Filters = { filter?: FilterKey; start: string; end: string };

export function filterTransactions(items: Transaction[], {filter, start, end}: Filters) {
    return items.filter((item) => {
        if (filter && filter !== 'ALL' && item.kind !== filter) return false;
        if (!start && !end) return true;
        const day = formatDay(new Date(item.date));
        return (!start || day >= start) && (!end || day <= end);
    });
}

export const invalidRange = ({start, end}: Filters) => !!start && !!end && start > end;
