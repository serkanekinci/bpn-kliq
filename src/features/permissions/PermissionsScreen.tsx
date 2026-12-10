import {useCallback, useState} from 'react';
import {useLocalSearchParams} from 'expo-router';
import {Screen} from '../../components/Screen';
import {AsyncState} from '../../components/AsyncState';
import {Button} from '../../components/Button';
import {Dialog} from '../../components/Dialog';
import {MoneyInput} from '../../components/MoneyInput';
import {Snackbar} from '../../components/Snackbar';
import {familyService} from '../../services/familyService';
import {useResource} from '../../hooks/useResource';
import {Pressable, ScrollView, Switch, Text, View} from '../../components/ui';
import {theme} from '../../theme';
import {styles} from './PermissionsScreen.styles';
import {usePermissions} from './usePermissions';
import {type LocaleKey, t} from '../../locales';
import type {PermissionTab, WalletKey} from '../../types/permissions';

const tabs = [
    {key: 'wallet', labelKey: 'permissions.walletTab'},
    {key: 'physicalCard', labelKey: 'permissions.physicalTab'},
    {key: 'virtualCard', labelKey: 'permissions.virtualTab'},
] as const;
type TabKey = (typeof tabs)[number]['key'];
type PendingConfirmation = { title: string; message: string; permissionId: string; tabId: string };

function PermissionRow({
                           title,
                           description,
                           value,
                           onChange,
                           disabled = false,
                           isLast = false,
                       }: {
    title: string;
    description?: string;
    value: boolean;
    onChange: (value: boolean) => void;
    disabled?: boolean;
    isLast?: boolean;
}) {
    return (
        <View style={[styles.permissionRow, isLast && styles.permissionRowLast]}>
            <View style={styles.permissionCopy}>
                <Text size={13} weight="medium">
                    {title}
                </Text>
                {!!description && (
                    <Text size={10} color={theme.colors.muted}>
                        {description}
                    </Text>
                )}
            </View>
            <Switch
                accessibilityLabel={title}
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
                         name,
                         maskedNumber,
                         balance,
                         active,
                         virtual = false,
                     }: {
    name: string;
    maskedNumber: string;
    balance: string;
    active: boolean;
    virtual?: boolean;
}) {
    return (
        <View style={[styles.cardSummary, !active && styles.inactiveCard]}>
            <View style={styles.cardSummaryRow}>
                <View style={[styles.cardMark, virtual ? styles.virtualMark : styles.physicalMark]}>
                    <View style={styles.cardChip}/>
                    <View style={styles.cardBrandDots}>
                        <View style={styles.brandDotRed}/>
                        <View style={styles.brandDotYellow}/>
                    </View>
                </View>
                <View style={styles.cardCopy}>
                    <Text size={12} weight="semibold">
                        {name}
                    </Text>
                    <Text size={9} weight="medium" color={theme.colors.muted}>
                        {maskedNumber}
                    </Text>
                </View>
                <View style={styles.cardMeta}>
                    <Text size={12} weight="bold">
                        {balance}
                    </Text>
                    <View style={[styles.statusBadge, !active && styles.inactiveBadge]}>
                        <Text size={8} weight="bold" color={theme.colors.white}>
                            {active ? t('permissions.active') : t('permissions.inactive')}
                        </Text>
                    </View>
                </View>
            </View>
        </View>
    );
}

function JsonPermissions({
                             tab,
                             state,
                             disabled,
                             onRequestEnable,
                         }: {
    tab: PermissionTab;
    state: ReturnType<typeof usePermissions>;
    disabled: boolean;
    onRequestEnable: (tab: PermissionTab, permissionId: string) => void;
}) {
    return (
        <View style={styles.jsonSection}>
            <Text size={13} weight="bold">
                {tab.tabId === 'ACCOUNT_PERMISSIONS'
                    ? t('permissions.walletJsonTitle')
                    : t('permissions.physicalUsage')}
            </Text>
            <View style={styles.settingCard}>
                <PermissionRow
                    title={tab.masterToggle.title}
                    description={tab.masterToggle.description}
                    value={tab.masterToggle.isEnabled}
                    disabled={disabled}
                    isLast={tab.permissions.length === 0}
                    onChange={(value) => {
                        if (!value) state.setToggle(tab.tabId, tab.masterToggle.id, false);
                        else state.setToggle(tab.tabId, tab.masterToggle.id, true);
                    }}
                />
                {tab.permissions.map((permission, index) => {
                    const canUse = state.isDependencyEnabled(tab, permission.dependsOn);
                    return (
                        <PermissionRow
                            key={permission.id}
                            title={permission.title}
                            description={permission.description}
                            value={permission.isEnabled}
                            disabled={disabled || !canUse}
                            isLast={index === tab.permissions.length - 1}
                            onChange={(value) => {
                                if (permission.requiresConfirmationOnEnable && value) {
                                    onRequestEnable(tab, permission.id);
                                    return;
                                }
                                state.setToggle(tab.tabId, permission.id, value);
                            }}
                        />
                    );
                })}
            </View>
        </View>
    );
}

export default function PermissionsScreen() {
    const {id} = useLocalSearchParams<{ id: string }>();
    const childId = Array.isArray(id) ? id[0] : id;
    const state = usePermissions(childId);
    const children = useResource(useCallback(() => familyService.listChildren(), []));
    const child = children.data?.find((member) => member.id === childId);
    const [activeTab, setActiveTab] = useState<TabKey>('wallet');
    const [pendingConfirmation, setPendingConfirmation] = useState<PendingConfirmation>();
    const [confirmSave, setConfirmSave] = useState(false);
    const draft = state.draft;
    const saved = state.saved;
    const document = draft?.document;
    const savedDocument = saved?.document;
    const accountTab = document?.tabs.find((tab) => tab.tabId === 'ACCOUNT_PERMISSIONS');
    const cardTab = document?.tabs.find((tab) => tab.tabId === 'CARD_PERMISSIONS');
    const savedCardTab = savedDocument?.tabs.find((tab) => tab.tabId === 'CARD_PERMISSIONS');
    const saveConfirmation = document?.notifications.saveConfirmationModal;
    const successToast = document?.notifications.saveSuccessToast;
    const virtualCardPermissions = document?.virtualCard;
    const virtualInternetPermission = virtualCardPermissions?.permissions.find(
        (permission) => permission.id === 'perm_virtual_ecommerce',
    );
    const virtualInternationalPermission = virtualCardPermissions?.permissions.find(
        (permission) => permission.id === 'perm_virtual_international',
    );
    const busy = state.loading || state.saving || !draft;

    const handleTabPress = (tab: TabKey) => {
        if (tab === activeTab) return;
        state.discardChanges();
        setPendingConfirmation(undefined);
        setConfirmSave(false);
        setActiveTab(tab);
    };

    const requestEnableConfirmation = (tab: PermissionTab, permissionId: string) => {
        const permission = tab.permissions.find((item) => item.id === permissionId);
        if (!permission) return;
        setPendingConfirmation({
            title: tab.tabTitle,
            message: permission.confirmationWarning ?? permission.title,
            permissionId,
            tabId: tab.tabId,
        });
    };

    return (
        <Screen
            title={t('permissions.screenTitle')}
            footer={
                <Button
                    label={t('permissions.update')}
                    loading={state.saving}
                    disabled={!state.isTabDirty(activeTab) || busy}
                    onPress={() => setConfirmSave(true)}
                    style={styles.saveButton}
                />
            }
        >
            {state.loading || state.error ? (
                <AsyncState error={state.error} retry={state.retry}/>
            ) : draft && document ? (
                <ScrollView contentContainerStyle={styles.content}>
                    <View style={styles.tabs}>
                        {tabs.map((tab) => (
                            <Pressable
                                key={tab.key}
                                accessibilityRole="tab"
                                accessibilityState={{selected: activeTab === tab.key}}
                                style={[styles.tab, activeTab === tab.key && styles.selectedTab]}
                                onPress={() => handleTabPress(tab.key)}
                            >
                                <Text
                                    size={12}
                                    weight={activeTab === tab.key ? 'bold' : 'medium'}
                                    color={activeTab === tab.key ? theme.colors.ink : theme.colors.white}
                                >
                                    {t(tab.labelKey)}
                                </Text>
                            </Pressable>
                        ))}
                    </View>

                    {activeTab === 'wallet' && (
                        <>
                            <View style={styles.section}>
                                <Text size={13} weight="bold">
                                    {t('permissions.walletLimitsTitle')}
                                </Text>
                                <View style={styles.settingCard}>
                                    {(
                                        [
                                            ['sendMoney', 'permissions.sendMoney', 'permissions.sendLimit'],
                                            ['receiveMoney', 'permissions.receiveMoney', 'permissions.receiveLimit'],
                                            ['payments', 'permissions.payments', 'permissions.paymentLimit'],
                                        ] as [WalletKey, LocaleKey, LocaleKey][]
                                    ).map(([key, labelKey, limitKey], index, operations) => {
                                        const operation = draft.wallet[key];
                                        const label = t(labelKey);
                                        return (
                                            <View key={key} style={styles.walletSetting}>
                                                <PermissionRow
                                                    title={label}
                                                    value={operation.enabled}
                                                    disabled={busy}
                                                    isLast={index === operations.length - 1}
                                                    onChange={(value) => state.setWalletEnabled(key, value)}
                                                />
                                                {operation.enabled && (
                                                    <MoneyInput
                                                        accessibilityLabel={t('permissions.limitSuffix', {label})}
                                                        label={t(limitKey)}
                                                        value={operation.limit}
                                                        editable={!busy}
                                                        onChangeValue={(value) => state.setWalletLimit(key, value)}
                                                    />
                                                )}
                                            </View>
                                        );
                                    })}
                                </View>
                            </View>
                            {accountTab && (
                                <JsonPermissions
                                    tab={accountTab}
                                    state={state}
                                    disabled={busy}
                                    onRequestEnable={requestEnableConfirmation}
                                />
                            )}
                        </>
                    )}

                    {activeTab === 'physicalCard' && cardTab && (
                        <>
                            <CardSummary
                                name={cardTab.cardSummary?.cardName ?? t('permissions.card')}
                                maskedNumber={cardTab.cardSummary?.maskedNumber ?? '••••  ••••  ••••  ••••'}
                                balance={child?.account.formattedBalance ?? t('permissions.emptyBalance')}
                                active={!!savedCardTab?.masterToggle.isEnabled}
                            />
                            <View style={styles.section}>
                                <Text size={11} weight="semibold">
                                    {t('permissions.physicalSpendingLimit')}
                                </Text>
                                <MoneyInput
                                    accessibilityLabel={t('permissions.cardLimitSuffix', {
                                        label: t('permissions.card'),
                                    })}
                                    label={t('permissions.shoppingLimit')}
                                    value={draft.physicalCardLimit}
                                    editable={!busy}
                                    onChangeValue={state.setPhysicalCardLimit}
                                />
                            </View>
                            <JsonPermissions
                                tab={cardTab}
                                state={state}
                                disabled={busy}
                                onRequestEnable={requestEnableConfirmation}
                            />
                        </>
                    )}

                    {activeTab === 'virtualCard' && (
                        <>
                            <CardSummary
                                name={t('permissions.virtualCard')}
                                maskedNumber="••••  ••••  ••••  ••••"
                                balance={t('permissions.emptyBalance')}
                                active={!!saved?.virtualCard.active}
                                virtual
                            />
                            <View style={styles.section}>
                                <Text size={11} weight="semibold">
                                    {t('permissions.virtualSpendingLimit')}
                                </Text>
                                <MoneyInput
                                    accessibilityLabel={t('permissions.cardLimitSuffix', {
                                        label: t('permissions.virtualTab'),
                                    })}
                                    label={t('permissions.shoppingLimit')}
                                    value={draft.virtualCard.spendingLimit}
                                    editable={!busy}
                                    onChangeValue={state.setVirtualCardLimit}
                                />
                            </View>
                            <View style={styles.jsonSection}>
                                <Text size={13} weight="bold">
                                    {t('permissions.virtualUsage')}
                                </Text>
                                <View style={styles.settingCard}>
                                    <PermissionRow
                                        title={
                                            virtualCardPermissions?.masterToggle.title ??
                                            t('permissions.virtualCardActive')
                                        }
                                        description={virtualCardPermissions?.masterToggle.description}
                                        value={draft.virtualCard.active}
                                        disabled={busy}
                                        onChange={(value) => state.setVirtualCardValue('active', value)}
                                    />
                                    <PermissionRow
                                        title={
                                            virtualInternationalPermission?.title ?? t('permissions.internationalUse')
                                        }
                                        description={virtualInternationalPermission?.description}
                                        value={draft.virtualCard.internationalUse}
                                        disabled={busy || !draft.virtualCard.active}
                                        onChange={(value) => state.setVirtualCardValue('internationalUse', value)}
                                    />
                                    <PermissionRow
                                        title={virtualInternetPermission?.title ?? t('permissions.internetShopping')}
                                        description={virtualInternetPermission?.description}
                                        value={draft.virtualCard.internetShopping}
                                        disabled={busy || !draft.virtualCard.active}
                                        isLast
                                        onChange={(value) => state.setVirtualCardValue('internetShopping', value)}
                                    />
                                </View>
                            </View>
                        </>
                    )}

                    {!!state.saveError && <Text style={styles.error}>{state.saveError}</Text>}
                </ScrollView>
            ) : null}

            <Dialog
                visible={!!pendingConfirmation}
                title={pendingConfirmation?.title ?? ''}
                message={pendingConfirmation?.message ?? ''}
                primaryLabel={t('common.done')}
                secondaryLabel={t('common.cancel')}
                onClose={() => setPendingConfirmation(undefined)}
                onSecondary={() => setPendingConfirmation(undefined)}
                onPrimary={() => {
                    if (pendingConfirmation) {
                        state.setToggle(pendingConfirmation.tabId, pendingConfirmation.permissionId, true);
                    }
                    setPendingConfirmation(undefined);
                }}
            />
            <Dialog
                visible={confirmSave}
                title={saveConfirmation?.title ?? ''}
                message={saveConfirmation?.description ?? ''}
                primaryLabel={saveConfirmation?.confirmButtonText ?? t('common.done')}
                secondaryLabel={saveConfirmation?.cancelButtonText ?? t('common.cancel')}
                onClose={() => setConfirmSave(false)}
                onSecondary={() => setConfirmSave(false)}
                onPrimary={() => {
                    setConfirmSave(false);
                    void state.save();
                }}
            />
            {successToast && (
                <Snackbar
                    visible={state.toast}
                    title={successToast.title}
                    description={successToast.message}
                    onClose={state.dismissToast}
                />
            )}
        </Screen>
    );
}
