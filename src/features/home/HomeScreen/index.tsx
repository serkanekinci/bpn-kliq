import {router} from 'expo-router';
import {StatusBar} from 'expo-status-bar';
import {useState} from 'react';
import {View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {transactionIcons} from '@/assets';
import {Dialog} from '@/components/Dialog';
import {Icon} from '@/components/Icon';
import {ScrollView} from '@/components/ScrollView';
import {Text} from '@/components/Text';
import {Vector} from '@/components/Vector';
import {useTranslation} from '@/hooks/useTranslation';
import {getLocale, type LocaleKey, setLocale} from '@/locales';
import {home} from '@/mocks/fixtures/home';
import {theme} from '@/theme';
import {formatCurrency} from '@/utils/currency';
import {formatDateTime} from '@/utils/date';
import {AccountHeader} from './AccountHeader';
import {CampaignCarousel} from './CampaignCarousel';
import {styles} from './style';

export default function HomeScreen() {
    const t = useTranslation();

    const insets = useSafeAreaInsets();
    const [notice, setNotice] = useState<LocaleKey>();
    return (
        <View style={styles.root}>
            <StatusBar style="light"/>
            <ScrollView>
                <View style={{backgroundColor: theme.colors.ink, paddingTop: insets.top}}>
                    <AccountHeader account={home} onNotice={setNotice}/>
                </View>
                <CampaignCarousel
                    items={home.campaigns}
                    onPress={() => router.push('/family')}
                    style={styles.carousel}
                />
                <View style={styles.section}>
                    <Text size="xl" weight="bold" style={styles.text}>
                        {t('home.transactions')}
                    </Text>
                    <View style={styles.sectionLink}>
                        <Text size="sm" weight="bold" style={styles.text} color="violet">
                            {t('home.seeAll')}
                        </Text>
                        <Icon name="arrow" color={theme.colors.violet} size={22}/>
                    </View>
                </View>
                <View style={styles.transactions}>
                    {home.transactions.map((item) => (
                        <View key={item.id} style={styles.transaction}>
                            <Vector source={transactionIcons[item.icon]} width={48} height={48}/>
                            <View style={styles.transactionCopy}>
                                <Text size="sm" weight="regular" style={styles.text} color="muted">
                                    {t(item.subtitleKey)}
                                </Text>
                                <Text style={styles.text}>{item.title}</Text>
                            </View>
                            <View style={styles.transactionAmount}>
                                <Text size="xxs" weight="regular" style={styles.text} color="muted">
                                    {formatDateTime(item.date)}
                                </Text>
                                <Text
                                    weight="regular"
                                    style={styles.text}
                                    color={item.amount.amountInMinorUnits < 0 ? 'danger' : 'ink'}
                                >
                                    {formatCurrency(item.amount, 'signed')}
                                </Text>
                            </View>
                        </View>
                    ))}
                </View>
            </ScrollView>
            <Dialog
                visible={!!notice}
                title={t('common.information')}
                message={notice ? t(notice) : ''}
                secondaryAction={
                    notice === 'home.activeAccount'
                        ? {
                            label: getLocale() === 'tr' ? 'English' : 'Türkçe',
                            onPress: () => {
                                setNotice(undefined);
                                setLocale(getLocale() === 'tr' ? 'en' : 'tr');
                            },
                        }
                        : undefined
                }
                onClose={() => setNotice(undefined)}
            />
        </View>
    );
}
