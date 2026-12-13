import type {transactionIcons} from '@/assets';
import {type LocaleKey, t} from '@/locales';
import type {Transaction, TransactionCategory, TransactionChannel, TransactionKind,} from '@/types/transactions';
import {formatCurrency} from './currency';
import {formatDateTime} from './date';

const categories = {
    DIGITAL: 'transactions.categoryDigital',
    EDUCATION: 'transactions.categoryEducation',
    ALLOWANCE: 'transactions.categoryAllowance',
    FOOD: 'transactions.categoryFood',
    TRANSPORT: 'transactions.categoryTransport',
    GROCERY: 'transactions.categoryGrocery',
    CASH: 'transactions.categoryCash',
} as const satisfies Record<TransactionCategory, LocaleKey>;

const channels: Record<TransactionChannel, LocaleKey> = {
    MOBILE_APP: 'transactions.internetMobile',
    FAST_TRANSFER: 'transactions.internetMobile',
    INTERNAL_TRANSFER: 'transactions.internetMobile',
    POS_CONTACTLESS: 'transactions.channelPos',
    POS_CHIP: 'transactions.channelPos',
    E_COMMERCE: 'transactions.internetMobile',
    ATM_QR: 'transactions.atm',
};

export const presentation = {
    BANK_LOAD: {icon: 'garanti', label: 'transactions.bankLoad'},
    INCOMING: {icon: 'incoming', label: 'transactions.incoming'},
    CARD_LOAD: {icon: 'card', label: 'transactions.filterCardLoad'},
    CREDIT_LOAD: {icon: 'incoming', label: 'transactions.filterCreditLoad'},
    BANK_WITHDRAWAL: {icon: 'outgoing', label: 'transactions.filterBankWithdraw'},
    ATM_WITHDRAWAL: {icon: 'outgoing', label: 'transactions.atmWithdrawal'},
    CARD_PAYMENT: {icon: 'card', label: 'transactions.cardSpend'},
    OUTGOING: {icon: 'outgoing', label: 'transactions.outgoing'},
} as const satisfies Record<
    TransactionKind,
    { icon: keyof typeof transactionIcons; label: LocaleKey }
>;

export function transactionDetails(item: Transaction) {
    const fast = item.channel === 'FAST_TRANSFER';
    const outgoing = item.amount.amountInMinorUnits < 0;
    const title = fast ? t('transactions.channelFast') : t(categories[item.category]);
    const direction = t(
        item.kind === 'OUTGOING' ? 'transactions.outgoingTransfer' : presentation[item.kind].label,
    );
    const amount = formatCurrency(item.amount);
    const signed = formatCurrency(item.amount, 'signed');
    const rows: [string, string][] = [
        [t('transactions.senderName'), item.sender.name],
        [t('transactions.senderIban'), item.sender.iban ?? '—'],
        [t('transactions.recipientIban'), item.recipient.iban ?? '—'],
        [t('transactions.recipientName'), item.recipient.name],
        [
            t('transactions.recipientAddressType'),
            item.recipient.maskedPhone ? t('family.phoneNumber') : '—',
        ],
        [t('transactions.easyAddressInfo'), item.recipient.maskedPhone ?? '—'],
        [t('transactions.type'), `${title} ${direction}`],
        [t('transactions.date'), formatDateTime(item.date)],
        [t('transactions.channel'), t(channels[item.channel])],
        [t('transactions.amount'), signed],
        [t('transactions.fee'), formatCurrency(item.fee)],
        [t('transactions.description'), item.title],
    ];
    return {
        title,
        direction,
        rows,
        amount,
        icon: presentation[item.kind].icon,
        repeatable: fast && outgoing,
        receipt: [
            item.title,
            formatDateTime(item.date),
            signed,
            t('transactions.transactionNumber', {id: item.id}),
        ].join('\n'),
    };
}
