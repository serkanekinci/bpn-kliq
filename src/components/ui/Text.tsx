import {Text as NativeText, type TextProps, type TextStyle} from 'react-native';
import {theme} from '../../theme';

type Props = TextProps & { weight?: keyof typeof theme.fonts; size?: number; color?: string };

export function Text({
                         weight = 'medium',
                         size = 14,
                         color = theme.colors.ink,
                         style,
                         ...props
                     }: Props) {
    const typography: TextStyle = {fontFamily: theme.fonts[weight], fontSize: size, color};
    return <NativeText {...props} style={[typography, style]}/>;
}
