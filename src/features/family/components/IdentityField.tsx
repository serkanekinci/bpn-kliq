import {useState} from 'react';
import {Input, Text, View} from '../../../components/ui';
import {styles} from './IdentityField.styles';
import {t} from '../../../locales';

export function isValidTckn(value: string) {
    if (!/^\d{11}$/.test(value) || value[0] === '0' || /^(\d)\1{10}$/.test(value)) return false;
    const digits = value.split('').map(Number);
    const oddSum = digits[0] + digits[2] + digits[4] + digits[6] + digits[8];
    const evenSum = digits[1] + digits[3] + digits[5] + digits[7];
    const tenth = (((oddSum * 7 - evenSum) % 10) + 10) % 10;
    const eleventh = digits.slice(0, 10).reduce((sum, digit) => sum + digit, 0) % 10;
    return tenth === digits[9] && eleventh === digits[10];
}

type Props = { value: string; onChange: (value: string) => void; invalid: boolean };

export function IdentityField({value, onChange, invalid}: Props) {
    const [focused, setFocused] = useState(false);
    const floating = focused || value.length > 0;
    return (
        <View style={[styles.field, invalid && styles.invalid]}>
            {floating && (
                <Text pointerEvents="none" style={styles.label}>
                    {t('family.tckn')}
                </Text>
            )}
            <Input
                accessibilityLabel={t('family.identityNumber')}
                value={value}
                onChangeText={(text) => onChange(text.replace(/\D/g, '').slice(0, 11))}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                keyboardType="number-pad"
                maxLength={11}
                placeholder={floating ? undefined : t('family.tckn')}
                style={[styles.input, floating && styles.inputFloating]}
            />
        </View>
    );
}
