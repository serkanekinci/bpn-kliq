import {StyleSheet} from 'react-native';
import {theme} from '../theme';

export const moneyInputStyles = StyleSheet.create({
    container: {
        backgroundColor: theme.colors.white,
        borderRadius: 12,
        paddingHorizontal: 11,
        paddingVertical: 12,
    },
    field: {
        position: 'relative',
        minHeight: 55,
        borderWidth: 1,
        borderColor: theme.colors.mutedBorder,
        borderRadius: 12,
        backgroundColor: theme.colors.white,
        justifyContent: 'center',
    },
    focused: {borderColor: theme.colors.ink},
    disabled: {backgroundColor: theme.colors.white},
    label: {
        position: 'absolute',
        zIndex: 1,
        top: -7,
        left: 13,
        paddingHorizontal: 5,
        backgroundColor: theme.colors.white,
        lineHeight: 14,
    },
    input: {
        width: '100%',
        minHeight: 50,
        paddingVertical: 4,
        color: theme.colors.muted,
        fontFamily: theme.fonts.medium,
        fontSize: 13,
        textAlign: 'left',
        borderWidth: 0,
    },
});
