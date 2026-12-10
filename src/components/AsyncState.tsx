import {StyleSheet} from 'react-native';
import {ActivityIndicator, Text, View} from './ui';
import {Button} from './Button';
import {t} from '../locales';

export function AsyncState({error, retry}: { error?: string | null; retry?: () => void }) {
    return (
        <View style={styles.root}>
            {error ? (
                <>
                    <Text>{error}</Text>
                    {retry && <Button label={t('common.retry')} onPress={retry}/>}
                </>
            ) : (
                <ActivityIndicator size="large"/>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    root: {flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 20},
});
