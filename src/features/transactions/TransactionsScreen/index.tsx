import {router, useLocalSearchParams} from 'expo-router';
import {useCallback} from 'react';
import {FlatList, View} from 'react-native';
import {illustrations} from '@/assets/illustrations/illustrations';
import {AsyncState} from '@/components/AsyncState';
import {Button} from '@/components/Button';
import {Screen} from '@/components/Screen';
import {Text} from '@/components/Text';
import {Vector} from '@/components/Vector';
import {useResource} from '@/hooks/useResource';
import {useTransactionFilters} from '@/hooks/useTransactionFilters';
import {useTranslation} from '@/hooks/useTranslation';
import {transactionsService} from '@/services/transactions.service';
import {TransactionFilters} from './TransactionFilters';
import {TransactionRow} from './TransactionRow';
import {styles} from './style';

export default function TransactionsScreen() {
    const t = useTranslation();

    const {id} = useLocalSearchParams<{ id: string }>();
    const openTransaction = (transactionId: string) =>
        router.push({
            pathname: '/family/[id]/transaction/[transactionId]',
            params: {id, transactionId},
        });
    const {data, loading, refreshing, error, refreshFailure, retry} = useResource(
        useCallback(() => transactionsService.list(id), [id]),
    );
    const {draft, visible, update, apply, dateError, changed} = useTransactionFilters(data);
    return (
        <Screen
            refreshFailure={refreshFailure}
            title={t('transactions.title')}
            footer={
                changed || visible.length === 0 ? (
                    <Button
                        label={t('transactions.listButton')}
                        disabled={!changed || !!dateError}
                        onPress={apply}
                    />
                ) : undefined
            }
        >
            {loading || error ? (
                <AsyncState error={error} retry={retry}/>
            ) : (
                <FlatList
                    refreshing={refreshing}
                    onRefresh={retry}
                    data={visible}
                    keyExtractor={(item) => item.id}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                    contentContainerStyle={styles.content}
                    ListHeaderComponent={
                        <TransactionFilters draft={draft} update={update} dateError={dateError}/>
                    }
                    renderItem={({item}) => <TransactionRow item={item} onPress={openTransaction}/>}
                    ListEmptyComponent={
                        <View style={styles.empty}>
                            <Vector source={illustrations.empty} width={187} height={128}/>
                            <Text size="lg" weight="bold">
                                {t('transactions.notFound')}
                            </Text>
                            <Text size="sm" style={styles.center} color="muted">
                                {t('transactions.dateRangeEmpty')}
                            </Text>
                        </View>
                    }
                />
            )}
        </Screen>
    );
}
