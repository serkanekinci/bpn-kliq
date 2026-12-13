import {Pressable as NativePressable, type PressableProps} from 'react-native';
import {styles} from './style';

export function Pressable({style, ...props}: PressableProps) {
    return (
        <NativePressable
            accessibilityRole="button"
            {...props}
            style={(state) => [
                props.disabled ? styles.disabled : state.pressed ? styles.pressed : styles.normal,
                typeof style === 'function' ? style(state) : style,
            ]}
        />
    );
}
