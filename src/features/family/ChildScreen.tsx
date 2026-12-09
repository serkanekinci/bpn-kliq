import {useCallback, useState} from 'react';
import {SvgUri} from 'react-native-svg';
import {router, useLocalSearchParams} from 'expo-router';
import {Screen} from '../../components/Screen';
import {Button} from '../../components/Button';
import {View, Text, ScrollView, Pressable} from '../../components/ui';
import {AsyncState} from '../../components/AsyncState';
import {Icon} from '../../components/Icon';
import {KliqAppMark} from '../../components/KliqAppMark';
import {Dialog} from '../../components/Dialog';
import {useResource} from '../../hooks/useResource';
import {familyService} from '../../services/familyService';
import {styles} from './ChildScreen.styles';
import {theme} from '../../theme';

export default function ChildScreen() {
    const {id} = useLocalSearchParams<{ id: string }>();
    const [avatarFailed, setAvatarFailed] = useState(false);
    const [notice, setNotice] = useState('');
    const {data, error, loading, retry} = useResource(useCallback(() => familyService.child(id), [id]));
    const rows = [
        ['Hesap Hareketleri', () => router.push({pathname: '/family/[id]/transactions', params: {id}})],
        ['Limit ve Yetki İşlemleri', () => router.push({pathname: '/family/[id]/permissions', params: {id}})],
        ['Fiziki Kart Kayıp / Çalıntı / İptal', () => setNotice('Fiziki kart işlemin için Kliq müşteri hizmetleriyle iletişime geçebilirsin.')],
        ['Sanal Kart İptal', () => setNotice('Sanal kart iptal talebin alınabilir. Bu demo akışında işlem tamamlanmıyor.')],
    ] as const;
    const initials = data ? `${data.fullName.trim().split(/\s+/)[0]?.[0] ?? ''}${data.fullName.trim().split(/\s+/).slice(-1)[0]?.[0] ?? ''}` : '';
    const iban = data?.account.iban.replace(/(.{4})/g, '$1 ').trim();

    return <Screen title={data?.fullName ?? 'Kliq Ailem'} footer={data &&
        <Button label="Hesabı Kapat" variant="danger" style={styles.closeButton} textStyle={styles.closeButtonText}
                onPress={() => setNotice('Hesap kapatma talebin için Kliq müşteri hizmetleriyle iletişime geçebilirsin.')}/>}>
        {loading || error ? <AsyncState error={error} retry={retry}/> : data &&
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.accountCard}>
                    <View style={styles.mintPanel}>
                        <View style={styles.avatarWrap}>
                            <View style={styles.avatar}>
                                {data.avatarUrl && !avatarFailed ? <SvgUri uri={data.avatarUrl} width={46} height={46}
                                                                           onError={() => setAvatarFailed(true)}/> :
                                    <Text size={14} weight="bold">{initials}</Text>}
                            </View>
                            <View style={styles.avatarBadge}><KliqAppMark size={17}/></View>
                        </View>
                        <View style={styles.accountCopy}>
                            <Text size={16} weight="bold" numberOfLines={1}>{iban}</Text>
                            <Text size={14} color={theme.colors.muted}>Bakiye: <Text size={14} weight="bold"
                                                                                     color={theme.colors.ink}>{data.account.formattedBalance}</Text></Text>
                        </View>
                    </View>
                </View>

                <View>
                    <Text size={12} weight="bold" style={styles.label}>Hesap ve Kart Ayarları</Text>
                    <View style={styles.group}>{rows.map(([label, action]) => <Pressable key={label} style={styles.row}
                                                                                         onPress={action}>
                        <Text size={14} weight="semibold" style={styles.rowLabel}>{label}</Text>
                        <Icon name="chevron" size={16} color={theme.colors.ink}/>
                    </Pressable>)}</View>
                </View>

                <View>
                    <Text size={12} weight="bold" style={styles.label}>Finansal Ayarlar</Text>
                    <View style={styles.group}><Pressable style={[styles.row, styles.financialRow]}
                                                          onPress={() => setNotice('Hemen Para Gönder akışı bu demo kapsamında bilgilendirme ekranıyla gösteriliyor.')}>
                        <Text size={14} weight="semibold">Hemen Para Gönder</Text><Icon name="chevron" size={16}
                                                                                        color={theme.colors.ink}/>
                    </Pressable></View>
                </View>
            </ScrollView>}
        <Dialog visible={!!notice} title="Bilgilendirme" message={notice} onClose={() => setNotice('')}/>
    </Screen>;
}
