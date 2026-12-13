import {View} from 'react-native';
import {transactionIcons} from '@/assets';
import {Pressable} from '@/components/Pressable';
import {Text} from '@/components/Text';
import {Vector} from '@/components/Vector';
import {useTranslation} from '@/hooks/useTranslation';
import type {Transaction} from '@/types/transactions';
import {formatCurrency} from '@/utils/currency';
import {formatDateTime} from '@/utils/date';
import {presentation} from '@/utils/transactionPresentation';
import {styles} from './style';

type Props = { item: Transaction; onPress: (transactionId: string) => void };

export function TransactionRow({item, onPress}: Props) {
    const t = useTranslation();

    const {icon, label} = presentation[item.kind];
    return (
        <Pressable style={styles.row} onPress={() => onPress(item.id)}>
            <View style={styles.icon}>
                <Vector source={transactionIcons[icon]} width={48} height={48}/>
            </View>
            <View style={styles.copy}>
                <Text size={13} color="muted">
                    {t(label)}
                </Text>
                <Text size={15} numberOfLines={1}>
                    {item.title}
                </Text>
            </View>
            <View style={styles.amount}>
                <Text size="xxs" color="muted">
                    {formatDateTime(item.date)}
                </Text>
                <Text color={item.amount.amountInMinorUnits < 0 ? 'danger' : 'ink'}>
                    {formatCurrency(item.amount, 'signed')}
                </Text>
            </View>
        </Pressable>
    );
}
