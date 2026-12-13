import {View} from 'react-native';
import {Text} from '@/components/Text';
import {useTranslation} from '@/hooks/useTranslation';
import {styles} from './style';

export function CardSummary({
                                name,
                                maskedNumber,
                                balance,
                                active,
                                virtual = false,
                            }: {
    name: string;
    maskedNumber: string;
    balance: string;
    active: boolean;
    virtual?: boolean;
}) {
    const t = useTranslation();

    return (
        <View style={[styles.cardSummary, !active && styles.inactiveCard]}>
            <View style={styles.cardSummaryRow}>
                <View style={[styles.cardMark, virtual ? styles.virtualMark : styles.physicalMark]}>
                    <View style={styles.cardChip}/>
                    <View style={styles.cardBrandDots}>
                        <View style={styles.brandDotRed}/>
                        <View style={styles.brandDotYellow}/>
                    </View>
                </View>
                <View style={styles.cardCopy}>
                    <Text size="sm" weight="semibold">
                        {name}
                    </Text>
                    <Text size="xxs" color="muted">
                        {maskedNumber}
                    </Text>
                </View>
                <View style={styles.cardMeta}>
                    <Text size="sm" weight="bold">
                        {balance}
                    </Text>
                    <View style={[styles.statusBadge, !active && styles.inactiveBadge]}>
                        <Text size="xxs" weight="bold" color={active ? 'white' : 'ink'}>
                            {active ? t('permissions.active') : t('permissions.inactive')}
                        </Text>
                    </View>
                </View>
            </View>
        </View>
    );
}
