import type {Money} from './money';

export type TransactionCategory =
    'DIGITAL' | 'EDUCATION' | 'ALLOWANCE' | 'FOOD' | 'TRANSPORT' | 'GROCERY' | 'CASH';
export type TransactionKind =
    | 'BANK_LOAD'
    | 'CARD_LOAD'
    | 'CREDIT_LOAD'
    | 'BANK_WITHDRAWAL'
    | 'ATM_WITHDRAWAL'
    | 'INCOMING'
    | 'OUTGOING'
    | 'CARD_PAYMENT';
export type TransactionChannel =
    | 'FAST_TRANSFER'
    | 'INTERNAL_TRANSFER'
    | 'POS_CONTACTLESS'
    | 'POS_CHIP'
    | 'E_COMMERCE'
    | 'MOBILE_APP'
    | 'ATM_QR';
type TransactionParty = Readonly<{ name: string; iban?: string; maskedPhone?: string }>;
export type Transaction = {
    id: string;
    title: string;
    category: TransactionCategory;
    kind: TransactionKind;
    amount: Money;
    fee: Money;
    sender: TransactionParty;
    recipient: TransactionParty;
    date: string;
    channel: TransactionChannel;
};
