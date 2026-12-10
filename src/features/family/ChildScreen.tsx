import {useCallback, useState} from 'react';
import {SvgUri} from 'react-native-svg';
import {router, useLocalSearchParams} from 'expo-router';
import {Screen} from '../../components/Screen';
import {Button} from '../../components/Button';
import {Pressable, ScrollView, Text, View} from '../../components/ui';
import {AsyncState} from '../../components/AsyncState';
import {Icon} from '../../components/Icon';
import {KliqAppMark} from '../../components/KliqAppMark';
import {Dialog} from '../../components/Dialog';
import {useResource} from '../../hooks/useResource';
import {familyService} from '../../services/familyService';
import {styles} from './ChildScreen.styles';
import {theme} from '../../theme';
import {type LocaleKey, t} from '../../locales';

export default function ChildScreen() {
    const {id} = useLocalSearchParams<{ id: string }>();
    const [avatarFailed, setAvatarFailed] = useState(false);
    const [notice, setNotice] = useState('');
    const [confirmClose, setConfirmClose] = useState(false);
    const [accountClosed, setAccountClosed] = useState(false);
    const [closingAccount, setClosingAccount] = useState(false);
    const {data, error, loading, retry} = useResource(
        useCallback(() => familyService.child(id), [id]),
    );
    const rows = [
        [
            'family.accountTransactions',
            () => router.push({pathname: '/family/[id]/transactions', params: {id}}),
        ],
        [
            'family.limitsAndPermissions',
            () => router.push({pathname: '/family/[id]/permissions', params: {id}}),
        ],
        ['family.lostCard', () => setNotice(t('family.lostCardHelp'))],
        ['family.virtualCardCancel', () => setNotice(t('family.virtualCardDemo'))],
    ] as const;
    const initials = data
        ? `${data.fullName.trim().split(/\s+/)[0]?.[0] ?? ''}${data.fullName.trim().split(/\s+/).slice(-1)[0]?.[0] ?? ''}`
        : '';
    const iban = data?.account.iban.replace(/(.{4})/g, '$1 ').trim();

    return (
        <Screen
            title={data?.fullName ?? t('family.title')}
            footer={
                data && (
                    <Button
                        label={t('family.closeAccount')}
                        variant="danger"
                        style={styles.closeButton}
                        textStyle={styles.closeButtonText}
                        onPress={() => setConfirmClose(true)}
                    />
                )
            }
        >
            {loading || error ? (
                <AsyncState error={error} retry={retry}/>
            ) : (
                data && (
                    <ScrollView contentContainerStyle={styles.content}>
                        <View style={styles.accountCard}>
                            <View style={styles.mintPanel}>
                                <View style={styles.avatarWrap}>
                                    <View style={styles.avatar}>
                                        {data.avatarUrl && !avatarFailed ? (
                                            <SvgUri
                                                uri={data.avatarUrl}
                                                width={46}
                                                height={46}
                                                onError={() => setAvatarFailed(true)}
                                            />
                                        ) : (
                                            <Text size={14} weight="bold">
                                                {initials}
                                            </Text>
                                        )}
                                    </View>
                                    <View style={styles.avatarBadge}>
                                        <KliqAppMark size={17}/>
                                    </View>
                                </View>
                                <View style={styles.accountCopy}>
                                    <Text size={16} weight="bold" numberOfLines={1}>
                                        {iban}
                                    </Text>
                                    <Text size={14} color={theme.colors.muted}>
                                        {t('family.balance')}{' '}
                                        <Text size={14} weight="bold" color={theme.colors.ink}>
                                            {data.account.formattedBalance}
                                        </Text>
                                    </Text>
                                </View>
                            </View>
                        </View>

                        <View>
                            <Text size={12} weight="bold" style={styles.label}>
                                {t('family.accountAndCardSettings')}
                            </Text>
                            <View style={styles.group}>
                                {rows.map(([label, action]) => (
                                    <Pressable key={label} style={styles.row} onPress={action}>
                                        <Text size={14} weight="semibold" style={styles.rowLabel}>
                                            {t(label as LocaleKey)}
                                        </Text>
                                        <Icon name="chevron" size={16} color={theme.colors.ink}/>
                                    </Pressable>
                                ))}
                            </View>
                        </View>

                        <View>
                            <Text size={12} weight="bold" style={styles.label}>
                                {t('family.financialSettings')}
                            </Text>
                            <View style={styles.group}>
                                <Pressable
                                    style={[styles.row, styles.financialRow]}
                                    onPress={() => setNotice(t('family.sendMoneyDemo'))}
                                >
                                    <Text size={14} weight="semibold">
                                        {t('family.sendMoneyNow')}
                                    </Text>
                                    <Icon name="chevron" size={16} color={theme.colors.ink}/>
                                </Pressable>
                            </View>
                        </View>
                    </ScrollView>
                )
            )}
            <Dialog
                visible={confirmClose}
                title={t('family.closeAccountConfirmTitle')}
                message={t('family.closeAccountConfirmMessage', {
                    childName: data?.fullName ?? '',
                })}
                status="warning"
                primaryLabel={t('family.closeAccount')}
                primaryLoading={closingAccount}
                onPrimary={() => {
                    if (closingAccount || !id) return;
                    setClosingAccount(true);
                    void familyService
                        .closeAccount(id)
                        .then(() => {
                            setConfirmClose(false);
                            setAccountClosed(true);
                        })
                        .catch((reason) => {
                            setConfirmClose(false);
                            setNotice(
                                reason instanceof Error
                                    ? reason.message
                                    : t('family.closeAccountError'),
                            );
                        })
                        .finally(() => setClosingAccount(false));
                }}
                secondaryLabel={t('common.cancel')}
                onSecondary={() => setConfirmClose(false)}
                onClose={() => setConfirmClose(false)}
            />
            <Dialog
                visible={accountClosed}
                status="success"
                title={t('family.closeAccountSuccessTitle')}
                message={t('family.closeAccountSuccessMessage')}
                primaryLabel={t('family.goHome')}
                onPrimary={() => router.replace('/(tabs)')}
                secondaryLabel={t('family.goToFamily')}
                onSecondary={() => router.dismissTo('/family')}
                onClose={() => router.dismissTo('/family')}
            />
            <Dialog
                visible={!!notice}
                title={t('common.information')}
                message={notice}
                onClose={() => setNotice('')}
            />
        </Screen>
    );
}
