import {StyleSheet} from 'react-native';
import {theme} from '@/theme';

export const styles = StyleSheet.create({
    scrim: {
        flex: 1,
        backgroundColor: theme.colors.modalOverlay,
        justifyContent: 'center',
        padding: 24,
    },
    scroll: {flexGrow: 0, borderRadius: 16},
    card: {
        backgroundColor: theme.colors.white,
        padding: 24,
        borderRadius: 16,
        gap: 20,
    },
    illustration: {alignSelf: 'center'},
    successMark: {
        width: 76,
        height: 76,
        borderRadius: 38,
        backgroundColor: theme.colors.primary,
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
    },
    center: {textAlign: 'center'},
});
