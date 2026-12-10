import {useCallback, useState} from 'react';
import {router, useLocalSearchParams} from 'expo-router';
import {Screen} from '../../components/Screen';
import {Button} from '../../components/Button';
import {Dialog} from '../../components/Dialog';
import {AsyncState} from '../../components/AsyncState';
import {Pressable, ScrollView, Text, View} from '../../components/ui';
import {familyService} from '../../services/familyService';
import {useResource} from '../../hooks/useResource';
import {styles} from './TransactionDetailScreen.styles';
import {theme} from '../../theme';
import {t} from '../../locales';
import {Icon} from '../../components/Icon';
import {SvgXml} from 'react-native-svg';
import {fastWordmarkSvg, kliqWordmarkSvg, transactionIcons} from '../../components/icons';
import {iconForTransaction, type TransactionIconName} from './transactionPresentation';

const categoryName = (category: string) => {
    const key = category.includes('Dijital')
        ? 'transactions.categoryDigital'
        : category.includes('Eğitim')
            ? 'transactions.categoryEducation'
            : category.includes('Harçlık')
                ? 'transactions.categoryAllowance'
                : category.includes('Yeme')
                    ? 'transactions.categoryFood'
                    : category.includes('Ulaşım')
                        ? 'transactions.categoryTransport'
                        : category.includes('Market')
                            ? 'transactions.categoryGrocery'
                            : category.includes('Nakit')
                                ? 'transactions.categoryCash'
                                : null;
    return key ? t(key) : category;
};
const money = (amount: number) =>
    `${Math.abs(amount).toLocaleString('tr-TR', {minimumFractionDigits: 2, maximumFractionDigits: 2})} TL`;
const channelName = (channel: string) =>
    ({
        FAST_TRANSFER: t('transactions.internetMobile'),
        INTERNAL_TRANSFER: t('transactions.internetMobile'),
        POS_CONTACTLESS: t('transactions.channelPos'),
        POS_CHIP: t('transactions.channelPos'),
        E_COMMERCE: t('transactions.internetMobile'),
        ATM_QR: t('transactions.atm'),
    })[channel] ?? channel;
export default function TransactionDetailScreen() {
    const {id, transactionId, icon} = useLocalSearchParams<{
        id: string;
        transactionId: string;
        icon?: string;
    }>();
    const {data, loading, error, retry} = useResource(
        useCallback(async () => {
            const transactions = await familyService.transactions(id);
            const item = transactions.find((item) => item.id === transactionId);
            if (!item) throw new Error(t('transactions.notFoundError'));
            return item;
        }, [id, transactionId]),
    );
    const [receipt, setReceipt] = useState(false);
    const repeatable = data?.channel === 'FAST_TRANSFER' && data.amount < 0;
    const outgoing = data?.amount !== undefined && data.amount < 0;
    const routeIcon = Array.isArray(icon) ? icon[0] : icon;
    const transactionIconName: TransactionIconName =
        routeIcon && routeIcon in transactionIcons
            ? (routeIcon as TransactionIconName)
            : data
                ? iconForTransaction(data)
                : 'outgoing';
    const recipientName = data?.title.includes(' - ')
        ? data.title.split(' - ')[0]
        : (data?.title ?? t('transactions.defaultRecipient'));
    const rows: [string, string][] = data
        ? [
            [t('transactions.senderName'), 'Ahmet Yılmaz'],
            [t('transactions.senderIban'), 'TR11 1111 1111 1111 1111 11 14'],
            [t('transactions.recipientIban'), 'TR00 0000 0000 0000 0000 00 00'],
            [t('transactions.recipientName'), recipientName],
            [
                t('transactions.recipientAddressType'),
                data.channel === 'FAST_TRANSFER' ? t('family.phoneNumber') : '—',
            ],
            [
                t('transactions.easyAddressInfo'),
                data.channel === 'FAST_TRANSFER' ? '+90 5** *** ** 14' : '—',
            ],
            [
                t('transactions.type'),
                `${data.channel === 'FAST_TRANSFER' ? t('transactions.channelFast') : categoryName(data.category)} ${outgoing ? t('transactions.outgoingTransfer') : t('transactions.incomingTransfer')}`,
            ],
            [
                t('transactions.date'),
                (() => {
                    const date = new Date(data.date);
                    return `${String(date.getDate()).padStart(2, '0')}.${String(date.getMonth() + 1).padStart(2, '0')}.${date.getFullYear()} - ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
                })(),
            ],
            [t('transactions.channel'), channelName(data.channel)],
            [t('transactions.amount'), `${outgoing ? '-' : '+'}${money(data.amount)}`],
            [t('transactions.fee'), t('transactions.zeroAmount')],
            [t('transactions.description'), data.title],
        ]
        : [];
    return (
        <Screen
            title={t('transactions.detailTitle')}
            headerRight={
                <Pressable
                    accessibilityLabel="Ana sayfaya dön"
                    onPress={() => router.replace('/')}
                    style={styles.homeButton}
                >
                    <Icon name="home" size={24}/>
                </Pressable>
            }
            footer={
                data && (
                    <>
                        <Button
                            label={t('transactions.receipt')}
                            onPress={() => setReceipt(true)}
                            textStyle={styles.actionText}
                        />
                        {repeatable && (
                            <Button
                                label={t('transactions.repeat')}
                                variant="outline"
                                onPress={() => setReceipt(true)}
                                textStyle={styles.actionText}
                            />
                        )}
                        <View style={styles.brandFooter}>
                            <SvgXml xml={kliqWordmarkSvg} width={62} height={21}/>
                            <SvgXml xml={fastWordmarkSvg} width={48} height={35}/>
                        </View>
                    </>
                )
            }
        >
            {loading || error ? (
                <AsyncState error={error} retry={retry}/>
            ) : (
                data && (
                    <ScrollView contentContainerStyle={styles.content}>
                        <View style={styles.transactionCard}>
                            <View style={styles.summary}>
                                <SvgXml xml={transactionIcons[transactionIconName]} width={48} height={48}/>
                                <View style={styles.summaryCopy}>
                                    <Text size={14} weight="bold" color={theme.colors.ink}>
                                        {data.channel === 'FAST_TRANSFER'
                                            ? t('transactions.channelFast')
                                            : categoryName(data.category)}
                                    </Text>
                                    <Text size={12} color={theme.colors.muted}>
                                        {outgoing
                                            ? t('transactions.outgoingTransfer')
                                            : t('transactions.incomingTransfer')}
                                    </Text>
                                </View>
                            </View>
                            <View style={styles.details}>
                                {rows.map(([label, value], index) => (
                                    <View
                                        key={label}
                                        style={[styles.row, index === rows.length - 1 && styles.lastRow]}
                                    >
                                        <Text size={10} color={theme.colors.ink} style={styles.label} numberOfLines={1}>
                                            {label}
                                        </Text>
                                        <Text size={10} color={theme.colors.muted} style={styles.colon}>
                                            :
                                        </Text>
                                        <Text size={10} weight="semibold" style={styles.value}>
                                            {value}
                                        </Text>
                                    </View>
                                ))}
                            </View>
                            <View style={styles.total}>
                                <Text size={12} color={theme.colors.ink}>
                                    {t('transactions.amount')}
                                </Text>
                                <Text size={18} weight="bold">
                                    {money(data.amount)}
                                </Text>
                            </View>
                        </View>
                    </ScrollView>
                )
            )}
            <Dialog
                visible={receipt}
                title={t('transactions.receiptTitle')}
                message={
                    data
                        ? [
                            data.title,
                            data.formattedDate,
                            data.formattedAmount,
                            t('transactions.transactionNumber', {id: data.id}),
                        ].join('\n')
                        : ''
                }
                onClose={() => setReceipt(false)}
            />
        </Screen>
    );
}
