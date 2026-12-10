import {useState} from 'react';
import type {StyleProp, TextStyle, ViewStyle} from 'react-native';
import {theme} from '../theme';
import {Input, Text, View} from './ui';
import {moneyInputStyles as styles} from './MoneyInput.styles';

type Props = {
    value: string;
    onChangeValue: (value: string) => void;
    accessibilityLabel: string;
    label: string;
    editable?: boolean;
    style?: StyleProp<ViewStyle>;
    inputStyle?: StyleProp<TextStyle>;
};

function parseMoney(value: string): string {
    const cleaned = value.replace(/\s|₺|TL/gi, '');
    const commaIndex = cleaned.lastIndexOf(',');
    const dotIndex = cleaned.lastIndexOf('.');
    const decimalIndex = commaIndex >= 0 ? commaIndex : dotIndex;
    const hasDecimal = decimalIndex >= 0 && cleaned.length - decimalIndex - 1 <= 2;
    const integerPart = (hasDecimal ? cleaned.slice(0, decimalIndex) : cleaned).replace(/\D/g, '');
    const fractionPart = hasDecimal
        ? cleaned
            .slice(decimalIndex + 1)
            .replace(/\D/g, '')
            .slice(0, 2)
        : '';
    const integer = integerPart.replace(/^0+(?=\d)/, '');
    return hasDecimal && fractionPart ? `${integer || '0'}.${fractionPart}` : integer;
}

function formatMoney(value: string): string {
    if (!value) return '';
    const [integer = '0', fraction] = value.split('.');
    const grouped = (integer || '0').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return fraction !== undefined ? `${grouped},${fraction}` : grouped;
}

export function MoneyInput({
                               value,
                               onChangeValue,
                               accessibilityLabel,
                               label,
                               editable = true,
                               style,
                               inputStyle,
                           }: Props) {
    const [focused, setFocused] = useState(false);
    const [text, setText] = useState(value ? `${formatMoney(value)} TL` : '');

    const handleChange = (nextText: string) => {
        const normalized = nextText.replace(/[^\d.,]/g, '');
        setText(normalized);
        onChangeValue(parseMoney(normalized));
    };

    return (
        <View style={[styles.container, !editable && styles.disabled, style]}>
            <View style={[styles.field, focused && styles.focused]}>
                <Text size={10} color={theme.colors.muted} style={styles.label}>
                    {label}
                </Text>
                <Input
                    value={text}
                    editable={editable}
                    keyboardType="decimal-pad"
                    accessibilityLabel={accessibilityLabel}
                    onFocus={() => {
                        setText(value.replace('.', ','));
                        setFocused(true);
                    }}
                    onBlur={() => {
                        setFocused(false);
                        setText(value ? `${formatMoney(value)} TL` : '');
                    }}
                    onChangeText={handleChange}
                    style={[styles.input, inputStyle]}
                    returnKeyType="done"
                />
            </View>
        </View>
    );
}
