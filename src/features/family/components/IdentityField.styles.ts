import {StyleSheet} from 'react-native';
import {theme} from '../../../theme';

export const styles = StyleSheet.create({
    field: {
        height: 51,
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
        left: 10,
        top: -7,
        paddingHorizontal: 4,
        backgroundColor: theme.colors.white,
        color: theme.colors.ink,
        fontSize: 10,
        fontFamily: theme.fonts.medium,
    },
    input: {
        minHeight: 49,
        borderWidth: 0,
        paddingHorizontal: 15,
        fontSize: 16,
        fontFamily: theme.fonts.medium,
    },
    inputFloating: {paddingTop: 4},
});
