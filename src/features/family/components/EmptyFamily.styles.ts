import {StyleSheet} from 'react-native';
import {theme} from '../../../theme';

export const styles = StyleSheet.create({
    intro: {
        backgroundColor: theme.colors.white,
        borderRadius: 16,
        minHeight: 430,
        overflow: 'hidden',
    },
    tabs: {flexDirection: 'row', gap: 8, marginHorizontal: 12, marginTop: 12},
    tab: {
        flex: 1,
        height: 36,
        borderRadius: 18,
        borderWidth: 2,
        borderColor: theme.colors.ink,
        alignItems: 'center',
        justifyContent: 'center',
    },
    selectedTab: {backgroundColor: theme.colors.ink},
    introCopy: {paddingHorizontal: 12, paddingTop: 32, paddingBottom: 24, gap: 16},
    title: {lineHeight: 20, letterSpacing: 0.2},
    description: {lineHeight: 17, letterSpacing: 0.2},
    sectionTitle: {lineHeight: 16, letterSpacing: 0.2},
    empty: {
        minHeight: 364,
        backgroundColor: theme.colors.white,
        borderRadius: 16,
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 52,
        paddingBottom: 48,
    },
    emptyTitle: {marginTop: 24, lineHeight: 20, textAlign: 'center', letterSpacing: 0.2},
    emptyDescription: {marginTop: 8, lineHeight: 15, textAlign: 'center', letterSpacing: 0.2},
});
