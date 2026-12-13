import {View} from 'react-native';
import {ActivityIndicator} from '@/components/ActivityIndicator';
import {Button} from '@/components/Button';
import {Text} from '@/components/Text';
import {useTranslation} from '@/hooks/useTranslation';
import {styles} from './style';

export function AsyncState({error, retry}: { error?: string | null; retry?: () => void }) {
    const t = useTranslation();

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
