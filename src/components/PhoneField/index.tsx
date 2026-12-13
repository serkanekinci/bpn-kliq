import {useState} from 'react';
import {View} from 'react-native';
import {Input} from '@/components/Input';
import {Pressable} from '@/components/Pressable';
import {Text} from '@/components/Text';
import {useTranslation} from '@/hooks/useTranslation';
import {formatPhone, type PhoneCountry, phoneEdit} from '@/utils/phone';
import {CountryChevron} from './CountryChevron';
import {CountryPicker} from './CountryPicker';
import {styles} from './style';

type Props = {
    value: string;
    onChange: (value: string) => void;
    country: PhoneCountry;
    onCountryChange: (country: PhoneCountry) => void;
    invalid: boolean;
};

export function PhoneField({value, onChange, country, onCountryChange, invalid}: Props) {
    const t = useTranslation();

    const [open, setOpen] = useState(false);
    const [edit, setEdit] = useState<{ digits: string; display: string }>();
    const displayValue = edit?.digits === value ? edit.display : formatPhone(value, country);
    const updatePhone = (text: string) => {
        const next = phoneEdit(text, displayValue, country);
        setEdit(
            next.display === undefined ? undefined : {digits: next.digits, display: next.display},
        );
        onChange(next.digits);
    };
    return (
        <View style={styles.row}>
            <View style={styles.countryField}>
                <Text pointerEvents="none" style={styles.countryLabel}>
                    {t('family.gsm')}
                </Text>
                <Pressable
                    accessibilityLabel={t('family.countryCodeSelect', {code: country.code})}
                    accessibilityState={{expanded: open}}
                    style={styles.countryButton}
                    onPress={() => setOpen(true)}
                >
                    <Text size={15}>{country.flag}</Text>
                    <Text size="lg">{country.code}</Text>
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
                    placeholder={country.mask.replaceAll('#', '0')}
                    style={styles.phoneInput}
                />
            </View>
            <CountryPicker open={open} onClose={() => setOpen(false)} onCountryChange={onCountryChange}/>
        </View>
    );
}
