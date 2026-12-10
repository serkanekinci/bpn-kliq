import {View as NativeView, type ViewProps} from 'react-native';

export function View(props: ViewProps) {
    return <NativeView {...props} />;
}
