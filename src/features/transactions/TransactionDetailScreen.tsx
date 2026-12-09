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
const money = (amount: number) => `${Math.abs(amount).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} TL`;
const channelName = (channel: string) => ({ FAST_TRANSFER: 'İnternet-Mobil', INTERNAL_TRANSFER: 'İnternet-Mobil', POS_CONTACTLESS: 'POS', POS_CHIP: 'POS', E_COMMERCE: 'İnternet-Mobil', ATM_QR: 'ATM' }[channel] ?? channel);
export default function TransactionDetailScreen() {
  const { id, transactionId } = useLocalSearchParams<{ id: string; transactionId: string }>();
  const { data, loading, error, retry } = useResource(useCallback(async () => {
    const transactions = await familyService.transactions(id);
    const item = transactions.find(item => item.id === transactionId);
    if (!item) throw new Error('İşlem bulunamadı.');
    return item;
  }, [id, transactionId]));
  const [receipt, setReceipt] = useState(false);
  const repeatable = data?.channel === 'FAST_TRANSFER' && data.amount < 0;
  const outgoing = data?.amount !== undefined && data.amount < 0;
  const recipientName = data?.title.includes(' - ') ? data.title.split(' - ')[0] : data?.title ?? 'Alıcı';
  const rows: [string, string][] = data ? [
    ['Gönderen Hesap Adı', 'Ahmet Yılmaz'],
    ['Gönderen IBAN', 'TR11 1111 1111 1111 1111 11 14'],
    ['Alıcı IBAN', 'TR00 0000 0000 0000 0000 00 00'],
    ['Alıcı Ad Soyad / Unvan', recipientName],
    ['Alıcı Kolay Adres Tipi', data.channel === 'FAST_TRANSFER' ? 'Telefon Numarası' : '—'],
    ['Kolay Adres Bilgisi', data.channel === 'FAST_TRANSFER' ? '+90 5** *** ** 14' : '—'],
    ['İşlem Tipi', `${data.channel === 'FAST_TRANSFER' ? 'FAST' : data.category} ${outgoing ? 'Giden Para Transferi' : 'Gelen Para'}`],
    ['İşlem Tarihi', (() => { const date = new Date(data.date); return `${String(date.getDate()).padStart(2, '0')}.${String(date.getMonth() + 1).padStart(2, '0')}.${date.getFullYear()} - ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`; })()],
    ['Kanal', channelName(data.channel)],
    ['Tutar', `${outgoing ? '-' : '+'}${money(data.amount)}`],
    ['İşlem Ücreti', '0,00 TL'],
    ['Açıklama', data.title],
  ] : [];
  return <Screen title="İşlem Detayı" footer={data && <>
    <Button label="Dekont Görüntüle" onPress={() => setReceipt(true)} />
    {repeatable && <Button label="Tekrarla" variant="outline" onPress={() => setReceipt(true)} />}
    <View style={styles.brandFooter}><View style={styles.kliqLogo}><Text weight="bold" size={15} color={theme.colors.ink}>Kliq</Text></View><View style={styles.fastLogo}><Text weight="bold" size={16} color="#246BFD">fast</Text><Text size={7} color={theme.colors.muted} style={styles.legal}>FAST işlemleri TCMB tarafından işletilmektedir.</Text></View></View>
  </>}>
    {loading || error ? <AsyncState error={error} retry={retry} /> : data && <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.summary}><Text size={11} color={theme.colors.muted}>{data.channel === 'FAST_TRANSFER' ? 'FAST' : data.category}</Text><Text weight="bold" size={16}>{data.title}</Text><Text size={12} color={theme.colors.muted}>{outgoing ? 'Giden Para Transferi' : 'Gelen Para'}</Text></View>
      <View style={styles.details}>{rows.map(([label, value]) => <View key={label} style={styles.row}><Text size={10} color={theme.colors.muted} style={styles.label}>{label}</Text><Text size={11} weight="medium" style={styles.value}>{value}</Text></View>)}</View>
      <View style={styles.total}><Text size={12} color={theme.colors.muted}>Toplam</Text><Text size={18} weight="bold">{money(data.amount)}</Text></View>
    </ScrollView>}
    <Dialog visible={receipt} title="İşlem Dekontu" message={data ? [data.title, data.formattedDate, data.formattedAmount, 'İşlem No: ' + data.id].join('\n') : ''} onClose={() => setReceipt(false)} />
  </Screen>;
}
