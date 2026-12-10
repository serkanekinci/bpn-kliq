import {useEffect, useRef, useState} from 'react';
import {Input, Modal, Pressable, Text, View} from '../../../components/ui';
import {CountryChevron} from './CountryChevron';
import {styles} from './PhoneField.styles';
import {type LocaleKey, t} from '../../../locales';

export type PhoneCountry = {
    code: string;
    flag: string;
    nameKey: LocaleKey;
    minDigits: number;
    maxDigits: number;
};
export const PHONE_COUNTRIES: PhoneCountry[] = [
    {code: '+90', flag: '🇹🇷', nameKey: 'family.countryTurkey', minDigits: 10, maxDigits: 10},
    {code: '+49', flag: '🇩🇪', nameKey: 'family.countryGermany', minDigits: 10, maxDigits: 11},
    {code: '+1', flag: '🇺🇸', nameKey: 'family.countryUsa', minDigits: 10, maxDigits: 10},
];

const digits = (value: string, limit: number) => value.replace(/\D/g, '').slice(0, limit);
export const formatPhone = (value: string, country: PhoneCountry) => {
    const number = digits(value, country.maxDigits);
    if (!number) return '';
    if (country.code === '+1') {
        const area = number.slice(0, 3);
        const prefix = number.slice(3, 6);
        const line = number.slice(6, 10);
        return `(${area}${number.length >= 3 ? ')' : ''}${prefix ? ` ${prefix}` : ''}${line ? `-${line}` : ''}`;
    }
    if (country.code === '+49') {
        const area = number.slice(0, 4);
        const remainder = number.slice(4);
        return `${area}${remainder ? ` ${remainder}` : ''}`;
    }
    const area = number.slice(0, 3);
    const first = number.slice(3, 6);
    const second = number.slice(6, 8);
    const third = number.slice(8, 10);
    return `(${area}${number.length >= 3 ? ')' : ''}${first ? ` ${first}` : ''}${second ? ` ${second}` : ''}${third ? ` ${third}` : ''}`;
};

type Props = {
    value: string;
    onChange: (value: string) => void;
    country: PhoneCountry;
    onCountryChange: (country: PhoneCountry) => void;
    invalid: boolean;
};

export function PhoneField({value, onChange, country, onCountryChange, invalid}: Props) {
    const [open, setOpen] = useState(false);
    const [displayValue, setDisplayValue] = useState(() => formatPhone(value, country));
    const lastDigits = useRef(value);
    const lastCountryCode = useRef(country.code);

    useEffect(() => {
        if (value !== lastDigits.current || country.code !== lastCountryCode.current) {
            lastDigits.current = value;
            lastCountryCode.current = country.code;
            setDisplayValue(formatPhone(value, country));
        }
    }, [value, country]);

    const updatePhone = (text: string) => {
        const nextDigits = digits(text, country.maxDigits);
        const currentDigits = digits(displayValue, country.maxDigits);
        const deletedOnlySeparator = nextDigits === currentDigits && text.length < displayValue.length;
        lastDigits.current = nextDigits;
        setDisplayValue(deletedOnlySeparator ? text : formatPhone(nextDigits, country));
        onChange(nextDigits);
    };

    return (
        <View style={styles.row}>
            <View style={styles.countryField}>
                <Text pointerEvents="none" style={styles.countryLabel}>
                    {t('family.gsm')}
                </Text>
                <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={t('family.countryCodeSelect', {code: country.code})}
                    accessibilityState={{expanded: open}}
                    style={styles.countryButton}
                    onPress={() => setOpen(true)}
                >
                    <Text size={15}>{country.flag}</Text>
                    <Text size={16} weight="medium">
                        {country.code}
                    </Text>
                    <View style={styles.countryChevron}>
                        <CountryChevron/>
                    </View>
                </Pressable>
            </View>
            <View style={[styles.phoneField, invalid && styles.invalid]}>
                <Input
                    accessibilityLabel={t('family.phoneNumber')}
                    value={displayValue}
                    onChangeText={updatePhone}
                    keyboardType="phone-pad"
                    maxLength={20}
                    placeholder={
                        country.code === '+1'
                            ? t('family.usPhonePlaceholder')
                            : country.code === '+49'
                                ? t('family.germanyPhonePlaceholder')
                                : t('family.countryPhonePlaceholder')
                    }
                    style={styles.phoneInput}
                />
            </View>
            <Modal visible={open} onRequestClose={() => setOpen(false)} animationType="slide">
                <Pressable style={styles.scrim} onPress={() => setOpen(false)}>
                    <View style={styles.sheet}>
                        <Text weight="bold" size={16}>
                            {t('family.selectCountry')}
                        </Text>
                        {PHONE_COUNTRIES.map((item) => (
                            <Pressable
                                key={item.code}
                                style={styles.countryOption}
                                onPress={() => {
                                    onCountryChange(item);
                                    setOpen(false);
                                }}
                            >
                                <Text size={20}>{item.flag}</Text>
                                <Text style={styles.countryName}>{t(item.nameKey)}</Text>
                                <Text size={12}>{item.code}</Text>
                            </Pressable>
                        ))}
                    </View>
                </Pressable>
            </Modal>
        </View>
    );
}
