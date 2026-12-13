import {router} from 'expo-router';
import {StatusBar} from 'expo-status-bar';
import {useState} from 'react';
import {View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {operationIcons} from '@/assets';
import {Dialog} from '@/components/Dialog';
import {Pressable} from '@/components/Pressable';
import {ScrollView} from '@/components/ScrollView';
import {Text} from '@/components/Text';
import {Vector} from '@/components/Vector';
import {useTranslation} from '@/hooks/useTranslation';
import type {LocaleKey} from '@/locales';
import {styles} from './style';

const items: {
    labelKey: LocaleKey;
    icon: keyof typeof operationIcons;
    badge?: boolean;
    route?: '/family';
}[] = [
    {labelKey: 'operations.westernUnion', icon: 'western', badge: true},
    {labelKey: 'operations.fast', icon: 'fast', badge: true},
    {labelKey: 'operations.family', icon: 'family', badge: true, route: '/family'},
    {labelKey: 'operations.qr', icon: 'qr'},
    {labelKey: 'operations.topUp', icon: 'topup'},
    {labelKey: 'operations.send', icon: 'send'},
    {labelKey: 'operations.request', icon: 'request'},
    {labelKey: 'operations.pay', icon: 'pay'},
    {labelKey: 'operations.faq', icon: 'faq'},
    {labelKey: 'operations.contact', icon: 'contact'},
];
export default function OperationsScreen() {
    const t = useTranslation();

    const insets = useSafeAreaInsets();
    const [selected, setSelected] = useState<LocaleKey | ''>('');
    return (
        <View style={styles.root}>
            <StatusBar style="light"/>
            <View style={{backgroundColor: styles.header.backgroundColor, paddingTop: insets.top}}>
                <View style={styles.header}>
                    <Text size="xxxl" weight="bold" color="white">
                        {t('operations.title')}
                    </Text>
                </View>
            </View>
            <ScrollView contentContainerStyle={styles.list}>
                {items.map((item) => (
                    <Pressable
                        key={item.labelKey}
                        accessibilityLabel={t(item.labelKey)}
                        style={styles.row}
                        onPress={() => (item.route ? router.push(item.route) : setSelected(item.labelKey))}
                    >
                        <Vector source={operationIcons[item.icon]} width={24} height={24}/>
                        <Text weight="bold" style={styles.label}>
                            {t(item.labelKey)}
                        </Text>
                        <View style={styles.trailing}>
                            {item.badge && (
                                <View style={styles.badge}>
                                    <Text size="xxs" weight="bold" style={styles.badgeText}>
                                        {t('operations.new')}
                                    </Text>
                                </View>
                            )}
                            <Vector source={operationIcons.chevron} width={24} height={24}/>
                        </View>
                    </Pressable>
                ))}
            </ScrollView>
            <Dialog
                visible={!!selected}
                title={selected ? t(selected) : ''}
                message={t('operations.unavailable')}
                onClose={() => setSelected('')}
            />
        </View>
    );
}
