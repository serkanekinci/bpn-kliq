import {Switch as NativeSwitch, type SwitchProps} from 'react-native';
import {theme} from '@/theme';

export function Switch(props: SwitchProps) {
    return (
        <NativeSwitch
            trackColor={{false: theme.colors.switchTrack, true: theme.colors.primary}}
            thumbColor={theme.colors.white}
            ios_backgroundColor={theme.colors.switchTrack}
            {...props}
        />
    );
}
