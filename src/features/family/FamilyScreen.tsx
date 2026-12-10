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

function MemberAvatar({member}: { member: FamilyMember }) {
    const [failed, setFailed] = useState(false);
    const words = member.fullName.trim().split(/\s+/);
    const initials = `${words[0]?.[0] ?? ''}${words[words.length - 1]?.[0] ?? ''}`;
    const showImage = !!member.avatarUrl && !failed;
    return <View style={styles.avatarWrap}>
        <View style={[styles.avatar, !showImage && member.status !== 'ACTIVE' && styles.pendingAvatar]}>
            {showImage ? <SvgUri uri={member.avatarUrl} width={34} height={34} onError={() => setFailed(true)}/> :
                <Text weight="bold" size={12}
                      color={member.status !== 'ACTIVE' ? '#FFFFFF' : theme.colors.ink}>{initials}</Text>}
        </View>
        <View style={styles.avatarBadge}><KliqAppMark size={15}/></View>
    </View>;
}

export default function FamilyScreen() {
    const [emptyScenario, setEmptyScenario] = useState(familyService.isEmptyScenario);
    const [pendingNotice, setPendingNotice] = useState(false);
    const [pendingMemberId, setPendingMemberId] = useState<string>();
    const [reminderSent, setReminderSent] = useState(false);
    const [sendingReminder, setSendingReminder] = useState(false);
    const [reminderError, setReminderError] = useState('');
    const {data, error, loading, retry} = useResource(familyService.listChildren);
    return <Screen title="Kliq Ailem" footer={<>
        <Pressable style={styles.scenarioToggle} disabled={loading}
                   accessibilityLabel={emptyScenario ? 'Mock çocukları göster' : 'Çocuksuz görünümü göster'}
                   onPress={() => {
                       const next = !emptyScenario;
                       familyService.setEmptyScenario(next);
                       setEmptyScenario(next);
                       retry();
                   }}>
            <Text size={12} weight="semibold"
                  color={theme.colors.violet}>{emptyScenario ? 'Mock çocukları göster' : 'Çocuksuz görünümü göster'}</Text>
        </Pressable>
        <Button label="Kliq Aileme Ekle" disabled={loading || (data?.length ?? 0) >= parent.maxAllowedChildren}
                onPress={() => router.push('/family/add')}/>
    </>}>
        {loading || error ? <AsyncState error={error} retry={retry}/> :
            <ScrollView contentContainerStyle={styles.content}>
                {!!data?.length && <Text size={11} weight="bold">Kliq Ailem</Text>}
                {data?.length ? data.map(child => {
                    const pending = child.status !== 'ACTIVE';
                    return <Pressable key={child.id} style={styles.row} accessibilityRole="button"
                                      accessibilityLabel={`${child.fullName}${pending ? ', Onay Bekliyor' : ''}`}
                                      onPress={() => pending ? (setPendingMemberId(child.id), setPendingNotice(true)) : router.push({
                                          pathname: '/family/[id]',
                                          params: {id: child.id}
                                      })}>
                        <MemberAvatar member={child}/>
                        <View style={styles.copy}><Text size={13} weight="bold"
                                                        numberOfLines={1}>{child.fullName}</Text><Text
                            color={theme.colors.muted} size={10}>{child.account.formattedBalance}</Text></View>
                        {pending &&
                            <View style={styles.pending}><Text size={8} weight="bold">Onay Bekliyor</Text></View>}
                        <Icon name="chevron" size={18}/>
                    </Pressable>;
                }) : <EmptyFamily/>}
            </ScrollView>}
        <Dialog visible={pendingNotice} status="info" title="Bilgilendirme"
                message="Üyelik süreci aktifleştirildiğinde detayları görebilirsin." primaryLabel="Tamam"
                onPrimary={() => setPendingNotice(false)} onClose={() => setPendingNotice(false)}
                secondaryLabel="Hatırlatma Gönder" secondaryLoading={sendingReminder} onSecondary={() => {
            if (!pendingMemberId || sendingReminder) return;
            setSendingReminder(true);
            void familyService.sendReminder(pendingMemberId).then(() => {
                setPendingNotice(false);
                setReminderError('');
                setReminderSent(true);
            }).catch(reason => setReminderError(reason instanceof Error ? reason.message : 'Hatırlatma gönderilemedi.')).finally(() => setSendingReminder(false));
        }}/>
        <Dialog visible={!!reminderError} title="Bilgilendirme" message={reminderError}
                onClose={() => setReminderError('')}/>
        <Snackbar
            visible={reminderSent}
            title="Hatırlatma gönderildi"
            description="Aile üyesine hatırlatma iletildi."
            onClose={() => setReminderSent(false)}
        />
    </Screen>;
}
