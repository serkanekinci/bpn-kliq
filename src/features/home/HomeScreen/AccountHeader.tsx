import * as Clipboard from 'expo-clipboard';
import {View} from 'react-native';
import {Icon, type IconName} from '@/components/Icon';
import {Pressable} from '@/components/Pressable';
import {Text} from '@/components/Text';
import {useTranslation} from '@/hooks/useTranslation';
import type {LocaleKey} from '@/locales';
import {theme} from '@/theme';
import type {AccountSummary} from '@/types/account';
import {formatCurrency} from '@/utils/currency';
import {styles} from './style';

const actions: { labelKey: LocaleKey; icon: IconName }[] = [
    {labelKey: 'home.actions.load', icon: 'plus'},
    {labelKey: 'home.actions.send', icon: 'up'},
    {labelKey: 'home.actions.request', icon: 'down'},
    {
        labelKey: 'home.actions.pay',
        icon: 'minus',
    },
];
type Props = { account: AccountSummary; onNotice: (message: LocaleKey) => void };

export function AccountHeader({account, onNotice}: Props) {
    const t = useTranslation();

    const copy = async (value: string) => {
        try {
            await Clipboard.setStringAsync(value);
            onNotice('home.copySuccess');
        } catch {
            onNotice('home.copyError');
        }
    };
    return (
        <View style={styles.header}>
            <View style={styles.account}>
                {[
                    {
                        value: account.kliqId,
                        label: t('home.copyKliqId'),
                        text: `${t('home.kliqId')} ${account.kliqId}`,
                    },
                    {value: account.iban, label: t('home.copyIban'), text: account.iban},
                ].map(({value, label, text}) => (
                    <Pressable
                        key={value}
                        style={styles.line}
                        onPress={() => void copy(value)}
                        accessibilityLabel={label}
                    >
                        <Text weight="bold" style={styles.accountText} color="white">
                            {text}
                        </Text>
                        <Icon name="copy" size={14} color={theme.colors.white}/>
                    </Pressable>
                ))}
            </View>
            <View style={styles.tools}>
                <Pressable
                    accessibilityLabel={t('home.notifications')}
                    hitSlop={8}
                    onPress={() => onNotice('home.noNotifications')}
                >
                    <Icon name="bell" color={theme.colors.white}/>
                </Pressable>
                <Pressable
                    style={styles.avatar}
                    accessibilityLabel={t('home.profile')}
                    hitSlop={8}
                    onPress={() => onNotice('home.activeAccount')}
                >
                    <Text size="sm" weight="bold" style={styles.text}>
                        {account.initials}
                    </Text>
                </Pressable>
            </View>
            <Text size="lg" weight="bold" color="white" style={[styles.text, styles.balanceLabel]}>
                {t('home.totalBalance')}
            </Text>
            <Text size={40} weight="bold" color="mint" style={styles.balance}>
                {formatCurrency(account.balance)}
            </Text>
            <View style={styles.actions}>
                {actions.map((action) => (
                    <View key={action.labelKey} style={styles.action}>
                        <Icon name={action.icon}/>
                        <Text size="sm" weight="bold" style={styles.text}>
                            {t(action.labelKey)}
                        </Text>
                    </View>
                ))}
            </View>
        </View>
    );
}
