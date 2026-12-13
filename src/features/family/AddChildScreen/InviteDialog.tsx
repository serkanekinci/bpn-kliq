import {Dialog} from '@/components/Dialog';
import {useTranslation} from '@/hooks/useTranslation';
import type {InviteResult} from '@/types/family';

type Props = {
    result: InviteResult;
    onClose: () => void;
    onViewFamily: () => void;
    onEditPermissions: (id: string) => void;
};

export function InviteDialog({result, onClose, onViewFamily, onEditPermissions}: Props) {
    const t = useTranslation();

    const goToFamily = () => {
        onClose();
        onViewFamily();
    };
    switch (result.kind) {
        case 'DUPLICATE':
            return (
                <Dialog
                    visible
                    title={t('family.addDuplicateTitle')}
                    message={t('family.addDuplicateMessage')}
                    primaryAction={{label: t('common.done'), onPress: goToFamily}}
                    onClose={onClose}
                />
            );
        case 'NOT_FOUND':
            return (
                <Dialog
                    visible
                    title={t('family.verifyTitle')}
                    message={t('family.verifyMessage')}
                    secondaryAction={{label: t('common.cancel'), onPress: onClose}}
                    onClose={onClose}
                />
            );
        case 'REJECTED': {
            const age = result.reason === 'ERROR_AGE_LIMIT';
            return (
                <Dialog
                    visible
                    title={t(age ? 'family.ageTitle' : 'family.contractTitle')}
                    message={t(age ? 'family.ageMessage' : 'family.contractMessage', {name: result.name})}
                    primaryAction={{label: t(age ? 'family.understood' : 'common.retry'), onPress: onClose}}
                    secondaryAction={age ? undefined : {label: t('common.cancel'), onPress: onClose}}
                    onClose={onClose}
                />
            );
        }
        case 'SUCCESS':
            return (
                <Dialog
                    visible
                    status="success"
                    title={t('family.rejoinTitle')}
                    message={t('family.rejoinMessage', {name: result.member.fullName})}
                    primaryAction={{label: t('family.children'), onPress: goToFamily}}
                    onClose={goToFamily}
                    secondaryAction={{
                        label: t('family.editPermissions'),
                        onPress: () => {
                            onClose();
                            onEditPermissions(result.member.id);
                        },
                    }}
                />
            );
    }
}
