import { useCallback, useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { Screen } from '../../components/Screen';
import { View, Text, ScrollView, Pressable } from '../../components/ui';
import { AsyncState } from '../../components/AsyncState';
import { Icon } from '../../components/Icon';
import { Dialog } from '../../components/Dialog';
import { useResource } from '../../hooks/useResource';
import { familyService } from '../../services/familyService';
import { styles } from './ChildScreen.styles';
export default function ChildScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, error, loading, retry } = useResource(useCallback(() => familyService.child(id), [id]));
  const [notice, setNotice] = useState('');
  return <Screen title={data?.fullName ?? 'Kliq Ailem'}>
    {loading || error ? <AsyncState error={error} retry={retry} /> : <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.account}><Text weight="bold" size={13}>{data?.account.iban || 'Hesap hazırlanıyor'}</Text><Text size={12}>Bakiye: {data?.account.formattedBalance}</Text></View>
      <View><Text size={11} weight="bold" style={styles.label}>Hesap ve Kart Ayarları</Text><View style={styles.group}>
        <Pressable style={styles.row} onPress={() => router.push({ pathname: '/family/[id]/transactions', params: { id } })}><Text size={13}>Hesap Hareketleri</Text><Icon name="chevron" size={16} /></Pressable>
        <Pressable style={styles.row} onPress={() => router.push({ pathname: '/family/[id]/permissions', params: { id } })}><Text size={13}>Limit ve Yetki İşlemleri</Text><Icon name="chevron" size={16} /></Pressable>
        <Pressable style={styles.row} onPress={() => setNotice('Kart işlemleri için müşteri hizmetleriyle iletişime geçebilirsin.')}><Text size={13}>Fiziki Kart Kayıp / Çalıntı / İptal</Text><Icon name="chevron" size={16} /></Pressable>
        <Pressable style={styles.row} onPress={() => setNotice('Sanal kart iptal hizmeti henüz kullanılamıyor.')}><Text size={13}>Sanal Kart İptal</Text><Icon name="chevron" size={16} /></Pressable>
      </View></View>
    </ScrollView>}
    <Dialog visible={!!notice} title="Bilgilendirme" message={notice} onClose={() => setNotice('')} />
  </Screen>;
}
