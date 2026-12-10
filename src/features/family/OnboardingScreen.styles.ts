import {StyleSheet} from 'react-native';
import {theme} from '../../theme';

export const styles = StyleSheet.create({
    content: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingTop: 24,
        paddingBottom: 28,
    },
    stepHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    illustration: {
        alignSelf: 'center',
        marginTop: 18,
        marginBottom: 12,
    },
    title: {
        color: theme.colors.ink,
        textAlign: 'center',
        lineHeight: 29,
    },
    description: {
        textAlign: 'center',
        lineHeight: 22,
        marginTop: 12,
    },
    highlight: {
        marginTop: 24,
        padding: 16,
        borderRadius: 14,
        backgroundColor: theme.colors.white,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    highlightText: {
        flex: 1,
        lineHeight: 19,
        color: theme.colors.ink,
    },
    pagination: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 9,
        marginTop: 28,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: theme.colors.disabled,
    },
    activeDot: {
        width: 22,
        backgroundColor: theme.colors.primary,
    },
});
