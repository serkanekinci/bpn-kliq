import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
    snackbar: {
        position: 'absolute',
        top: 10,
        left: 16,
        right: 16,
        height: 55,
        borderRadius: 8,
        backgroundColor: '#40FFB4',
        paddingHorizontal: 14,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        elevation: 6,
        shadowColor: '#222B45',
        shadowOpacity: 0.12,
        shadowRadius: 4,
        shadowOffset: {width: 0, height: 2},
    },
    copy: {flex: 1, gap: 1},
    closeButton: {width: 20, height: 28, alignItems: 'center', justifyContent: 'center'},
});
