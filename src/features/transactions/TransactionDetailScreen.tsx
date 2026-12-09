import { useCallback, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import { Screen } from '../../components/Screen';
import { Button } from '../../components/Button';
import { Dialog } from '../../components/Dialog';
import { AsyncState } from '../../components/AsyncState';
import { View, Text, ScrollView } from '../../components/ui';
import { familyService } from '../../services/familyService';
import { useResource } from '../../hooks/useResource';
import { styles } from './TransactionDetailScreen.styles';
import { theme } from '../../theme';
export default function TransactionDetailScreen() {
  const { id, transactionId } = useLocalSearchParams<{ id: string; transactionId: string }>();
  const { data, loading, error, retry } = useResource(useCallback(async () => {
    const transactions = await familyService.transactions(id);
    const item = transactions.find(item => item.id === transactionId);
    if (!item) throw new Error('İşlem bulunamadı.');
    return item;
  }, [id, transactionId]));
  const [receipt, setReceipt] = useState(false);
  return <Screen title="İşlem Detayı" footer={data && <Button label="Dekont Görüntüle" onPress={() => setReceipt(true)} />}>
    {loading || error ? <AsyncState error={error} retry={retry} /> : data && <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.summary}><Text weight="bold" size={18}>{data.title}</Text><Text color={theme.colors.muted}>{data.category}</Text></View>
      {[['İşlem No', data.id], ['İşlem Tarihi', data.formattedDate], ['Kanal', data.channel], ['Para Birimi', data.currency], ['Durum', data.requiresParentAction ? 'Veli onayı bekliyor' : 'Tamamlandı']].map(([label,value]) => <View key={label} style={styles.row}><Text size={12} color={theme.colors.muted}>{label}</Text><Text size={12} style={styles.value}>{value}</Text></View>)}
      <Text size={24} weight="bold" style={styles.total}>{data.formattedAmount}</Text>
    </ScrollView>}
    <Dialog visible={receipt} title="İşlem Dekontu" message={data ? [data.title, data.formattedDate, data.formattedAmount, 'İşlem No: ' + data.id].join('\n') : ''} onClose={() => setReceipt(false)} />
  </Screen>;
}
