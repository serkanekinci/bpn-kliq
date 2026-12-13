import {type StyleProp, type TextStyle, type ViewStyle} from 'react-native';
import {ActivityIndicator} from '@/components/ActivityIndicator';
import {Pressable} from '@/components/Pressable';
import {Text} from '@/components/Text';
import {theme} from '@/theme';
import {styles} from './style';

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
            accessibilityLabel={label}
            disabled={disabled || loading}
            accessibilityState={{disabled: !!disabled || !!loading, busy: !!loading}}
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
                <Text weight="bold" style={[variant === 'danger' && styles.dangerText, textStyle]}>
                    {label}
                </Text>
            )}
        </Pressable>
    );
}
