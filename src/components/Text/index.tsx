import {Text as NativeText, type TextProps} from 'react-native';
import {theme} from '@/theme';

type Props = TextProps & {
    size?: keyof typeof theme.sizes | number;
    weight?: keyof typeof theme.fonts;
    color?: keyof typeof theme.colors;
};

export function Text({size = 'md', weight = 'medium', color = 'ink', style, ...props}: Props) {
    const textStyle = {
        fontSize: typeof size === 'number' ? size : theme.sizes[size],
        fontFamily: theme.fonts[weight],
        color: theme.colors[color],
    };
    return <NativeText {...props} style={[textStyle, style]}/>;
}
