import {View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Text} from '@/components/Text';
import {useTranslation} from '@/hooks/useTranslation';
import {styles} from './style';

export default function CardsScreen() {
    const t = useTranslation();

    const insets = useSafeAreaInsets();
    return (
        <View style={[styles.root, {paddingTop: insets.top}]}>
            <Text size="xxxl" weight="bold" style={styles.title}>
                {t('cards.title')}
            </Text>
        </View>
    );
}
