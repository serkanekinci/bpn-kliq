import {SvgXml} from 'react-native-svg';
import {transactionIcons} from '../../components/icons';
import {useState} from 'react';
import {router} from 'expo-router';
import {StatusBar} from 'expo-status-bar';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import * as Clipboard from 'expo-clipboard';
import {Pressable, ScrollView, Text, View} from '../../components/ui';
import {Icon, type IconName} from '../../components/Icon';
import {Dialog} from '../../components/Dialog';
import {CampaignCarousel} from '../../components/CampaignCarousel';
import {home} from '../../data/home';
import {theme} from '../../theme';
import {t} from '../../locales';
import {styles} from './HomeScreen.styles';

const actions: { label: string; icon: IconName }[] = [
    {label: t('home.actions.load'), icon: 'plus'},
    {label: t('home.actions.send'), icon: 'up'},
    {label: t('home.actions.request'), icon: 'down'},
    {
        label: t('home.actions.pay'),
        icon: 'minus',
    },
];
export default function HomeScreen() {
    const insets = useSafeAreaInsets();
    const [notice, setNotice] = useState('');
    const copy = async (value: string) => {
        try {
            await Clipboard.setStringAsync(value);
            setNotice(t('home.copySuccess'));
        } catch {
            setNotice(t('home.copyError'));
        }
    };
    return (
        <View style={styles.root}>
            <StatusBar style="light"/>
            <ScrollView>
                <View style={{backgroundColor: theme.colors.ink, paddingTop: insets.top}}>
                    <View style={styles.header}>
                        <View style={styles.account}>
                            <Pressable
                                style={styles.line}
                                onPress={() => void copy(home.kliqId)}
                                accessibilityLabel={t('home.copyKliqId')}
                            >
                                <Text style={styles.text} weight="bold" size={14} color={theme.colors.white}>
                                    {t('home.kliqId')} {home.kliqId}
                                </Text>
                                <Icon name="copy" size={14} color={theme.colors.white}/>
                            </Pressable>
                            <Pressable
                                style={styles.line}
                                onPress={() => void copy(home.iban)}
                                accessibilityLabel={t('home.copyIban')}
                            >
                                <Text style={styles.text} weight="bold" size={12} color={theme.colors.white}>
                                    {home.iban}
                                </Text>
                                <Icon name="copy" size={14} color={theme.colors.white}/>
                            </Pressable>
                        </View>
                        <View style={styles.tools}>
                            <Pressable
                                accessibilityLabel={t('home.notifications')}
                                onPress={() => setNotice(t('home.noNotifications'))}
                            >
                                <Icon name="bell" color={theme.colors.white}/>
                            </Pressable>
                            <Pressable
                                style={styles.avatar}
                                accessibilityLabel={t('home.profile')}
                                onPress={() => setNotice(t('home.activeAccount'))}
                            >
                                <Text style={styles.text} size={12} weight="bold">
                                    {home.initials}
                                </Text>
                            </Pressable>
                        </View>
                        <Text
                            weight="bold"
                            size={16}
                            color={theme.colors.white}
                            style={[styles.text, styles.balanceLabel]}
                        >
                            {t('home.totalBalance')}
                        </Text>
                        <Text weight="bold" color={theme.colors.mint} style={styles.balance}>
                            {home.balance}
                        </Text>
                        <View style={styles.actions}>
                            {actions.map((action) => (
                                <Pressable
                                    key={action.label}
                                    style={styles.action}
                                    onPress={() => router.push('/operations')}
                                >
                                    <Icon name={action.icon}/>
                                    <Text style={styles.text} weight="bold" size={12}>
                                        {action.label}
                                    </Text>
                                </Pressable>
                            ))}
                        </View>
                    </View>
                </View>
                <CampaignCarousel
                    items={home.campaigns}
                    onPress={() => router.push('/family')}
                    style={styles.carousel}
                />
                <View style={styles.section}>
                    <Text style={styles.text} weight="bold" size={18}>
                        {t('home.transactions')}
                    </Text>
                    <Pressable style={styles.sectionLink} onPress={() => router.push('/family')}>
                        <Text style={styles.text} color={theme.colors.violet} weight="bold" size={12}>
                            {t('home.seeAll')}
                        </Text>
                        <Icon name="arrow" color={theme.colors.violet} size={22}/>
                    </Pressable>
                </View>
                <View style={styles.transactions}>
                    {home.transactions.map((item) => (
                        <Pressable
                            key={item.id}
                            style={styles.transaction}
                            onPress={() => router.push('/family')}
                        >
                            <SvgXml xml={transactionIcons[item.icon]} width={48} height={48}/>
                            <View style={styles.transactionCopy}>
                                <Text style={styles.text} weight="regular" size={12} color={theme.colors.muted}>
                                    {t(item.subtitleKey)}
                                </Text>
                                <Text style={styles.text} size={14}>
                                    {item.title}
                                </Text>
                            </View>
                            <View style={styles.transactionAmount}>
                                <Text style={styles.text} weight="regular" size={10} color={theme.colors.muted}>
                                    {item.date}
                                </Text>
                                <Text
                                    style={styles.text}
                                    weight="regular"
                                    size={14}
                                    color={item.expense ? theme.colors.danger : theme.colors.ink}
                                >
                                    {item.amount}
                                </Text>
                            </View>
                        </Pressable>
                    ))}
                </View>
            </ScrollView>
            <Dialog
                visible={!!notice}
                title={t('common.information')}
                message={notice}
                onClose={() => setNotice('')}
            />
        </View>
    );
}
