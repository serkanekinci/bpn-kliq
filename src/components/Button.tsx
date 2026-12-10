import {type StyleProp, StyleSheet, type TextStyle, type ViewStyle} from 'react-native';
import {ActivityIndicator, Pressable, Text} from './ui';
import {theme} from '../theme';

type Props = {
    label: string;
    onPress: () => void;
    disabled?: boolean;
    loading?: boolean;
    variant?: 'primary' | 'outline' | 'danger';
    style?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;
};

export function Button({
                           label,
                           onPress,
                           disabled,
                           loading,
                           variant = 'primary',
                           style,
                           textStyle,
                       }: Props) {
    return (
        <Pressable
            onPress={onPress}
            disabled={disabled || loading}
            accessibilityState={{disabled: !!disabled, busy: !!loading}}
            style={[
                styles.base,
                variant !== 'primary' && styles.outline,
                variant === 'danger' && styles.danger,
                disabled && styles.disabled,
                style,
            ]}
        >
            {loading ? (
                <ActivityIndicator color={theme.colors.ink}/>
            ) : (
                <Text
                    weight="bold"
                    size={14}
                    style={[variant === 'danger' && styles.dangerText, textStyle]}
                >
                    {label}
                </Text>
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    base: {
        minHeight: 52,
        borderRadius: 12,
        backgroundColor: theme.colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 16,
    },
    outline: {borderWidth: 1, borderColor: theme.colors.ink, backgroundColor: 'transparent'},
    danger: {borderColor: theme.colors.danger},
    dangerText: {color: theme.colors.danger},
    disabled: {backgroundColor: theme.colors.disabled},
});
