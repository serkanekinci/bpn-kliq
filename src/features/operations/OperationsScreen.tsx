import { useState } from 'react';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Text, View, ScrollView, Pressable } from '../../components/ui';
import { Icon, type IconName } from '../../components/Icon';
import { Dialog } from '../../components/Dialog';
import { theme } from '../../theme';
import { styles } from './OperationsScreen.styles';
const items: { label: string; icon: IconName; badge?: boolean }[] = [
  { label: 'Western Union', icon: 'arrow', badge: true }, { label: 'FAST İşlemleri', icon: 'arrow', badge: true },
  { label: 'Kliq Ailem', icon: 'family', badge: true }, { label: 'QR İşlemleri', icon: 'grid' },
  { label: 'Para Yükle', icon: 'plus' }, { label: 'Para Gönder', icon: 'up' }, { label: 'Para İste', icon: 'down' },
  { label: 'Ödeme Yap', icon: 'minus' }, { label: 'Sıkça Sorulan Sorular', icon: 'receipt' },
];
export default function OperationsScreen() {
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState('');
  return <View style={styles.root}>
    <StatusBar style="light" /><View style={[styles.header, { paddingTop: insets.top + 20 }]}><Text color="white" weight="bold" size={22}>İşlemler</Text></View>
    <ScrollView contentContainerStyle={styles.list}>{items.map(item => <Pressable key={item.label} style={styles.row}
      onPress={() => item.label === 'Kliq Ailem' ? router.push('/family') : setSelected(item.label)}>
      <Icon name={item.icon} size={20} color={theme.colors.primary} /><Text style={styles.label} size={13} weight="bold">{item.label}</Text>
      {item.badge && <View style={styles.badge}><Text size={9}>Yeni</Text></View>}<Icon name="chevron" size={20} color={theme.colors.muted} />
    </Pressable>)}</ScrollView>
    <Dialog visible={!!selected} title={selected} message="Bu işlem için henüz kullanılabilir bir hizmet bulunmuyor." onClose={() => setSelected('')} />
  </View>;
}
