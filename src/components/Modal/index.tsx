import {Modal as NativeModal, type ModalProps} from 'react-native';

export function Modal(props: ModalProps) {
    return <NativeModal transparent animationType="fade" statusBarTranslucent {...props} />;
}
