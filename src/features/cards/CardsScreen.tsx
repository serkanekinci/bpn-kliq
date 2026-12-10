import {theme} from '../../theme';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Pressable, Text, View} from '../../components/ui';
import {useResource} from '../../hooks/useResource';
import {familyService} from '../../services/familyService';
import {AsyncState} from '../../components/AsyncState';
import {router} from 'expo-router';
import {styles} from './CardsScreen.styles';
import {t} from '../../locales';

export default function CardsScreen() {
    const insets = useSafeAreaInsets();
    const {data, loading, error, retry} = useResource(familyService.listChildren);
    return (
        <View style={[styles.root, {paddingTop: insets.top}]}>
            <Text size={24} weight="bold" style={styles.title}>
                {t('cards.title')}
            </Text>
            {loading || error ? (
                <AsyncState error={error} retry={retry}/>
            ) : (
                data?.map((child) => (
                    <Pressable
                        key={child.id}
                        style={[styles.card, {marginBottom: 16}]}
                        onPress={() =>
                            router.push({pathname: '/family/[id]/permissions', params: {id: child.id}})
                        }
                    >
                        <Text size={20} color={theme.colors.white} weight="bold">
                            {t('cards.card')}
                        </Text>
                        <Text color={theme.colors.white}>{child.account.card.maskedCardNumber}</Text>
                        <Text color={theme.colors.white}>{child.fullName}</Text>
                    </Pressable>
                ))
            )}
        </View>
    );
}
