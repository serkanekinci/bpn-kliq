import type {Money} from './money';

export type AccountSummary = {
    kliqId: string;
    iban: string;
    initials: string;
    balance: Money;
};
