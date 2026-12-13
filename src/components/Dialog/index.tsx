import {View} from 'react-native';
import {illustrations} from '@/assets/illustrations/illustrations';
import {Button} from '@/components/Button';
import {Modal} from '@/components/Modal';
import {ScrollView} from '@/components/ScrollView';
import {Text} from '@/components/Text';
import {Vector} from '@/components/Vector';
import {useTranslation} from '@/hooks/useTranslation';
import {styles} from './style';

type DialogAction = { label: string; onPress: () => void; loading?: boolean; disabled?: boolean };
type Props = {
    visible: boolean;
    title: string;
    message: string;
    onClose: () => void;
    primaryAction?: DialogAction;
    secondaryAction?: DialogAction;
    status?: 'success' | 'warning' | 'info';
};

export function Dialog({
                           visible,
                           title,
                           message,
                           onClose,
                           primaryAction,
                           secondaryAction,
                           status = 'warning',
                       }: Props) {
    const t = useTranslation();

    const primary = primaryAction ?? {label: t('common.done'), onPress: onClose};
    const busy = !!(primary.loading || secondaryAction?.loading);
    return (
        <Modal
            visible={visible}
            onRequestClose={() => {
                if (!busy) onClose();
            }}
        >
            <View style={styles.scrim}>
                <ScrollView
                    accessibilityViewIsModal
                    style={styles.scroll}
                    contentContainerStyle={styles.card}
                >
                    {status === 'success' ? (
                        <View style={styles.successMark}>
                            <Text size={34} weight="bold" color="white">
                                ✓
                            </Text>
                        </View>
                    ) : (
                        <Vector
                            source={status === 'info' ? illustrations.family : illustrations.warning}
                            style={styles.illustration}
                            width={144}
                            height={144}
                        />
                    )}
                    <Text size="xl" weight="bold" style={styles.center}>
                        {title}
                    </Text>
                    <Text color="muted" style={styles.center}>
                        {message}
                    </Text>
                    <Button {...primary} disabled={busy || primary.disabled}/>
                    {secondaryAction && (
                        <Button
                            {...secondaryAction}
                            variant="outline"
                            disabled={busy || secondaryAction.disabled}
                        />
                    )}
                </ScrollView>
            </View>
        </Modal>
    );
}
