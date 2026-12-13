import {useSyncExternalStore} from 'react';
import {getLocale, subscribeLocale, t} from '@/locales';

export function useTranslation() {
    useSyncExternalStore(subscribeLocale, getLocale, getLocale);
    return t;
}
