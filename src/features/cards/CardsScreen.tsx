import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Text, View} from '../../components/ui';
import {styles} from './CardsScreen.styles';
import {t} from '../../locales';

export default function CardsScreen() {
    const insets = useSafeAreaInsets();
    return (
        <View style={[styles.root, {paddingTop: insets.top}]}>
            <Text size={24} weight="bold" style={styles.title}>
                {t('cards.title')}
            </Text>
        </View>
    );
}
