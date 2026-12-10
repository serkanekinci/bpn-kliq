import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
    content: {paddingHorizontal: 16, paddingTop: 14, paddingBottom: 24, gap: 12},
    row: {
        minHeight: 72,
        paddingHorizontal: 12,
        paddingVertical: 10,
        backgroundColor: 'white',
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        shadowColor: '#222B45',
        shadowOpacity: 0.07,
        shadowRadius: 8,
        shadowOffset: {width: 0, height: 2},
        elevation: 2
    },
    avatarWrap: {width: 38, height: 38, justifyContent: 'center', alignItems: 'center'},
    avatar: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: '#E9EBF0',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden'
    },
    pendingAvatar: {backgroundColor: '#222B45'},
    avatarBadge: {
        position: 'absolute',
        right: 0,
        bottom: 0,
        width: 15,
        height: 15,
        borderRadius: 8,
        backgroundColor: '#40FFB4',
        borderWidth: 1,
        borderColor: 'white',
        alignItems: 'center',
        justifyContent: 'center'
    },
    copy: {flex: 1, gap: 3},
    pending: {backgroundColor: '#F0F0F3', paddingHorizontal: 7, paddingVertical: 4, borderRadius: 4},
    scenarioToggle: {minHeight: 32, alignItems: 'center', justifyContent: 'center'},
    empty: {alignItems: 'center', backgroundColor: 'white', padding: 24, borderRadius: 16, gap: 20},
});
