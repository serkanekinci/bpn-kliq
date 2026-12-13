import {useState} from 'react';
import {View} from 'react-native';
import {Input} from '@/components/Input';
import {Text} from '@/components/Text';
import {useTranslation} from '@/hooks/useTranslation';
import {styles} from './style';

type Props = { value: string; onChange: (value: string) => void; invalid: boolean };

export function IdentityField({value, onChange, invalid}: Props) {
    const t = useTranslation();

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
