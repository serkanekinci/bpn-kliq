import { Tabs } from 'expo-router';
import { Icon } from '../../components/Icon';
import { theme } from '../../theme';
export default function TabLayout() {
  return <Tabs screenOptions={{
    headerShown: false, tabBarActiveTintColor: theme.colors.primary, tabBarInactiveTintColor: theme.colors.muted,
    tabBarStyle: { borderTopWidth: 0, borderTopLeftRadius: 16, borderTopRightRadius: 16, backgroundColor: 'white', height: 92, paddingTop: 12, paddingBottom: 24 },
    tabBarLabelStyle: { fontFamily: theme.fonts.semibold, fontSize: 12, marginTop: 5 },
  }}>
    <Tabs.Screen name="index" options={{ title: 'Hesaplarım', tabBarIcon: ({ color, focused }) => <Icon name="wallet" color={typeof color === 'string' ? color : undefined} filled={focused} /> }} />
    <Tabs.Screen name="cards" options={{ title: 'Kartlarım', tabBarIcon: ({ color }) => <Icon name="cards" color={typeof color === 'string' ? color : undefined} /> }} />
    <Tabs.Screen name="operations" options={{ title: 'İşlemler', tabBarIcon: ({ color, focused }) => <Icon name="grid" color={typeof color === 'string' ? color : undefined} filled={focused} /> }} />
  </Tabs>;
}
