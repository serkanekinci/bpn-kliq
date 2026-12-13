import {getLocale} from '@/locales';

export function formatDateTime(value: string) {
    const date = new Date(value);
    const time = [date.getHours(), date.getMinutes()]
        .map((n) => String(n).padStart(2, '0'))
        .join(':');
    return `${displayDay(formatDay(date))} - ${time}`;
}

export const parseDay = (value: string) => {
    const [year, month, day] = value.split('-').map(Number);
    return new Date(year, month - 1, day);
};
export const formatDay = (date: Date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
export const displayDay = (value: string) => {
    const [year, month, day] = value.split('-');
    return getLocale() === 'tr' ? `${day}.${month}.${year}` : `${month}/${day}/${year}`;
};
export const clampDate = (date: Date, minimumDate?: Date, maximumDate?: Date) => {
    if (minimumDate && date < minimumDate) return minimumDate;
    if (maximumDate && date > maximumDate) return maximumDate;
    return date;
};
