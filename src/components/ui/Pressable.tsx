import {Pressable as NativePressable, type PressableProps} from 'react-native';

export function Pressable({style, ...props}: PressableProps) {
    return (
        <NativePressable
            accessibilityRole="button"
            {...props}
            style={(state) => [
                {opacity: props.disabled ? 0.5 : state.pressed ? 0.75 : 1},
                typeof style === 'function' ? style(state) : style,
            ]}
        />
    );
}
