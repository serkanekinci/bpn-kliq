import {Dialog} from '@/components/Dialog';
import {useTranslation} from '@/hooks/useTranslation';

export type ChildDialogState = 'confirm' | 'closed' | { message: string };

type Props = {
    state: ChildDialogState;
    name: string;
    busy: boolean;
    onConfirm: () => void;
    onDismiss: () => void;
    onHome: () => void;
    onFamily: () => void;
};

export function ChildDialog({state, name, busy, onConfirm, onDismiss, onHome, onFamily}: Props) {
    const t = useTranslation();
    if (state === 'confirm')
        return (
            <Dialog
                visible
                title={t('family.closeAccountConfirmTitle')}
                message={t('family.closeAccountConfirmMessage', {childName: name})}
                primaryAction={{label: t('family.closeAccount'), loading: busy, onPress: onConfirm}}
                secondaryAction={{label: t('common.cancel'), onPress: onDismiss}}
                onClose={onDismiss}
            />
        );
    if (state === 'closed')
        return (
            <Dialog
                visible
                status="success"
                title={t('family.closeAccountSuccessTitle')}
                message={t('family.closeAccountSuccessMessage')}
                primaryAction={{label: t('family.goHome'), onPress: onHome}}
                secondaryAction={{label: t('family.goToFamily'), onPress: onFamily}}
                onClose={onFamily}
            />
        );
    return (
        <Dialog visible title={t('common.information')} message={state.message} onClose={onDismiss}/>
    );
}
