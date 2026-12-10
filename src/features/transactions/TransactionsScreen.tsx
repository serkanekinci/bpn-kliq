import {useCallback, useMemo, useState} from 'react';
import {router, useLocalSearchParams} from 'expo-router';
import {SvgXml} from 'react-native-svg';
import {Screen} from '../../components/Screen';
import {DateSelectField} from '../../components/DateSelectField';
import {AsyncState} from '../../components/AsyncState';
import {Icon} from '../../components/Icon';
import {Button} from '../../components/Button';
import {Modal, Pressable, ScrollView, Text, View} from '../../components/ui';
import {illustrations} from '../../assets/illustrations';
import {transactionIcons} from '../../components/icons';
import {familyService, type Transaction} from '../../services/familyService';
import {useResource} from '../../hooks/useResource';
import {theme} from '../../theme';
import {styles} from './TransactionsScreen.styles';
import {t} from '../../locales';

const filters = [
    {key: 'ALL', labelKey: 'transactions.filterAll'},
    {key: 'BANK_LOAD', labelKey: 'transactions.filterBankLoad'},
    {key: 'CARD_LOAD', labelKey: 'transactions.filterCardLoad'},
    {key: 'CREDIT_LOAD', labelKey: 'transactions.filterCreditLoad'},
    {key: 'BANK_WITHDRAW', labelKey: 'transactions.filterBankWithdraw'},
] as const;
type FilterKey = (typeof filters)[number]['key'];
type AppliedFilters = { filter: FilterKey; filterSelected: boolean; start: string; end: string };
const transactionKind = (item: Transaction): 'BANK_LOAD' | 'INCOMING' | 'OUTGOING' | 'CARD' => {
    const details = `${item.title} ${item.category}`.toLocaleLowerCase('tr-TR');
    if (details.includes('garanti') || details.includes('bankadan') || details.includes('banka'))
        return 'BANK_LOAD';
    if (item.type === 'INCOME') return 'INCOMING';
    if (['POS_CONTACTLESS', 'POS_CHIP', 'E_COMMERCE', 'MOBILE_APP'].includes(item.channel))
        return 'CARD';
    return 'OUTGOING';
};
const iconForTransaction = (item: Transaction): keyof typeof transactionIcons => {
    const kind = transactionKind(item);
    return kind === 'BANK_LOAD'
        ? 'garanti'
        : kind === 'INCOMING'
            ? 'incoming'
            : kind === 'CARD'
                ? 'card'
                : 'outgoing';
};
const labelForTransaction = (item: Transaction) => {
    const kind = transactionKind(item);
    return kind === 'BANK_LOAD'
        ? t('transactions.bankLoad')
        : kind === 'INCOMING'
            ? t('transactions.incoming')
            : kind === 'CARD'
                ? t('transactions.cardSpend')
                : t('transactions.outgoing');
};
const filterMatches = (item: Transaction, filter: FilterKey) => {
    const kind = transactionKind(item);
    if (filter === 'ALL') return true;
    if (filter === 'BANK_LOAD') return kind === 'BANK_LOAD';
    if (filter === 'CARD_LOAD') return kind === 'CARD';
    if (filter === 'CREDIT_LOAD') return kind === 'INCOMING';
    return item.channel === 'ATM_QR';
};
const transactionDate = (value: string) => {
    const date = new Date(value);
    return `${String(date.getDate()).padStart(2, '0')}.${String(date.getMonth() + 1).padStart(2, '0')}.${date.getFullYear()} - ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
};
export default function TransactionsScreen() {
    const {id} = useLocalSearchParams<{ id: string }>();
    const {data, loading, error, retry} = useResource(
        useCallback(() => familyService.transactions(id), [id]),
    );
    const [filter, setFilter] = useState<FilterKey>('ALL');
    const [draftFilter, setDraftFilter] = useState<FilterKey>('ALL');
    const [filterSelected, setFilterSelected] = useState(false);
    const [start, setStart] = useState('');
    const [end, setEnd] = useState('');
    const [applied, setApplied] = useState<AppliedFilters>({
        filter: 'ALL',
        filterSelected: false,
        start: '',
        end: '',
    });
    const [sheet, setSheet] = useState(false);
    const [dateError, setDateError] = useState('');
    const changed =
        filter !== applied.filter ||
        filterSelected !== applied.filterSelected ||
        start !== applied.start ||
        end !== applied.end;
    const visible = useMemo(
        () =>
            data?.filter(
                (item) =>
                    filterMatches(item, applied.filter) &&
                    (!applied.start || item.date.slice(0, 10) >= applied.start) &&
                    (!applied.end || item.date.slice(0, 10) <= applied.end),
            ) ?? [],
        [data, applied],
    );
    const openFilter = () => {
        setDraftFilter(filter);
        setSheet(true);
    };
    const chooseFilter = () => {
        setFilter(draftFilter);
        setFilterSelected(true);
        setSheet(false);
    };
    const apply = () => {
        if (start && end && start > end) {
            setDateError(t('transactions.dateOrderError'));
            return;
        }
        setDateError('');
        setApplied({filter, filterSelected, start, end});
    };
    return (
        <Screen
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
                <ScrollView contentContainerStyle={styles.content}>
                    <View style={styles.filters}>
                        <Pressable
                            accessibilityLabel={t('transactions.selectType')}
                            style={[styles.select, filterSelected && styles.selectFilled]}
                            onPress={openFilter}
                        >
                            {filterSelected && (
                                <Text pointerEvents="none" style={styles.selectLabel}>
                                    {t('transactions.transactionType')}
                                </Text>
                            )}
                            <Text
                                size={filterSelected ? 16 : 15}
                                color={filterSelected ? theme.colors.ink : theme.colors.subtle}
                            >
                                {filterSelected
                                    ? t(
                                        filters.find((item) => item.key === filter)?.labelKey ??
                                        'transactions.filterAll',
                                    )
                                    : t('transactions.transactionType')}
                            </Text>
                            <Icon
                                name="chevronDown"
                                size={18}
                                color={filterSelected ? theme.colors.ink : theme.colors.subtle}
                            />
                        </Pressable>
                        <View style={styles.dates}>
                            <DateSelectField
                                label={t('transactions.startDate')}
                                value={start}
                                onChange={setStart}
                                maximumDate={end ? new Date(`${end}T00:00:00`) : new Date()}
                            />
                            <DateSelectField
                                label={t('transactions.endDate')}
                                value={end}
                                onChange={setEnd}
                                minimumDate={start ? new Date(`${start}T00:00:00`) : undefined}
                                maximumDate={new Date()}
                            />
                        </View>
                        {!!dateError && <Text style={styles.error}>{dateError}</Text>}
                    </View>
                    {visible.length ? (
                        visible.map((item) => (
                            <Pressable
                                key={item.id}
                                style={styles.row}
                                onPress={() =>
                                    router.push({
                                        pathname: '/family/[id]/transaction/[transactionId]',
                                        params: {id, transactionId: item.id},
                                    })
                                }
                            >
                                <View style={styles.icon}>
                                    <SvgXml xml={transactionIcons[iconForTransaction(item)]} width={48} height={48}/>
                                </View>
                                <View style={styles.copy}>
                                    <Text size={13} color={theme.colors.muted}>
                                        {labelForTransaction(item)}
                                    </Text>
                                    <Text size={15} weight="medium" numberOfLines={1}>
                                        {item.title}
                                    </Text>
                                </View>
                                <View style={styles.amount}>
                                    <Text size={10} color={theme.colors.muted}>
                                        {transactionDate(item.date)}
                                    </Text>
                                    <Text
                                        size={14}
                                        weight="medium"
                                        color={item.amount < 0 ? theme.colors.danger : theme.colors.ink}
                                    >
                                        {item.formattedAmount}
                                    </Text>
                                </View>
                            </Pressable>
                        ))
                    ) : (
                        <View style={styles.empty}>
                            <SvgXml xml={illustrations.empty} width={187} height={128}/>
                            <Text weight="bold" size={16}>
                                {t('transactions.notFound')}
                            </Text>
                            <Text size={12} style={styles.center} color={theme.colors.muted}>
                                {t('transactions.dateRangeEmpty')}
                            </Text>
                        </View>
                    )}
                </ScrollView>
            )}
            <Modal visible={sheet} onRequestClose={() => setSheet(false)} animationType="slide">
                <View style={styles.pickerRoot}>
                    <Pressable
                        accessibilityLabel={t('transactions.closeTypePicker')}
                        style={styles.pickerBackdrop}
                        onPress={() => setSheet(false)}
                    />
                    <View style={styles.pickerPanel}>
                        <Pressable accessibilityRole="button" style={styles.pickerDone} onPress={chooseFilter}>
                            <Text size={16} weight="bold">
                                {t('common.done')}
                            </Text>
                        </Pressable>
                        <View style={styles.wheelWrap}>
                            <ScrollView
                                key={draftFilter}
                                contentOffset={{
                                    x: 0,
                                    y:
                                        Math.max(
                                            0,
                                            filters.findIndex((item) => item.key === draftFilter),
                                        ) * 42,
                                }}
                                contentContainerStyle={styles.wheelContent}
                                snapToInterval={42}
                                decelerationRate="fast"
                                showsVerticalScrollIndicator={false}
                                onMomentumScrollEnd={(event) => {
                                    const index = Math.min(
                                        filters.length - 1,
                                        Math.max(0, Math.round(event.nativeEvent.contentOffset.y / 42)),
                                    );
                                    setDraftFilter(filters[index]?.key ?? 'ALL');
                                }}
                            >
                                {filters.map((item, index) => (
                                    <Pressable
                                        key={item.key}
                                        style={styles.wheelItem}
                                        onPress={() => {
                                            setDraftFilter(item.key);
                                        }}
                                    >
                                        <Text
                                            size={
                                                index === filters.findIndex((option) => option.key === draftFilter)
                                                    ? 20
                                                    : 14
                                            }
                                            weight={
                                                index === filters.findIndex((option) => option.key === draftFilter)
                                                    ? 'bold'
                                                    : 'regular'
                                            }
                                            color={
                                                index === filters.findIndex((option) => option.key === draftFilter)
                                                    ? theme.colors.ink
                                                    : theme.colors.wheelInactive
                                            }
                                        >
                                            {t(item.labelKey)}
                                        </Text>
                                    </Pressable>
                                ))}
                            </ScrollView>
                            <View pointerEvents="none" style={styles.wheelSelection}/>
                        </View>
                    </View>
                </View>
            </Modal>
        </Screen>
    );
}
