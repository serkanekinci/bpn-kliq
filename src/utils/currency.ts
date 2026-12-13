import {getLocale} from '@/locales';
import {type Money, tryMoney} from '@/types/money';

// A single separator with three trailing digits is ambiguous while typing.
export function parseCurrencyInput(value: string): Money | null {
    const text = value.trim().replace(/^(?:₺|TL)\s*|\s*(?:₺|TL)$/gi, '');
    const simple = /^(\d+)(?:[.,](\d{1,2}))?$/.exec(text);
    const grouped =
        getLocale() === 'tr'
            ? /^([1-9]\d{0,2}(?:\.\d{3})+),(\d{1,2})$/
            : /^([1-9]\d{0,2}(?:,\d{3})+)\.(\d{1,2})$/;
    const match = simple ?? grouped.exec(text);
    if (!match) return null;
    const units = Number(match[1].replace(/[.,]/g, '') + (match[2] ?? '').padEnd(2, '0'));
    return Number.isSafeInteger(units) ? tryMoney(units) : null;
}

export function formatCurrency(money: Money, mode: 'signed' | 'absolute' | 'edit' = 'absolute') {
    const units = money.amountInMinorUnits;
    const digits = String(Math.abs(units)).padStart(3, '0');
    const whole = digits.slice(0, -2);
    const tr = getLocale() === 'tr';
    const grouped = mode === 'edit' ? whole : whole.replace(/\B(?=(\d{3})+(?!\d))/g, tr ? '.' : ',');
    const amount = grouped + (tr ? ',' : '.') + digits.slice(-2);
    if (mode === 'edit') return digits.endsWith('00') ? whole : amount;
    const sign = mode === 'signed' ? (units < 0 ? '-' : '+') : '';
    return `${sign}${amount} TL`;
}
