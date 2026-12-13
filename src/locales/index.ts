import {en} from './en';
import {tr} from './tr';

type Catalog = typeof en;
type LeafPaths<T, Prefix extends string = ''> = {
    [Key in keyof T & string]: T[Key] extends string
        ? `${Prefix}${Key}`
        : LeafPaths<T[Key], `${Prefix}${Key}.`>;
}[keyof T & string];

export type LocaleKey = LeafPaths<Catalog>;
export type Locale = 'tr' | 'en';

export const defaultLocale: Locale = 'tr';
let locale: Locale = defaultLocale;
const listeners = new Set<() => void>();
export const getLocale = () => locale;

export function setLocale(next: Locale) {
    if (locale === next) return;
    locale = next;
    listeners.forEach((notify) => notify());
}

export function subscribeLocale(notify: () => void) {
    listeners.add(notify);
    return () => {
        listeners.delete(notify);
    };
}

const catalogs: Record<Locale, Catalog> = {tr, en};

function getValue(key: LocaleKey): string {
    return key.split('.').reduce<unknown>((value, part) => {
        if (!value || typeof value !== 'object') return undefined;
        return (value as Record<string, unknown>)[part];
    }, catalogs[locale]) as string;
}

export function t(key: LocaleKey, values?: Record<string, string | number>): string {
    const message = getValue(key);
    if (!values) return message;
    return message.replace(/\{(\w+)\}/g, (placeholder, name: string) =>
        String(values[name] ?? placeholder),
    );
}
