import type {LocaleKey} from '@/locales';

export type Campaign = {
    id: string;
    categoryKey: LocaleKey;
    titleKey: LocaleKey;
    descriptionKey: LocaleKey;
    colors: [string, string, ...string[]];
};
