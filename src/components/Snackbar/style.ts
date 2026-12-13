import {StyleSheet} from 'react-native';
import {theme} from '@/theme';

export const styles = StyleSheet.create({
    snackbar: {
        position: 'absolute',
        top: 10,
        left: 16,
        right: 16,
        minHeight: 55,
        borderRadius: 8,
        backgroundColor: theme.colors.mint,
        paddingHorizontal: 14,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        shadowColor: theme.colors.ink,
        shadowOpacity: 0.12,
        shadowRadius: 4,
        shadowOffset: {width: 0, height: 2},
        elevation: 6,
    },
    copy: {flex: 1, gap: 1},
    closeButton: {width: 20, height: 28, alignItems: 'center', justifyContent: 'center'},
});
