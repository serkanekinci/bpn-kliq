import { useCallback, useMemo, useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { SvgXml } from 'react-native-svg';
import { Screen } from '../../components/Screen';
import { AsyncState } from '../../components/AsyncState';
import { Icon } from '../../components/Icon';
import { Button } from '../../components/Button';
import { View, Text, ScrollView, Pressable, Input, Modal } from '../../components/ui';
import { illustrations } from '../../assets/illustrations';
import { familyService } from '../../services/familyService';
import { useResource } from '../../hooks/useResource';
import { theme } from '../../theme';
import { styles } from './TransactionsScreen.styles';
const filters = [{ key: 'ALL', label: 'Tümü' }, { key: 'EXPENSE', label: 'Harcamalar' }, { key: 'INCOME', label: 'Gelen Transferler' }, { key: 'PENDING_APPROVAL', label: 'Onay Bekleyenler' }];
export default function TransactionsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, loading, error, retry } = useResource(useCallback(() => familyService.transactions(id), [id]));
  const [filter, setFilter] = useState('ALL');
  const [query, setQuery] = useState('');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [dateError, setDateError] = useState('');
  const [range, setRange] = useState({ start: '', end: '' });
  const [sheet, setSheet] = useState(false);
  const apply = () => {
    const valid = (date: string) => !date || (/^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(date)) && new Date(date).toISOString().slice(0, 10) === date);
    if (!valid(start) || !valid(end) || (start && end && start > end)) { setDateError('Tarihleri YYYY-AA-GG biçiminde ve doğru sırada girin.'); return; }
    setDateError(''); setRange({ start, end });
  };
  const visible = useMemo(() => data?.filter(item =>
    (filter === 'ALL' || item.type === filter || item.status === filter) &&
    item.title.toLocaleLowerCase('tr').includes(query.toLocaleLowerCase('tr')) &&
    (!range.start || item.date.slice(0, 10) >= range.start) &&
    (!range.end || item.date.slice(0, 10) <= range.end)
  ) ?? [], [data, filter, query, range]);
  return <Screen title="Hesap Hareketlerim">
    {loading || error ? <AsyncState error={error} retry={retry} /> : <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.filters}>
        <Input placeholder="İşlem ara" accessibilityLabel="İşlem ara" value={query} onChangeText={setQuery} />
        <Pressable style={styles.select} onPress={() => setSheet(true)}><Text size={13}>{filters.find(item => item.key === filter)?.label}</Text><Icon name="down" size={16} /></Pressable>
        <View style={styles.dates}><Input style={styles.date} placeholder="Başlangıç tarihi" accessibilityLabel="Başlangıç tarihi YYYY-AA-GG" value={start} onChangeText={setStart} maxLength={10} /><Input style={styles.date} placeholder="Bitiş tarihi" accessibilityLabel="Bitiş tarihi YYYY-AA-GG" value={end} onChangeText={setEnd} maxLength={10} /></View>
        <Text size={10} color={theme.colors.muted}>Tarih biçimi: YYYY-AA-GG</Text>
        {!!dateError && <Text style={styles.error}>{dateError}</Text>}
        <Button label="Listele" onPress={apply} />
      </View>
      {visible.length ? visible.map(item => <Pressable key={item.id} style={styles.row} onPress={() => router.push({ pathname: '/family/[id]/transaction/[transactionId]', params: { id, transactionId: item.id } })}>
        <View style={styles.icon}><Icon name={item.amount < 0 ? 'up' : 'down'} /></View>
        <View style={styles.copy}><Text size={10} color={theme.colors.muted}>{item.category}</Text><Text size={12} weight="semibold" numberOfLines={2}>{item.title}</Text>{item.requiresParentAction && <Text size={9} color={theme.colors.violet}>Onay bekliyor</Text>}</View>
        <View style={styles.amount}><Text size={9} color={theme.colors.muted}>{item.formattedDate}</Text><Text size={12} color={item.amount < 0 ? theme.colors.danger : theme.colors.ink}>{item.formattedAmount}</Text></View>
      </Pressable>) : <View style={styles.empty}><SvgXml xml={illustrations.empty} width={187} height={128} /><Text weight="bold">İşlem Bulunamadı</Text><Text size={12} style={styles.center} color={theme.colors.muted}>Seçilen tarih ve işlem türüne ait işlem bulunmuyor.</Text></View>}
    </ScrollView>}
    <Modal visible={sheet} onRequestClose={() => setSheet(false)} animationType="slide"><Pressable style={styles.scrim} onPress={() => setSheet(false)}><View style={styles.sheet}>
      <Text weight="bold">İşlem Türü</Text>{filters.map(item => <Pressable key={item.key} style={[styles.option, filter === item.key && styles.selected]} onPress={() => { setFilter(item.key); setSheet(false); }}><Text>{item.label}</Text></Pressable>)}
    </View></Pressable></Modal>
  </Screen>;
}
