import {StyleSheet} from 'react-native';
import {theme} from '@/theme';

export const styles = StyleSheet.create({
    input: {
        borderWidth: 1,
        borderColor: theme.colors.subtle,
        borderRadius: 10,
        paddingHorizontal: 16,
        minHeight: 52,
        color: theme.colors.ink,
        backgroundColor: theme.colors.white,
        fontSize: theme.sizes.md,
        fontFamily: theme.fonts.medium,
    },
});
