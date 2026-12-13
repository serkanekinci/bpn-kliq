import {router} from 'expo-router';
import {useState} from 'react';
import {View} from 'react-native';
import {AsyncState} from '@/components/AsyncState';
import {Button} from '@/components/Button';
import {Dialog} from '@/components/Dialog';
import {Icon} from '@/components/Icon';
import {MemberAvatar} from '@/components/MemberAvatar';
import {Pressable} from '@/components/Pressable';
import {Screen} from '@/components/Screen';
import {ScrollView} from '@/components/ScrollView';
import {Snackbar} from '@/components/Snackbar';
import {Text} from '@/components/Text';
import {useAction} from '@/hooks/useAction';
import {useResource} from '@/hooks/useResource';
import {useTranslation} from '@/hooks/useTranslation';
import {familyService, maxChildren} from '@/services/family.service';
import {formatCurrency} from '@/utils/currency';
import {EmptyFamily} from './EmptyFamily';
import {styles} from './style';

export default function FamilyScreen() {
    const t = useTranslation();

    const [pendingMemberId, setPendingMemberId] = useState<string>();
    const [reminderSent, setReminderSent] = useState(false);
    const reminder = useAction(familyService.sendReminder, 'family.reminderError');
    const dismiss = () => setPendingMemberId(undefined);

    async function sendReminder() {
        if (!pendingMemberId) return;
        const result = await reminder.run(pendingMemberId);
        if (result.status === 'busy') return;
        dismiss();
        if (result.status === 'success') {
            setReminderSent(true);
        }
    }

    const {data, error, loading, refreshFailure, retry} = useResource(familyService.listChildren);
    return (
        <Screen
            refreshFailure={refreshFailure}
            title={t('family.title')}
            footer={
                <Button
                    label={t('family.add')}
                    disabled={loading || (data?.length ?? 0) >= maxChildren}
                    onPress={() => router.push('/family/onboarding')}
                />
            }
        >
            {loading || error ? (
                <AsyncState error={error} retry={retry}/>
            ) : (
                <ScrollView contentContainerStyle={styles.content}>
                    {!!data?.length && (
                        <Text size="xs" weight="bold">
                            {t('family.title')}
                        </Text>
                    )}
                    {data?.length ? (
                        data.map((child) => {
                            const pending = child.status !== 'ACTIVE';
                            return (
                                <Pressable
                                    key={child.id}
                                    style={styles.row}
                                    accessibilityLabel={`${child.fullName}${pending ? `, ${t('family.pending')}` : ''}`}
                                    onPress={() =>
                                        pending
                                            ? setPendingMemberId(child.id)
                                            : router.push({
                                                pathname: '/family/[id]',
                                                params: {id: child.id},
                                            })
                                    }
                                >
                                    <MemberAvatar member={child}/>
                                    <View style={styles.copy}>
                                        <Text size={13} weight="bold" numberOfLines={1}>
                                            {child.fullName}
                                        </Text>
                                        <Text size="xxs" color="muted">
                                            {formatCurrency(child.account.balance)}
                                        </Text>
                                    </View>
                                    {pending && (
                                        <View style={styles.pending}>
                                            <Text size="xxs" weight="bold">
                                                {t('family.pending')}
                                            </Text>
                                        </View>
                                    )}
                                    <Icon name="chevron" size={18}/>
                                </Pressable>
                            );
                        })
                    ) : (
                        <EmptyFamily/>
                    )}
                </ScrollView>
            )}
            <Dialog
                visible={!!pendingMemberId && !reminder.error}
                status="info"
                title={t('common.information')}
                message={t('family.pendingInfo')}
                onClose={dismiss}
                secondaryAction={{
                    label: t('family.reminder'),
                    loading: reminder.loading,
                    onPress: sendReminder,
                }}
            />
            <Dialog
                visible={!!reminder.error}
                title={t('common.information')}
                message={reminder.error}
                onClose={reminder.clearError}
            />
            <Snackbar
                visible={reminderSent}
                title={t('family.reminderSent')}
                description={t('family.reminderDescription')}
                onClose={() => setReminderSent(false)}
            />
        </Screen>
    );
}
