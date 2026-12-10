import {Tabs} from 'expo-router';
import {SvgXml} from 'react-native-svg';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {tabIcons} from '../../components/icons';
import {theme} from '../../theme';

export default function TabLayout() {
    const insets = useSafeAreaInsets();
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: theme.colors.primary,
                tabBarInactiveTintColor: theme.colors.muted,
                tabBarStyle: {
                    borderTopWidth: 0,
                    borderTopLeftRadius: 16,
                    borderTopRightRadius: 16,
                    backgroundColor: theme.colors.white,
                    height: 70 + insets.bottom,
                    paddingTop: 12,
                    paddingBottom: insets.bottom,
                },
                tabBarLabelStyle: {
                    fontFamily: theme.fonts.semibold,
                    fontSize: 12,
                    letterSpacing: 0.2,
                    marginTop: 5,
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Hesaplarım',
                    tabBarIcon: ({focused}) => (
                        <SvgXml
                            xml={focused ? tabIcons.walletActive : tabIcons.wallet}
                            width={24}
                            height={24}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="cards"
                options={{
                    title: 'Kartlarım',
                    tabBarIcon: ({focused}) => (
                        <SvgXml
                            xml={
                                focused
                                    ? tabIcons.cards.replaceAll(theme.colors.muted, theme.colors.primary)
                                    : tabIcons.cards
                            }
                            width={24}
                            height={24}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="operations"
                options={{
                    title: 'İşlemler',
                    tabBarIcon: ({focused}) => (
                        <SvgXml xml={focused ? tabIcons.gridActive : tabIcons.grid} width={24} height={24}/>
                    ),
                }}
            />
        </Tabs>
    );
}
