import { useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Clipboard from 'expo-clipboard';
import { View, Text, Pressable, ScrollView } from '../../components/ui';
import { Icon, type IconName } from '../../components/Icon';
import { Dialog } from '../../components/Dialog';
import { CampaignCarousel } from './CampaignCarousel';
import { home } from '../../data/home';
import { theme } from '../../theme';
import { styles } from './HomeScreen.styles';
const actions: { label: string; icon: IconName }[] = [
  { label: 'Yükle', icon: 'plus' }, { label: 'Gönder', icon: 'up' }, { label: 'İste', icon: 'down' }, { label: 'Öde', icon: 'minus' },
];
export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const [notice, setNotice] = useState('');
  const copy = async (value: string) => {
    try { await Clipboard.setStringAsync(value); setNotice('Panoya kopyalandı.'); }
    catch { setNotice('Kopyalama tamamlanamadı.'); }
  };
  return <View style={styles.root}>
    <StatusBar style="light" />
    <ScrollView>
      <View style={{ backgroundColor: theme.colors.ink, paddingTop: insets.top }}>
        <View style={styles.header}>
          <View style={styles.account}>
            <Pressable style={styles.line} onPress={() => void copy(home.kliqId)} accessibilityLabel="Kliq ID kopyala">
              <Text weight="bold" size={14} color="white">Kliq ID: {home.kliqId}</Text><Icon name="copy" size={14} color="white" />
            </Pressable>
            <Pressable style={styles.line} onPress={() => void copy(home.iban)} accessibilityLabel="IBAN kopyala">
              <Text weight="semibold" size={12} color="white">{home.iban}</Text><Icon name="copy" size={14} color="white" />
            </Pressable>
          </View>
          <View style={styles.tools}>
            <Pressable accessibilityLabel="Bildirimler" onPress={() => setNotice('Yeni bildirimin bulunmuyor.')}><Icon name="bell" color="white" /></Pressable>
            <Pressable style={styles.avatar} accessibilityLabel="Profil" onPress={() => setNotice('Kliq hesabın aktif.')}><Text size={12} weight="bold">{home.initials}</Text></Pressable>
          </View>
          <Text weight="bold" size={16} color="white" style={styles.balanceLabel}>Toplam Bakiye</Text>
          <Text weight="bold" color={theme.colors.mint} style={styles.balance}>{home.balance}</Text>
          <View style={styles.actions}>{actions.map(action => <Pressable key={action.label} style={styles.action} onPress={() => router.push('/operations')}>
            <Icon name={action.icon} /><Text weight="bold" size={12}>{action.label}</Text>
          </Pressable>)}</View>
        </View>
      </View>
      <CampaignCarousel items={home.campaigns} onPress={() => router.push('/family')} style={styles.carousel} />
      <View style={styles.section}>
        <Text weight="bold" size={18}>Hesap Hareketlerim</Text>
        <Pressable style={styles.sectionLink} onPress={() => router.push('/family')}><Text color={theme.colors.violet} weight="bold" size={12}>Tümünü Gör</Text><Icon name="arrow" color={theme.colors.violet} size={22} /></Pressable>
      </View>
      <View style={styles.transactions}>{home.transactions.map(item => <Pressable key={item.id} style={styles.transaction} onPress={() => router.push('/family')}>
        <View style={styles.transactionIcon}><Icon name={item.expense ? 'up' : 'down'} size={28} color={item.expense ? theme.colors.ink : '#00643A'} /></View>
        <View style={styles.transactionCopy}><Text size={11} color={theme.colors.muted}>{item.subtitle}</Text><Text size={14}>{item.title}</Text></View>
        <View style={styles.transactionAmount}><Text size={9} color={theme.colors.muted}>{item.date}</Text><Text size={14} color={item.expense ? theme.colors.danger : theme.colors.ink}>{item.amount}</Text></View>
      </Pressable>)}</View>
    </ScrollView>
    <Dialog visible={!!notice} title="Bilgilendirme" message={notice} onClose={() => setNotice('')} />
  </View>;
}
