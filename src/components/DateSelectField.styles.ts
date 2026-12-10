import {StyleSheet} from 'react-native';
import {theme} from '../theme';

export const styles = StyleSheet.create({
    field: {
        flex: 1,
        position: 'relative',
        borderWidth: 1,
        borderColor: theme.colors.subtle,
        borderRadius: 12,
        backgroundColor: theme.colors.white,
        minHeight: 52,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    filled: {borderColor: theme.colors.ink},
    label: {
        position: 'absolute',
        zIndex: 1,
        left: 11,
        top: -8,
        paddingHorizontal: 4,
        backgroundColor: theme.colors.canvas,
        color: theme.colors.ink,
        fontSize: 12,
        fontFamily: theme.fonts.medium,
    },
    modalRoot: {flex: 1, justifyContent: 'flex-end'},
    backdrop: {
        position: 'absolute',
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        backgroundColor: theme.colors.overlay,
    },
    sheet: {backgroundColor: theme.colors.pickerSurface, paddingBottom: 32},
    done: {
        height: 48,
        paddingHorizontal: 16,
        alignItems: 'flex-end',
        justifyContent: 'center',
        backgroundColor: theme.colors.pickerAction,
    },
});
