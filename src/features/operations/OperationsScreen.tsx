import {theme} from '../../theme';
import {useState} from 'react';
import {router} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {StatusBar} from 'expo-status-bar';
import {Pressable, ScrollView, Text, View} from '../../components/ui';
import {SvgXml} from 'react-native-svg';
import {operationIcons} from '../../components/icons';
import {Dialog} from '../../components/Dialog';
import {styles} from './OperationsScreen.styles';
import {type LocaleKey, t} from '../../locales';

const items: { labelKey: LocaleKey; icon: keyof typeof operationIcons; badge?: boolean }[] = [
    {labelKey: 'operations.westernUnion', icon: 'western', badge: true},
    {labelKey: 'operations.fast', icon: 'fast', badge: true},
    {labelKey: 'operations.family', icon: 'family', badge: true},
    {labelKey: 'operations.qr', icon: 'qr'},
    {labelKey: 'operations.topUp', icon: 'topup'},
    {labelKey: 'operations.send', icon: 'send'},
    {labelKey: 'operations.request', icon: 'request'},
    {labelKey: 'operations.pay', icon: 'pay'},
    {labelKey: 'operations.faq', icon: 'faq'},
    {labelKey: 'operations.contact', icon: 'contact'},
];
export default function OperationsScreen() {
    const insets = useSafeAreaInsets();
    const [selected, setSelected] = useState<LocaleKey | ''>('');
    return (
        <View style={styles.root}>
            <StatusBar style="light"/>
            <View style={{backgroundColor: styles.header.backgroundColor, paddingTop: insets.top}}>
                <View style={styles.header}>
                    <Text color={theme.colors.white} weight="bold" size={24}>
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
                        onPress={() =>
                            item.labelKey === 'operations.family'
                                ? router.push('/family')
                                : setSelected(item.labelKey)
                        }
                    >
                        <SvgXml xml={operationIcons[item.icon]} width={24} height={24}/>
                        <Text style={styles.label} size={14} weight="bold">
                            {t(item.labelKey)}
                        </Text>
                        <View style={styles.trailing}>
                            {item.badge && (
                                <View style={styles.badge}>
                                    <Text size={10} weight="bold" style={styles.badgeText}>
                                        {t('operations.new')}
                                    </Text>
                                </View>
                            )}
                            <SvgXml xml={operationIcons.chevron} width={24} height={24}/>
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
