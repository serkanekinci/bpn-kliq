import {StyleSheet} from 'react-native';
import {theme} from '@/theme';

export const styles = StyleSheet.create({
    root: {flex: 1, backgroundColor: theme.colors.canvas},
    header: {
        height: 66,
        backgroundColor: theme.colors.ink,
        alignItems: 'center',
        justifyContent: 'center',
    },
    list: {padding: 24, gap: 12},
    row: {
        backgroundColor: theme.colors.white,
        borderRadius: 12,
        minHeight: 56,
        paddingHorizontal: 16,
        paddingVertical: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.05)',
    },
    label: {flex: 1, letterSpacing: 0.2},
    trailing: {flexDirection: 'row', alignItems: 'center', gap: 12},
    badge: {
        width: 28,
        height: 16,
        backgroundColor: theme.colors.operationBadge,
        borderRadius: 4,
        alignItems: 'center',
        justifyContent: 'center',
    },
    badgeText: {
        letterSpacing: 0.2,
        lineHeight: 12,
    },
});
