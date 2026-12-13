import {StyleSheet} from 'react-native';
import {theme} from '@/theme';

export const styles = StyleSheet.create({
    base: {
        minHeight: 52,
        borderRadius: 12,
        backgroundColor: theme.colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 16,
    },
    outline: {
        borderWidth: 1,
        borderColor: theme.colors.ink,
        backgroundColor: 'transparent',
    },
    danger: {borderColor: theme.colors.danger},
    dangerText: {color: theme.colors.danger},
    disabled: {backgroundColor: theme.colors.disabled},
});
