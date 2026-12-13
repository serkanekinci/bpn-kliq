import {useState} from 'react';
import type {StyleProp, TextStyle, ViewStyle} from 'react-native';
import {View} from 'react-native';
import {Input} from '@/components/Input';
import {Text} from '@/components/Text';
import type {Money} from '@/types/money';
import {formatCurrency, parseCurrencyInput} from '@/utils/currency';
import {styles} from './style';

type Props = {
    value: Money | null;
    onChangeValue: (value: Money | null) => void;
    accessibilityLabel: string;
    label: string;
    invalidMessage: string;
    editable?: boolean;
    style?: StyleProp<ViewStyle>;
    inputStyle?: StyleProp<TextStyle>;
};

export function MoneyInput({
                               value,
                               onChangeValue,
                               accessibilityLabel,
                               label,
                               invalidMessage,
                               editable = true,
                               style,
                               inputStyle,
                           }: Props) {
    const [draft, setDraft] = useState<string>();
    const [focused, setFocused] = useState(false);
    const text = draft ?? (value ? formatCurrency(value) : '');
    const incomplete = text === '' || /^\d+[.,]$/.test(text);
    const showError = !value && !(focused && incomplete);

    const handleChange = (nextText: string) => {
        setDraft(nextText);
        onChangeValue(parseCurrencyInput(nextText));
    };

    return (
        <View style={[styles.container, !editable && styles.disabled, style]}>
            <View style={[styles.field, focused && styles.focused]}>
                <Text pointerEvents="none" size="xxs" color="muted" style={styles.label}>
                    {label}
                </Text>
                <Input
                    value={text}
                    editable={editable}
                    keyboardType="decimal-pad"
                    selectTextOnFocus
                    autoCorrect={false}
                    accessibilityLabel={accessibilityLabel}
                    onFocus={() => {
                        setFocused(true);
                        if (value) setDraft(formatCurrency(value, 'edit'));
                    }}
                    onBlur={() => {
                        setFocused(false);
                        if (value) setDraft(undefined);
                    }}
                    onChangeText={handleChange}
                    style={[styles.input, inputStyle]}
                    returnKeyType="done"
                />
            </View>
            {showError && (
                <Text size="sm" accessibilityRole="alert" color="danger">
                    {invalidMessage}
                </Text>
            )}
        </View>
    );
}
