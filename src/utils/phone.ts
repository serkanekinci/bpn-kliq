import type {LocaleKey} from '@/locales';

export type PhoneCountry = {
    code: string;
    flag: string;
    nameKey: LocaleKey;
    mask: string;
    minDigits: number;
    maxDigits: number;
};
const countries = [
    {
        code: '+90',
        flag: '🇹🇷',
        nameKey: 'family.countryTurkey',
        mask: '(###) ### ## ##',
        minDigits: 10,
    },
    {
        code: '+49',
        flag: '🇩🇪',
        nameKey: 'family.countryGermany',
        mask: '#### #######',
        minDigits: 10,
    },
    {
        code: '+1',
        flag: '🇺🇸',
        nameKey: 'family.countryUsa',
        mask: '(###) ###-####',
        minDigits: 10,
    },
] satisfies Omit<PhoneCountry, 'maxDigits'>[];
export const PHONE_COUNTRIES = countries.map((item): PhoneCountry => ({
    ...item,
    maxDigits: item.mask.split('#').length - 1,
}));

export function normalizePhone(value: string, country: PhoneCountry) {
    if (!/^\+?[\d\s().-]*$/.test(value.trim())) return null;
    let number = value.replace(/\D/g, '');
    if (/^\s*(?:\+|00)/.test(value)) {
        const international = number.replace(/^00/, '');
        if (!international.startsWith(country.code.slice(1))) return null;
        number = international.slice(country.code.length - 1);
    }
    if (country.code !== '+1') number = number.replace(/^0/, '');
    return number.length > country.maxDigits ? null : number;
}

export function formatPhone(value: string, country: PhoneCountry) {
    const number = value;
    let index = 0;
    let result = '';
    for (const char of country.mask) {
        if (index >= number.length && char !== ')') break;
        result += char === '#' ? number[index++] : char;
    }
    return result;
}

export function phoneEdit(text: string, previous: string, country: PhoneCountry) {
    const next = normalizePhone(text, country);
    if (next === null) return {digits: '', display: text};
    const deletedSeparator = text.length < previous.length && next === previous.replace(/\D/g, '');
    return {digits: next, display: deletedSeparator ? text : undefined};
}
