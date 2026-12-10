import {useState} from 'react';
import {SvgUri} from 'react-native-svg';
import {router} from 'expo-router';
import {Screen} from '../../components/Screen';
import {Button} from '../../components/Button';
import {Icon} from '../../components/Icon';
import {KliqAppMark} from '../../components/KliqAppMark';
import {Snackbar} from '../../components/Snackbar';
import {AsyncState} from '../../components/AsyncState';
import {Dialog} from '../../components/Dialog';
import {Pressable, ScrollView, Text, View} from '../../components/ui';
import {EmptyFamily} from './components/EmptyFamily';
import {useResource} from '../../hooks/useResource';
import {type FamilyMember, familyService, parent} from '../../services/familyService';
import {styles} from './FamilyScreen.styles';
import {theme} from '../../theme';
import {t} from '../../locales';

function MemberAvatar({member}: { member: FamilyMember }) {
    const [failed, setFailed] = useState(false);
    const words = member.fullName.trim().split(/\s+/);
    const initials = `${words[0]?.[0] ?? ''}${words[words.length - 1]?.[0] ?? ''}`;
    const showImage = !!member.avatarUrl && !failed;
    return (
        <View style={styles.avatarWrap}>
            <View
                style={[styles.avatar, !showImage && member.status !== 'ACTIVE' && styles.pendingAvatar]}
            >
                {showImage ? (
                    <SvgUri uri={member.avatarUrl} width={34} height={34} onError={() => setFailed(true)}/>
                ) : (
                    <Text
                        weight="bold"
                        size={12}
                        color={member.status !== 'ACTIVE' ? theme.colors.white : theme.colors.ink}
                    >
                        {initials}
                    </Text>
                )}
            </View>
            <View style={styles.avatarBadge}>
                <KliqAppMark size={15}/>
            </View>
        </View>
    );
}

export default function FamilyScreen() {
    const [emptyScenario, setEmptyScenario] = useState(familyService.isEmptyScenario);
    const [pendingNotice, setPendingNotice] = useState(false);
    const [pendingMemberId, setPendingMemberId] = useState<string>();
    const [reminderSent, setReminderSent] = useState(false);
    const [sendingReminder, setSendingReminder] = useState(false);
    const [reminderError, setReminderError] = useState('');
    const {data, error, loading, retry} = useResource(familyService.listChildren);
    return (
        <Screen
            title={t('family.title')}
            footer={
                <>
                    <Pressable
                        style={styles.scenarioToggle}
                        disabled={loading}
                        accessibilityLabel={
                            emptyScenario ? t('family.showMockChildren') : t('family.showEmpty')
                        }
                        onPress={() => {
                            const next = !emptyScenario;
                            familyService.setEmptyScenario(next);
                            setEmptyScenario(next);
                            retry();
                        }}
                    >
                        <Text size={12} weight="semibold" color={theme.colors.violet}>
                            {emptyScenario ? t('family.showMockChildren') : t('family.showEmpty')}
                        </Text>
                    </Pressable>
                    <Button
                        label={t('family.add')}
                        disabled={loading || (data?.length ?? 0) >= parent.maxAllowedChildren}
                        onPress={() => router.push('/family/onboarding')}
                    />
                </>
            }
        >
            {loading || error ? (
                <AsyncState error={error} retry={retry}/>
            ) : (
                <ScrollView contentContainerStyle={styles.content}>
                    {!!data?.length && (
                        <Text size={11} weight="bold">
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
                                    accessibilityRole="button"
                                    accessibilityLabel={`${child.fullName}${pending ? `, ${t('family.pending')}` : ''}`}
                                    onPress={() =>
                                        pending
                                            ? (setPendingMemberId(child.id), setPendingNotice(true))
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
                                        <Text color={theme.colors.muted} size={10}>
                                            {child.account.formattedBalance}
                                        </Text>
                                    </View>
                                    {pending && (
                                        <View style={styles.pending}>
                                            <Text size={8} weight="bold">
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
                visible={pendingNotice}
                status="info"
                title={t('common.information')}
                message={t('family.pendingInfo')}
                primaryLabel={t('common.done')}
                onPrimary={() => setPendingNotice(false)}
                onClose={() => setPendingNotice(false)}
                secondaryLabel={t('family.reminder')}
                secondaryLoading={sendingReminder}
                onSecondary={() => {
                    if (!pendingMemberId || sendingReminder) return;
                    setSendingReminder(true);
                    void familyService
                        .sendReminder(pendingMemberId)
                        .then(() => {
                            setPendingNotice(false);
                            setReminderError('');
                            setReminderSent(true);
                        })
                        .catch((reason) =>
                            setReminderError(
                                reason instanceof Error ? reason.message : t('family.reminderError'),
                            ),
                        )
                        .finally(() => setSendingReminder(false));
                }}
            />
            <Dialog
                visible={!!reminderError}
                title={t('common.information')}
                message={reminderError}
                onClose={() => setReminderError('')}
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
