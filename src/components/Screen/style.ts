import {StyleSheet} from 'react-native';
import {theme} from '@/theme';

export const styles = StyleSheet.create({
    root: {flex: 1, backgroundColor: theme.colors.canvas},
    header: {
        minHeight: 60,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 52,
    },
    title: {textAlign: 'center'},
    back: {position: 'absolute', left: 12, padding: 12},
    headerRight: {
        position: 'absolute',
        right: 12,
        padding: 12,
    },
    body: {flex: 1},
    refresh: {
        padding: 12,
        backgroundColor: theme.colors.expenseSurface,
        alignItems: 'center',
    },
    footer: {
        paddingHorizontal: 24,
        paddingTop: 12,
        gap: 12,
    },
});
