import {View} from 'react-native';
import {MoneyInput} from '@/components/MoneyInput';
import {Text} from '@/components/Text';
import {definitions} from '@/constants/permissions';
import {useTranslation} from '@/hooks/useTranslation';
import type {Change} from '@/reducers/permissions';
import {tryMoney} from '@/types/money';
import type {CardInfo, PermissionArea, PermissionDraft, PermissionSettings,} from '@/types/permissions';
import {formatCurrency} from '@/utils/currency';
import {CardSummary} from './CardSummary';
import {PermissionRow} from './PermissionRow';
import {styles} from './style';

const operations = [
    ['sendMoney', 'permissions.sendMoney', 'permissions.sendLimit'],
    ['receiveMoney', 'permissions.receiveMoney', 'permissions.receiveLimit'],
    ['payments', 'permissions.payments', 'permissions.paymentLimit'],
] as const;
type Props = {
    area: PermissionArea;
    draft: PermissionDraft;
    saved: PermissionSettings;
    card: CardInfo;
    disabled: boolean;
    dispatch: (change: Change) => void;
};

export function PermissionLimits({area, draft, saved, card, disabled, dispatch}: Props) {
    const t = useTranslation();

    if (area === 'wallet')
        return (
            <View style={styles.section}>
                <Text size={13} weight="bold">
                    {t('permissions.walletLimitsTitle')}
                </Text>
                <View style={styles.settingCard}>
                    {operations.map(([key, labelKey, limitKey], index) => {
                        const operation = draft.wallet[key];
                        const label = t(labelKey);
                        return (
                            <View key={key} style={styles.walletSetting}>
                                <PermissionRow
                                    title={label}
                                    value={operation.enabled}
                                    disabled={disabled}
                                    isLast={index === operations.length - 1}
                                    onChange={(enabled) => dispatch({type: 'wallet', key, enabled})}
                                />
                                {operation.enabled && (
                                    <MoneyInput
                                        invalidMessage={t('permissions.invalidLimit')}
                                        accessibilityLabel={t('permissions.limitSuffix', {label})}
                                        label={t(limitKey)}
                                        value={operation.limit}
                                        editable={!disabled}
                                        onChangeValue={(limit) => dispatch({type: 'walletLimit', key, limit})}
                                    />
                                )}
                            </View>
                        );
                    })}
                </View>
            </View>
        );
    const virtual = area === 'virtualCard';
    const info = virtual
        ? {
            name: t('permissions.virtualCard'),
            maskedNumber: '••••  ••••  ••••  ••••',
            balance: formatCurrency(tryMoney(0)),
        }
        : {
            name: t('permissions.youthCard', {name: card.holder.split(' ')[0]}),
            maskedNumber: card.maskedNumber ?? t('service.cardNotAssigned'),
            balance: formatCurrency(card.balance),
        };
    return (
        <>
            <CardSummary {...info} active={saved.enabled[definitions[area][0].id]} virtual={virtual}/>
            <View style={styles.section}>
                <Text size="xs" weight="semibold">
                    {t(virtual ? 'permissions.virtualSpendingLimit' : 'permissions.physicalSpendingLimit')}
                </Text>
                <MoneyInput
                    invalidMessage={t('permissions.invalidLimit')}
                    key={area}
                    accessibilityLabel={t('permissions.cardLimitSuffix', {
                        label: t(virtual ? 'permissions.virtualTab' : 'permissions.card'),
                    })}
                    label={t('permissions.shoppingLimit')}
                    value={draft.limits[area]}
                    editable={!disabled}
                    onChangeValue={(limit) => dispatch({type: 'cardLimit', area, limit})}
                />
            </View>
        </>
    );
}
