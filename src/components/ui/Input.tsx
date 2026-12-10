import {StyleSheet, TextInput, type TextInputProps} from 'react-native';
import {theme} from '../../theme';

export function Input({style, ...props}: TextInputProps) {
    return (
        <TextInput
            placeholderTextColor={theme.colors.subtle}
            {...props}
            style={[styles.input, style]}
        />
    );
}

const styles = StyleSheet.create({
    input: {
        borderWidth: 1,
        borderColor: theme.colors.subtle,
        borderRadius: 10,
        paddingHorizontal: 16,
        minHeight: 52,
        color: theme.colors.ink,
        backgroundColor: theme.colors.white,
        fontSize: 14,
        fontFamily: theme.fonts.medium,
    },
});
