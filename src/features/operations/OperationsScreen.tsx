import { useState } from 'react';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Text, View, ScrollView, Pressable } from '../../components/ui';
import { SvgXml } from 'react-native-svg';
import { operationIcons } from '../../assets/operationIcons';
import { Dialog } from '../../components/Dialog';
import { styles } from './OperationsScreen.styles';
const items: { label: string; icon: keyof typeof operationIcons; badge?: boolean }[] = [
  { label: 'Western Union', icon: 'western', badge: true }, { label: 'FAST İşlemleri', icon: 'fast', badge: true },
  { label: 'Kliq Ailem', icon: 'family', badge: true }, { label: 'QR İşlemleri', icon: 'qr' },
  { label: 'Para Yükle', icon: 'topup' }, { label: 'Para Gönder', icon: 'send' }, { label: 'Para İste', icon: 'request' },
  { label: 'Ödeme Yap', icon: 'pay' }, { label: 'Sıkça Sorulan Sorular', icon: 'faq' }, { label: 'Bize Ulaşın', icon: 'contact' },
];
export default function OperationsScreen() {
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState('');
  return <View style={styles.root}>
    <StatusBar style="light" /><View style={{ backgroundColor: styles.header.backgroundColor, paddingTop: insets.top }}><View style={styles.header}><Text color="white" weight="bold" size={24}>İşlemler</Text></View></View>
    <ScrollView contentContainerStyle={styles.list}>{items.map(item => <Pressable key={item.label} style={styles.row}
      onPress={() => item.label === 'Kliq Ailem' ? router.push('/family') : setSelected(item.label)}>
      <SvgXml xml={operationIcons[item.icon]} width={24} height={24} /><Text style={styles.label} size={14} weight="bold">{item.label}</Text>
      <View style={styles.trailing}>{item.badge && <View style={styles.badge}><Text size={10} weight="bold" style={styles.badgeText}>Yeni</Text></View>}<SvgXml xml={operationIcons.chevron} width={24} height={24} /></View>
    </Pressable>)}</ScrollView>
    <Dialog visible={!!selected} title={selected} message="Bu işlem için henüz kullanılabilir bir hizmet bulunmuyor." onClose={() => setSelected('')} />
  </View>;
}
