import {en} from './en';
import {tr} from './tr';

export type TranslationKey = keyof typeof tr;
type Catalog = typeof tr;
type LeafPaths<T, Prefix extends string = ''> = {
    [Key in keyof T & string]: T[Key] extends string
        ? `${Prefix}${Key}`
        : LeafPaths<T[Key], `${Prefix}${Key}.`>;
}[keyof T & string];

export type LocaleKey = LeafPaths<Catalog>;
type Locale = 'tr' | 'en';

export const defaultLocale: Locale = 'tr';
const catalogs: Record<Locale, Catalog> = {tr, en: en as Catalog};

function getValue(key: LocaleKey): string {
    return key.split('.').reduce<unknown>((value, part) => {
        if (!value || typeof value !== 'object') return undefined;
        return (value as Record<string, unknown>)[part];
    }, catalogs[defaultLocale]) as string;
}

export function t(key: LocaleKey, values?: Record<string, string | number>): string {
    const message = getValue(key);
    if (!values) return message;
    return message.replace(/\{(\w+)\}/g, (placeholder, name: string) =>
        String(values[name] ?? placeholder),
    );
}
