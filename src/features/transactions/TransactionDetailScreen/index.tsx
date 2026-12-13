import {router, useLocalSearchParams} from 'expo-router';
import {useCallback, useState} from 'react';
import {View} from 'react-native';
import {fastWordmarkSvg, kliqWordmarkSvg, transactionIcons} from '@/assets';
import {AsyncState} from '@/components/AsyncState';
import {Button} from '@/components/Button';
import {Dialog} from '@/components/Dialog';
import {Icon} from '@/components/Icon';
import {Pressable} from '@/components/Pressable';
import {Screen} from '@/components/Screen';
import {ScrollView} from '@/components/ScrollView';
import {Text} from '@/components/Text';
import {Vector} from '@/components/Vector';
import {useResource} from '@/hooks/useResource';
import {useTranslation} from '@/hooks/useTranslation';
import {transactionsService} from '@/services/transactions.service';
import {transactionDetails} from '@/utils/transactionPresentation';
import {styles} from './style';

export default function TransactionDetailScreen() {
    const t = useTranslation();

    const {id, transactionId} = useLocalSearchParams<{ id: string; transactionId: string }>();
    const {data, loading, error, refreshFailure, retry} = useResource(
        useCallback(() => transactionsService.detail(id, transactionId), [id, transactionId]),
    );
    const [receipt, setReceipt] = useState(false);
    const detail = data ? transactionDetails(data) : undefined;
    return (
        <Screen
            refreshFailure={refreshFailure}
            title={t('transactions.detailTitle')}
            headerRight={
                <Pressable
                    accessibilityLabel={t('common.home')}
                    hitSlop={8}
                    onPress={() => router.replace('/')}
                    style={styles.homeButton}
                >
                    <Icon name="home" size={24}/>
                </Pressable>
            }
            footer={
                detail && (
                    <>
                        <Button
                            label={t('transactions.receipt')}
                            onPress={() => setReceipt(true)}
                            textStyle={styles.actionText}
                        />
                        {detail.repeatable && (
                            <Button
                                label={t('transactions.repeat')}
                                variant="outline"
                                onPress={() => setReceipt(true)}
                                textStyle={styles.actionText}
                            />
                        )}
                        <View style={styles.brandFooter}>
                            <Vector source={kliqWordmarkSvg} width={62} height={21}/>
                            <Vector source={fastWordmarkSvg} width={48} height={35}/>
                        </View>
                    </>
                )
            }
        >
            {loading || error ? (
                <AsyncState error={error} retry={retry}/>
            ) : (
                detail && (
                    <ScrollView contentContainerStyle={styles.content}>
                        <View style={styles.transactionCard}>
                            <View style={styles.summary}>
                                <Vector source={transactionIcons[detail.icon]} width={48} height={48}/>
                                <View style={styles.summaryCopy}>
                                    <Text weight="bold" color="ink">
                                        {detail.title}
                                    </Text>
                                    <Text size="sm" color="muted">
                                        {detail.direction}
                                    </Text>
                                </View>
                            </View>
                            <View style={styles.details}>
                                {detail.rows.map(([label, value], index) => (
                                    <View
                                        key={label}
                                        style={[styles.row, index === detail.rows.length - 1 && styles.lastRow]}
                                    >
                                        <Text size="xxs" color="ink" style={styles.label}>
                                            {label}
                                        </Text>
                                        <Text size="xxs" color="muted" style={styles.colon}>
                                            :
                                        </Text>
                                        <Text size="xxs" weight="semibold" style={styles.value}>
                                            {value}
                                        </Text>
                                    </View>
                                ))}
                            </View>
                            <View style={styles.total}>
                                <Text size="sm" color="ink">
                                    {t('transactions.amount')}
                                </Text>
                                <Text size="xl" weight="bold">
                                    {detail.amount}
                                </Text>
                            </View>
                        </View>
                    </ScrollView>
                )
            )}
            <Dialog
                visible={receipt}
                title={t('transactions.receiptTitle')}
                message={detail?.receipt ?? ''}
                onClose={() => setReceipt(false)}
            />
        </Screen>
    );
}
