import {Tabs} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {tabIcons} from '@/assets';
import {Vector} from '@/components/Vector';
import {useTranslation} from '@/hooks/useTranslation';
import {theme} from '@/theme';

const tabs = [
    {name: 'index', title: 'common.accounts', icon: tabIcons.wallet, active: tabIcons.walletActive},
    {
        name: 'cards',
        title: 'cards.title',
        icon: tabIcons.cards,
        active: tabIcons.cards,
    },
    {
        name: 'operations',
        title: 'operations.title',
        icon: tabIcons.grid,
        active: tabIcons.gridActive,
    },
] as const;
export default function TabLayout() {
    const t = useTranslation();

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
                    fontSize: theme.sizes.sm,
                    fontFamily: theme.fonts.semibold,
                    letterSpacing: 0.2,
                    marginTop: 5,
                },
            }}
        >
            {tabs.map(({name, title, icon, active}) => (
                <Tabs.Screen
                    key={name}
                    name={name}
                    options={{
                        title: t(title),
                        tabBarIcon: ({focused}) => (
                            <Vector
                                source={focused ? active : icon}
                                color={focused ? theme.colors.primary : theme.colors.muted}
                                width={24}
                                height={24}
                            />
                        ),
                    }}
                />
            ))}
        </Tabs>
    );
}
