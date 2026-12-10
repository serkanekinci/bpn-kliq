import {transactionIcons} from '../../components/icons';
import type {Transaction} from '../../services/familyService';

export type TransactionKind = 'BANK_LOAD' | 'INCOMING' | 'OUTGOING' | 'CARD';
export type TransactionIconName = keyof typeof transactionIcons;

export const transactionKind = (item: Transaction): TransactionKind => {
    const details = `${item.title} ${item.category}`.toLocaleLowerCase('tr-TR');
    if (details.includes('garanti') || details.includes('bankadan') || details.includes('banka')) {
        return 'BANK_LOAD';
    }
    if (item.type === 'INCOME') return 'INCOMING';
    if (['POS_CONTACTLESS', 'POS_CHIP', 'E_COMMERCE', 'MOBILE_APP'].includes(item.channel)) {
        return 'CARD';
    }
    return 'OUTGOING';
};

export const iconForTransaction = (item: Transaction): TransactionIconName => {
    const kind = transactionKind(item);
    return kind === 'BANK_LOAD'
        ? 'garanti'
        : kind === 'INCOMING'
            ? 'incoming'
            : kind === 'CARD'
                ? 'card'
                : 'outgoing';
};
