import {useState} from 'react';
import {View} from 'react-native';
import {DateSelectField} from '@/components/DateSelectField';
import {Icon} from '@/components/Icon';
import {Pressable} from '@/components/Pressable';
import {Text} from '@/components/Text';
import {useTranslation} from '@/hooks/useTranslation';
import {theme} from '@/theme';
import {parseDay} from '@/utils/date';
import {filters, type Filters} from '@/utils/transactionFilters';
import {TransactionFilterSheet} from './TransactionFilterSheet';
import {styles} from './style';

type Props = { draft: Filters; update: (patch: Partial<Filters>) => void; dateError: boolean };

export function TransactionFilters({draft, update, dateError}: Props) {
    const t = useTranslation();

    const {start, end, filter} = draft;
    const filterSelected = filter !== undefined;
    const [open, setOpen] = useState(false);
    return (
        <>
            <View style={styles.filters}>
                <Pressable
                    accessibilityLabel={t('transactions.selectType')}
                    style={[styles.select, filterSelected && styles.selectFilled]}
                    onPress={() => setOpen(true)}
                >
                    {filterSelected && (
                        <Text pointerEvents="none" style={styles.selectLabel}>
                            {t('transactions.transactionType')}
                        </Text>
                    )}
                    <Text
                        style={styles.selectedValue}
                        size={filterSelected ? 'lg' : 15}
                        color={filterSelected ? 'ink' : 'subtle'}
                    >
                        {filterSelected
                            ? t(filters.find((item) => item.key === filter)?.labelKey ?? 'transactions.filterAll')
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
                        onChange={(start) => update({start})}
                        maximumDate={end ? parseDay(end) : new Date()}
                    />
                    <DateSelectField
                        label={t('transactions.endDate')}
                        value={end}
                        onChange={(end) => update({end})}
                        minimumDate={start ? parseDay(start) : undefined}
                        maximumDate={new Date()}
                    />
                </View>
                {!!dateError && (
                    <Text accessibilityRole="alert" style={styles.error}>
                        {t('transactions.dateOrderError')}
                    </Text>
                )}
            </View>
            {open && (
                <TransactionFilterSheet
                    value={filter}
                    onClose={() => setOpen(false)}
                    onChoose={(filter) => {
                        update({filter});
                        setOpen(false);
                    }}
                />
            )}
        </>
    );
}
