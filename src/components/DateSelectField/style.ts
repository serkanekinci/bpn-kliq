import {StyleSheet} from 'react-native';
import {theme} from '@/theme';

export const styles = StyleSheet.create({
    field: {
        flex: 1,
        minHeight: 52,
        borderWidth: 1,
        borderColor: theme.colors.subtle,
        borderRadius: 12,
        backgroundColor: theme.colors.white,
        justifyContent: 'space-between',
        position: 'relative',
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
    },
    filled: {borderColor: theme.colors.ink},
    value: {flexShrink: 1},
    label: {
        position: 'absolute',
        zIndex: 1,
        top: -8,
        paddingHorizontal: 4,
        backgroundColor: theme.colors.canvas,
        color: theme.colors.ink,
        fontSize: theme.sizes.sm,
        fontFamily: theme.fonts.medium,
        left: 11,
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
