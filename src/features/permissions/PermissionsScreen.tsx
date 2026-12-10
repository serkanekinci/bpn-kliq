import {useCallback, useState} from 'react';
import {useLocalSearchParams} from 'expo-router';
import {Screen} from '../../components/Screen';
import {AsyncState} from '../../components/AsyncState';
import {Button} from '../../components/Button';
import {MoneyInput} from '../../components/MoneyInput';
import {Snackbar} from '../../components/Snackbar';
import {Pressable, ScrollView, Switch, Text, View} from '../../components/ui';
import {familyService} from '../../services/familyService';
import {useResource} from '../../hooks/useResource';
import {theme} from '../../theme';
import {styles} from './PermissionsScreen.styles';
import {usePermissions} from './usePermissions';
import type {PermissionState} from '../../types/permissions';

const tabs = [
    {key: 'wallet', label: 'Cüzdan'},
    {key: 'physicalCard', label: 'Fiziksel Kart'},
    {key: 'virtualCard', label: 'Sanal Kart'},
] as const;

type WalletKey = keyof PermissionState['wallet'];

function PermissionRow({label, value, onChange, disabled = false}: {
    label: string;
    value: boolean;
    onChange: (value: boolean) => void;
    disabled?: boolean;
}) {
    return (
        <View style={styles.permissionRow}>
            <Text style={styles.permissionLabel} size={13} weight="medium">{label}</Text>
            <Switch
                accessibilityLabel={label}
                value={value}
                disabled={disabled}
                onValueChange={onChange}
                style={styles.switch}
                trackColor={{false: '#D2D4DC', true: theme.colors.primary}}
                thumbColor={theme.colors.white}
                ios_backgroundColor="#D2D4DC"
            />
        </View>
    );
}

function CardSummary({
                         child,
                         virtual,
                         active,
                     }: {
    child?: Awaited<ReturnType<typeof familyService.child>>;
    virtual: boolean;
    active: boolean;
}) {
    const card = child?.account.card;
    const displayNumber = virtual ? '••••  ••••  ••••  ••••' : (card?.maskedCardNumber ?? '••••  ••••  ••••  ••••');

    return (
        <View style={[
            styles.cardSummary,
            virtual ? styles.virtualCard : styles.physicalCard,
            !active && styles.inactiveCard,
        ]}>
            <View style={styles.cardSummaryRow}>
                <View style={[styles.cardMark, virtual ? styles.virtualMark : styles.physicalMark]}>
                    <View style={styles.cardChip}/>
                    {virtual ? (
                        <View style={styles.virtualCardMarkLine}/>
                    ) : (
                        <View style={styles.cardBrandDots}>
                            <View style={styles.brandDotRed}/>
                            <View style={styles.brandDotYellow}/>
                        </View>
                    )}
                </View>
                <View style={styles.cardCopy}>
                    <Text size={14} weight="bold">{virtual ? 'Kliq Sanal Kart' : 'Kliq Kart'}</Text>
                    <Text size={10} color={theme.colors.muted}>{displayNumber}</Text>
                </View>
                <View style={styles.cardMeta}>
                    <Text size={13} weight="bold">{child?.account.formattedBalance ?? '0,00 TL'}</Text>
                    <View style={[styles.statusBadge, !active && styles.inactiveBadge]}>
                        <Text size={8} weight="bold" color={active ? theme.colors.white : theme.colors.muted}>
                            {active ? 'Aktif' : 'Pasif'}
                        </Text>
                    </View>
                </View>
            </View>
        </View>
    );
}

function WalletSection({state, draft, disabled}: {
    state: ReturnType<typeof usePermissions>;
    draft: PermissionState;
    disabled: boolean;
}) {
    const rows: { key: WalletKey; label: string }[] = [
        {key: 'sendMoney', label: 'Para Gönderme'},
        {key: 'receiveMoney', label: 'Para Alma'},
        {key: 'payments', label: 'Ödeme İşlemleri'},
    ];

    return (
        <View style={styles.section}>
            <Text size={13} weight="bold">Cüzdan İşlem Yetkileri</Text>
            <View style={styles.walletGroup}>
                {rows.map(({key, label}) => {
                    const operation = draft.wallet[key];
                    const limitLabel = key === 'receiveMoney' ? 'Para Yükleme Limiti (Aylık)' : `${label} Limiti (Aylık)`;
                    return (
                        <View key={key} style={styles.walletSetting}>
                            <PermissionRow
                                label={label}
                                value={operation.enabled}
                                disabled={disabled}
                                onChange={enabled => state.toggleWallet(key, enabled)}
                            />
                            {operation.enabled && (
                                <View style={styles.limitField}>
                                    <MoneyInput
                                        accessibilityLabel={`${label} limiti`}
                                        label={limitLabel}
                                        value={operation.limit}
                                        editable={!disabled}
                                        onChangeValue={value => state.setWalletLimit(key, value)}
                                    />
                                </View>
                            )}
                        </View>
                    );
                })}
            </View>
        </View>
    );
}

function CardSection({
                         state,
                         draft,
                         saved,
                         kind,
                         child,
                         disabled,
                     }: {
    state: ReturnType<typeof usePermissions>;
    draft: PermissionState;
    saved: PermissionState;
    kind: 'physicalCard' | 'virtualCard';
    child?: Awaited<ReturnType<typeof familyService.child>>;
    disabled: boolean;
}) {
    const virtual = kind === 'virtualCard';
    const card = draft[kind];
    const label = virtual ? 'Sanal Kart' : 'Kart';

    return (
        <View style={styles.section}>
            <CardSummary child={child} virtual={virtual} active={saved[kind].active}/>

            <View style={styles.limitSection}>
                <Text size={11} weight="semibold">{label} Harcama Limiti</Text>
                <MoneyInput
                    accessibilityLabel={`${label} harcama limiti`}
                    label="Alışveriş Limiti (Aylık)"
                    value={card.spendingLimit}
                    editable={!disabled && card.active}
                    onChangeValue={value => state.setCardLimit(kind, value)}
                />
            </View>

            <View style={styles.sectionHeading}>
                <Text size={12}
                      weight="bold">{virtual ? 'Sanal Kart Kullanım İşlem Yetkileri' : 'Kliq Kart Kullanım İşlem Yetkileri'}</Text>
            </View>
            <View style={styles.settingCard}>
                <PermissionRow
                    label="İnternet üzerinden alışveriş"
                    value={card.internetShopping}
                    disabled={disabled}
                    onChange={value => state.toggleCard(kind, 'internetShopping', value)}
                />
                <PermissionRow
                    label="Yurt dışı kullanım"
                    value={card.internationalUse}
                    disabled={disabled}
                    onChange={value => state.toggleCard(kind, 'internationalUse', value)}
                />
                <PermissionRow
                    label="Aktif / Pasif"
                    value={card.active}
                    disabled={disabled}
                    onChange={value => state.toggleCard(kind, 'active', value)}
                />
                {!virtual && <>
                    <PermissionRow
                        label="Temassız işlem"
                        value={draft.physicalCard.contactless}
                        disabled={disabled}
                        onChange={value => state.toggleCard('physicalCard', 'contactless', value)}
                    />
                    <PermissionRow
                        label="Para çekme"
                        value={draft.physicalCard.cashWithdrawal}
                        disabled={disabled}
                        onChange={value => state.toggleCard('physicalCard', 'cashWithdrawal', value)}
                    />
                </>}
            </View>
        </View>
    );
}

export default function PermissionsScreen() {
    const {id} = useLocalSearchParams<{ id: string }>();
    const childId = Array.isArray(id) ? id[0] : id;
    const [tab, setTab] = useState<(typeof tabs)[number]['key']>('wallet');
    const state = usePermissions(childId);
    const childResource = useResource(useCallback(() => familyService.child(childId), [childId]));
    const draft = state.draft;
    const busy = state.loading || !draft;

    return (
        <Screen
            title="Limit ve Yetki İşlemleri"
            footer={(
                <Button
                    label="Kart Ayarlarını Güncelle"
                    loading={state.saving}
                    disabled={!state.dirty || busy}
                    onPress={() => void state.save()}
                    style={styles.saveButton}
                    textStyle={{
                        fontSize: 13,
                        fontFamily: theme.fonts.semibold,
                        color: state.dirty ? theme.colors.ink : theme.colors.subtle
                    }}
                />
            )}
        >
            {busy || state.error ? (
                <AsyncState error={state.error} retry={state.retry}/>
            ) : (
                <>
                    <ScrollView contentContainerStyle={styles.content}>
                        <View style={styles.tabs} accessibilityRole="tablist">
                            {tabs.map(item => {
                                const selected = item.key === tab;
                                return (
                                    <Pressable
                                        key={item.key}
                                        style={[styles.tab, selected && styles.selectedTab]}
                                        onPress={() => setTab(item.key)}
                                        accessibilityRole="tab"
                                        accessibilityState={{selected}}
                                    >
                                        <Text size={11} weight={selected ? 'bold' : 'semibold'}
                                              color={theme.colors.ink}>
                                            {item.label}
                                        </Text>
                                    </Pressable>
                                );
                            })}
                        </View>

                        {tab === 'wallet' ? (
                            <WalletSection state={state} draft={draft} disabled={state.saving}/>
                        ) : (
                            <CardSection
                                state={state}
                                draft={draft}
                                saved={state.saved ?? draft}
                                kind={tab}
                                child={childResource.data}
                                disabled={state.saving}
                            />
                        )}
                        {!!state.saveError &&
                            <Text style={styles.error} size={12} accessibilityRole="alert">{state.saveError}</Text>}
                        {!!childResource.error && tab !== 'wallet' &&
                            <Text style={styles.error} size={11}>{childResource.error}</Text>}
                    </ScrollView>
                    <Snackbar
                        visible={state.toast}
                        title="Kart ayarları güncellendi"
                        description="Değişiklikler başarıyla kaydedildi."
                        onClose={() => state.dismissToast()}
                    />
                </>
            )}
        </Screen>
    );
}
