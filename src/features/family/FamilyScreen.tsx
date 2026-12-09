import { router } from 'expo-router';
import { SvgXml } from 'react-native-svg';
import { Screen } from '../../components/Screen';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { AsyncState } from '../../components/AsyncState';
import { View, Text, ScrollView, Pressable } from '../../components/ui';
import { illustrations } from '../../assets/illustrations';
import { useResource } from '../../hooks/useResource';
import { familyService, parent } from '../../services/familyService';
import { styles } from './FamilyScreen.styles';
import { theme } from '../../theme';
export default function FamilyScreen() {
  const { data, error, loading, retry } = useResource(familyService.listChildren);
  return <Screen title="Kliq Ailem" footer={<Button label="Kliq Aileme Ekle" disabled={loading || (data?.length ?? 0) >= parent.maxAllowedChildren} onPress={() => router.push('/family/add')} />}>
    {loading || error ? <AsyncState error={error} retry={retry} /> :
      <ScrollView contentContainerStyle={styles.content}>
        <Text size={11} weight="bold">Kliq Ailem</Text>
        {data?.length ? data.map(child => <Pressable key={child.id} style={styles.row} onPress={() => router.push({ pathname: '/family/[id]', params: { id: child.id } })}>
          <View style={styles.avatar}><Text weight="bold" size={12}>{child.fullName.split(' ').map(word => word[0]).slice(0, 2).join('')}</Text></View>
          <View style={styles.copy}><Text size={13} weight="bold" numberOfLines={1}>{child.fullName}</Text><Text color={theme.colors.muted} size={10}>{child.account.formattedBalance}</Text></View>
          <Icon name="chevron" size={18} />
        </Pressable>) : <View style={styles.empty}>
          <SvgXml xml={illustrations.family} width={180} height={180} /><Text weight="bold">Henüz Aile Üyesi Eklemedin</Text>
          <Text color={theme.colors.muted}>Velisi olduğun çocukların hesaplarını buradan yönetebilirsin.</Text>
        </View>}
      </ScrollView>}
  </Screen>;
}
