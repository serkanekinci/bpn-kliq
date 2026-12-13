import {StyleSheet} from 'react-native';
import {theme} from '@/theme';

export const styles = StyleSheet.create({
    field: {
        minHeight: 51,
        borderWidth: 1,
        borderColor: theme.colors.subtle,
        borderRadius: 12,
        backgroundColor: theme.colors.white,
        justifyContent: 'center',
    },
    invalid: {borderColor: theme.colors.danger, borderWidth: 1.5},
    label: {
        position: 'absolute',
        zIndex: 1,
        top: -7,
        paddingHorizontal: 4,
        backgroundColor: theme.colors.white,
        color: theme.colors.ink,
        fontSize: theme.sizes.xxs,
        fontFamily: theme.fonts.medium,
        left: 10,
    },
    input: {
        minHeight: 49,
        borderWidth: 0,
        paddingHorizontal: 15,
        fontSize: theme.sizes.lg,
        fontFamily: theme.fonts.medium,
    },
    inputFloating: {paddingTop: 4},
});
