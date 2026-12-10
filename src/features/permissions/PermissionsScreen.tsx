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
import {type LocaleKey, t} from '../../locales';

const tabs = [
    {key: 'wallet', labelKey: 'permissions.walletTab'},
    {key: 'physicalCard', labelKey: 'permissions.physicalTab'},
    {key: 'virtualCard', labelKey: 'permissions.virtualTab'},
] as const;

type WalletKey = keyof PermissionState['wallet'];

function PermissionRow({
                           label,
                           value,
                           onChange,
                           disabled = false,
                       }: {
    label: string;
    value: boolean;
    onChange: (value: boolean) => void;
    disabled?: boolean;
}) {
    return (
        <View style={styles.permissionRow}>
            <Text style={styles.permissionLabel} size={13} weight="medium">
                {label}
            </Text>
            <Switch
                accessibilityLabel={label}
                value={value}
                disabled={disabled}
                onValueChange={onChange}
                style={styles.switch}
                trackColor={{false: theme.colors.switchTrack, true: theme.colors.primary}}
                thumbColor={theme.colors.white}
                ios_backgroundColor={theme.colors.switchTrack}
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
    const displayNumber = virtual
        ? '••••  ••••  ••••  ••••'
        : (card?.maskedCardNumber ?? '••••  ••••  ••••  ••••');

    return (
        <View
            style={[
                styles.cardSummary,
                virtual ? styles.virtualCard : styles.physicalCard,
                !active && styles.inactiveCard,
            ]}
        >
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
                    <Text size={14} weight="bold">
                        {virtual ? t('permissions.virtualCard') : t('permissions.card')}
                    </Text>
                    <Text size={10} color={theme.colors.muted}>
                        {displayNumber}
                    </Text>
                </View>
                <View style={styles.cardMeta}>
                    <Text size={13} weight="bold">
                        {child?.account.formattedBalance ?? t('permissions.emptyBalance')}
                    </Text>
                    <View style={[styles.statusBadge, !active && styles.inactiveBadge]}>
                        <Text size={8} weight="bold" color={active ? theme.colors.white : theme.colors.muted}>
                            {active ? t('permissions.active') : t('permissions.inactive')}
                        </Text>
                    </View>
                </View>
            </View>
        </View>
    );
}

function WalletSection({
                           state,
                           draft,
                           disabled,
                       }: {
    state: ReturnType<typeof usePermissions>;
    draft: PermissionState;
    disabled: boolean;
}) {
    const rows: { key: WalletKey; labelKey: LocaleKey }[] = [
        {key: 'sendMoney', labelKey: 'permissions.sendMoney'},
        {key: 'receiveMoney', labelKey: 'permissions.receiveMoney'},
        {key: 'payments', labelKey: 'permissions.payments'},
    ];

    return (
        <View style={styles.section}>
            <Text size={13} weight="bold">
                {t('permissions.walletTitle')}
            </Text>
            <View style={styles.walletGroup}>
                {rows.map(({key, labelKey}) => {
                    const operation = draft.wallet[key];
                    const label = t(labelKey);
                    const limitLabel =
                        key === 'receiveMoney'
                            ? t('permissions.receiveLimit')
                            : t(key === 'sendMoney' ? 'permissions.sendLimit' : 'permissions.paymentLimit');
                    return (
                        <View key={key} style={styles.walletSetting}>
                            <PermissionRow
                                label={label}
                                value={operation.enabled}
                                disabled={disabled}
                                onChange={(enabled) => state.toggleWallet(key, enabled)}
                            />
                            {operation.enabled && (
                                <View style={styles.limitField}>
                                    <MoneyInput
                                        accessibilityLabel={t('permissions.limitSuffix', {label})}
                                        label={limitLabel}
                                        value={operation.limit}
                                        editable={!disabled}
                                        onChangeValue={(value) => state.setWalletLimit(key, value)}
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
    const label = virtual ? t('permissions.virtualTab') : t('permissions.card');

    return (
        <View style={styles.section}>
            <CardSummary child={child} virtual={virtual} active={saved[kind].active}/>

            <View style={styles.limitSection}>
                <Text size={11} weight="semibold">
                    {t('permissions.spendingLimit', {label})}
                </Text>
                <MoneyInput
                    accessibilityLabel={t('permissions.cardLimitSuffix', {label})}
                    label={t('permissions.shoppingLimit')}
                    value={card.spendingLimit}
                    editable={!disabled && card.active}
                    onChangeValue={(value) => state.setCardLimit(kind, value)}
                />
            </View>

            <View style={styles.sectionHeading}>
                <Text size={12} weight="bold">
                    {virtual ? t('permissions.virtualUsage') : t('permissions.physicalUsage')}
                </Text>
            </View>
            <View style={styles.settingCard}>
                <PermissionRow
                    label={t('permissions.internetShopping')}
                    value={card.internetShopping}
                    disabled={disabled}
                    onChange={(value) => state.toggleCard(kind, 'internetShopping', value)}
                />
                <PermissionRow
                    label={t('permissions.internationalUse')}
                    value={card.internationalUse}
                    disabled={disabled}
                    onChange={(value) => state.toggleCard(kind, 'internationalUse', value)}
                />
                <PermissionRow
                    label={t('permissions.activePassive')}
                    value={card.active}
                    disabled={disabled}
                    onChange={(value) => state.toggleCard(kind, 'active', value)}
                />
                {!virtual && (
                    <>
                        <PermissionRow
                            label={t('permissions.contactless')}
                            value={draft.physicalCard.contactless}
                            disabled={disabled}
                            onChange={(value) => state.toggleCard('physicalCard', 'contactless', value)}
                        />
                        <PermissionRow
                            label={t('permissions.cashWithdrawal')}
                            value={draft.physicalCard.cashWithdrawal}
                            disabled={disabled}
                            onChange={(value) => state.toggleCard('physicalCard', 'cashWithdrawal', value)}
                        />
                    </>
                )}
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
            title={t('permissions.screenTitle')}
            footer={
                <Button
                    label={t('permissions.update')}
                    loading={state.saving}
                    disabled={!state.dirty || busy}
                    onPress={() => void state.save()}
                    style={styles.saveButton}
                    textStyle={{
                        fontSize: 13,
                        fontFamily: theme.fonts.semibold,
                        color: state.dirty ? theme.colors.ink : theme.colors.subtle,
                    }}
                />
            }
        >
            {busy || state.error ? (
                <AsyncState error={state.error} retry={state.retry}/>
            ) : (
                <>
                    <ScrollView contentContainerStyle={styles.content}>
                        <View style={styles.tabs} accessibilityRole="tablist">
                            {tabs.map((item) => {
                                const selected = item.key === tab;
                                return (
                                    <Pressable
                                        key={item.key}
                                        style={[styles.tab, selected && styles.selectedTab]}
                                        onPress={() => setTab(item.key)}
                                        accessibilityRole="tab"
                                        accessibilityState={{selected}}
                                    >
                                        <Text
                                            size={11}
                                            weight={selected ? 'bold' : 'semibold'}
                                            color={theme.colors.ink}
                                        >
                                            {t(item.labelKey)}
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
                        {!!state.saveError && (
                            <Text style={styles.error} size={12} accessibilityRole="alert">
                                {state.saveError}
                            </Text>
                        )}
                        {!!childResource.error && tab !== 'wallet' && (
                            <Text style={styles.error} size={11}>
                                {childResource.error}
                            </Text>
                        )}
                    </ScrollView>
                    <Snackbar
                        visible={state.toast}
                        title={t('permissions.updated')}
                        description={t('permissions.saved')}
                        onClose={() => state.dismissToast()}
                    />
                </>
            )}
        </Screen>
    );
}
