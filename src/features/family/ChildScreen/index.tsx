import {router, useLocalSearchParams} from 'expo-router';
import {useCallback, useState} from 'react';
import {View} from 'react-native';
import {AsyncState} from '@/components/AsyncState';
import {Button} from '@/components/Button';
import {Icon} from '@/components/Icon';
import {MemberAvatar} from '@/components/MemberAvatar';
import {Pressable} from '@/components/Pressable';
import {Screen} from '@/components/Screen';
import {ScrollView} from '@/components/ScrollView';
import {Text} from '@/components/Text';
import {useAction} from '@/hooks/useAction';
import {useResource} from '@/hooks/useResource';
import {useTranslation} from '@/hooks/useTranslation';
import {familyService} from '@/services/family.service';
import {theme} from '@/theme';
import {formatCurrency} from '@/utils/currency';
import {formatIban} from '@/utils/string';
import {ChildDialog, type ChildDialogState} from './ChildDialog';
import {styles} from './style';

export default function ChildScreen() {
    const t = useTranslation();

    const {id} = useLocalSearchParams<{ id: string }>();
    const [dialog, setDialog] = useState<ChildDialogState>();
    const setNotice = (message: string) => setDialog({message});
    const close = useAction(familyService.closeAccount, 'family.closeAccountError');
    const dismiss = () => setDialog(undefined);

    async function closeAccount() {
        const result = await close.run(id);
        if (result.status === 'success') setDialog('closed');
        else if (result.status === 'error') setNotice(result.error);
    }

    const {data, error, loading, refreshFailure, retry} = useResource(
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
    return (
        <Screen
            refreshFailure={refreshFailure}
            title={data?.fullName ?? t('family.title')}
            footer={
                data && (
                    <Button
                        label={t('family.closeAccount')}
                        variant="danger"
                        style={styles.closeButton}
                        textStyle={styles.closeButtonText}
                        onPress={() => setDialog('confirm')}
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
                                <MemberAvatar member={data} large/>
                                <View style={styles.accountCopy}>
                                    <Text size="lg" weight="bold">
                                        {formatIban(data.account.iban)}
                                    </Text>
                                    <Text color="muted">
                                        {t('family.balance')}{' '}
                                        <Text weight="bold" color="ink">
                                            {formatCurrency(data.account.balance)}
                                        </Text>
                                    </Text>
                                </View>
                            </View>
                        </View>

                        <View>
                            <Text size="sm" weight="bold" style={styles.label}>
                                {t('family.accountAndCardSettings')}
                            </Text>
                            <View style={styles.group}>
                                {rows.map(([label, action]) => (
                                    <Pressable key={label} style={styles.row} onPress={action}>
                                        <Text weight="semibold" style={styles.rowLabel}>
                                            {t(label)}
                                        </Text>
                                        <Icon name="chevron" size={16} color={theme.colors.ink}/>
                                    </Pressable>
                                ))}
                            </View>
                        </View>

                        <View>
                            <Text size="sm" weight="bold" style={styles.label}>
                                {t('family.financialSettings')}
                            </Text>
                            <View style={styles.group}>
                                <Pressable
                                    style={[styles.row, styles.financialRow]}
                                    onPress={() => setNotice(t('family.sendMoneyDemo'))}
                                >
                                    <Text weight="semibold">{t('family.sendMoneyNow')}</Text>
                                    <Icon name="chevron" size={16} color={theme.colors.ink}/>
                                </Pressable>
                            </View>
                        </View>
                    </ScrollView>
                )
            )}
            {dialog && (
                <ChildDialog
                    state={dialog}
                    name={data?.fullName ?? ''}
                    busy={close.loading}
                    onConfirm={closeAccount}
                    onDismiss={dismiss}
                    onHome={() => router.replace('/(tabs)')}
                    onFamily={() => router.dismissTo('/family')}
                />
            )}
        </Screen>
    );
}
