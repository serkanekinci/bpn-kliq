import {StyleSheet} from 'react-native';
import {theme} from '@/theme';

export const styles = StyleSheet.create({
    content: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingTop: 20,
        paddingBottom: 24,
        gap: 24,
    },
    error: {
        color: theme.colors.danger,
        marginTop: -18,
        marginLeft: 2,
    },
    submitText: {fontSize: theme.sizes.lg, fontFamily: theme.fonts.bold},
});
