import {TextInput, type TextInputProps} from 'react-native';
import {theme} from '@/theme';
import {styles} from './style';

export function Input({style, ...props}: TextInputProps) {
    return (
        <TextInput
            placeholderTextColor={theme.colors.subtle}
            {...props}
            style={[styles.input, style]}
        />
    );
}
