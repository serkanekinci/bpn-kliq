import {useLocalSearchParams} from 'expo-router';
import {useCallback, useState} from 'react';
import {AsyncState} from '@/components/AsyncState';
import {Button} from '@/components/Button';
import {Dialog} from '@/components/Dialog';
import {Screen} from '@/components/Screen';
import {ScrollView} from '@/components/ScrollView';
import {Snackbar} from '@/components/Snackbar';
import {Text} from '@/components/Text';
import {usePermissions} from '@/hooks/usePermissions';
import {useResource} from '@/hooks/useResource';
import {useTranslation} from '@/hooks/useTranslation';
import {permissionsService} from '@/services/permissions.service';
import type {CardInfo, Permission, PermissionSettings} from '@/types/permissions';
import {PermissionLimits} from './PermissionLimits';
import {PermissionList} from './PermissionList';
import {PermissionTabs} from './PermissionTabs';
import {styles} from './style';

export default function PermissionsScreen() {
    const t = useTranslation();

    const {id} = useLocalSearchParams<{ id: string }>();
    const {data, error, refreshFailure, retry} = useResource(
        useCallback(() => permissionsService.load(id), [id]),
    );
    if (!data)
        return (
            <Screen
                title={t('permissions.screenTitle')}
                footer={
                    <Button
                        label={t('permissions.update')}
                        disabled
                        onPress={retry}
                        style={styles.saveButton}
                    />
                }
            >
                <AsyncState error={error} retry={retry}/>
            </Screen>
        );
    return <Editor refreshFailure={refreshFailure} key={id} id={id} {...data} />;
}

function Editor({
                    refreshFailure,
                    id,
                    settings,
                    card,
                }: {
    id: string;
    refreshFailure?: { message: string; retry: () => void };
    settings: PermissionSettings;
    card: CardInfo;
}) {
    const t = useTranslation();

    const state = usePermissions(id, settings);
    const {area, draft, saved, dispatch, saving} = state;
    const [confirmation, setConfirmation] = useState<Permission | 'save'>();
    const close = () => setConfirmation(undefined);
    const toggle = (permission: Permission, enabled: boolean) => {
        if (enabled && permission.confirmation) setConfirmation(permission);
        else dispatch({type: 'toggle', id: permission.id, enabled});
    };

    function confirm() {
        if (confirmation === 'save') void state.save();
        else if (confirmation) dispatch({type: 'toggle', id: confirmation.id, enabled: true});
        close();
    }

    return (
        <Screen
            refreshFailure={refreshFailure}
            title={t('permissions.screenTitle')}
            footer={
                <Button
                    label={t('permissions.update')}
                    loading={saving}
                    disabled={!state.canSave || saving}
                    onPress={() => setConfirmation('save')}
                    style={styles.saveButton}
                />
            }
        >
            <ScrollView contentContainerStyle={styles.content}>
                <PermissionTabs activeTab={area} handleTabPress={state.selectArea}/>
                <PermissionLimits
                    area={area}
                    draft={draft}
                    saved={saved}
                    card={card}
                    disabled={saving}
                    dispatch={dispatch}
                />
                <PermissionList area={area} enabled={draft.enabled} disabled={saving} onToggle={toggle}/>
                {!!state.error && (
                    <Text accessibilityRole="alert" style={styles.error}>
                        {state.error}
                    </Text>
                )}
            </ScrollView>
            {confirmation && (
                <Dialog
                    visible
                    title={confirmation === 'save' ? t('saveSettings.title') : t(`permissionTitles.${area}`)}
                    message={
                        confirmation === 'save'
                            ? t('saveSettings.description')
                            : t(confirmation.confirmation ?? `permissionCopy.${confirmation.id}.title`)
                    }
                    primaryAction={{
                        label: confirmation === 'save' ? t('saveSettings.confirm') : t('common.done'),
                        onPress: confirm,
                    }}
                    secondaryAction={{label: t('common.cancel'), onPress: close}}
                    onClose={close}
                />
            )}
            <Snackbar
                visible={state.toast}
                title={t('saveSettings.success')}
                description={t('saveSettings.message')}
                onClose={state.dismissToast}
            />
        </Screen>
    );
}
