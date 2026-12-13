import {StyleSheet} from 'react-native';
import {theme} from '@/theme';

export const styles = StyleSheet.create({
    wrap: {width: 38, height: 38, alignItems: 'center', justifyContent: 'center'},
    largeWrap: {width: 52, height: 52},
    avatar: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: theme.colors.avatarSurface,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    largeAvatar: {
        width: 46,
        height: 46,
        borderRadius: 23,
        backgroundColor: theme.colors.avatarFallback,
    },
    pendingAvatar: {backgroundColor: theme.colors.ink},
    badge: {
        position: 'absolute',
        right: 0,
        bottom: 0,
        width: 15,
        height: 15,
        borderRadius: 8,
        backgroundColor: theme.colors.mint,
        borderWidth: 1,
        borderColor: theme.colors.white,
        alignItems: 'center',
        justifyContent: 'center',
    },
    largeBadge: {
        width: 17,
        height: 17,
        borderRadius: 9,
    },
});
