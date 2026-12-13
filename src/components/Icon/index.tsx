import Svg, {Circle, Path, Rect} from 'react-native-svg';
import {iconDefaults} from './style';

export type IconName =
    | 'wallet'
    | 'cards'
    | 'grid'
    | 'plus'
    | 'up'
    | 'down'
    | 'chevronDown'
    | 'minus'
    | 'arrow'
    | 'arrowUpRight'
    | 'home'
    | 'back'
    | 'chevron'
    | 'bell'
    | 'copy'
    | 'family'
    | 'shield'
    | 'search'
    | 'close'
    | 'receipt';
type Props = { name: IconName; size?: number; color?: string; filled?: boolean };

const paths: Partial<Record<IconName, string>> = {
    plus: 'M12 5v14M5 12h14',
    minus: 'M5 12h14',
    up: 'M12 21V3m-7 7 7-7 7 7',
    down: 'M12 3v18m-7-7 7 7 7-7',
    chevronDown: 'M4.08 8.36 10.4 14.68c.88.88 2.32.88 3.2 0l6.32-6.32',
    arrow: 'M3 12h18m-7-7 7 7-7 7',
    arrowUpRight: 'M6 21h12M7 18 18 7m-9 0h9v9',
    home: 'M3 10.5 12 3l9 7.5M5 9v12h14V9m-9 12v-6h4v6',
    back: 'M21 12H3m7-7-7 7 7 7',
    chevron: 'm9 5 7 7-7 7',
    bell: 'M 5.269 9.75 C 5.268 8.86 5.443 7.98 5.783 7.158 C 6.124 6.336 6.624 5.59 7.255 4.963 C 7.885 4.335 8.634 3.839 9.457 3.502 C 10.28 3.165 11.162 2.995 12.051 3 C 15.763 3.028 18.732 6.113 18.732 9.835 V 10.5 C 18.732 13.858 19.434 15.806 20.053 16.871 C 20.12 16.985 20.155 17.114 20.156 17.246 C 20.156 17.378 20.122 17.508 20.057 17.622 C 19.992 17.737 19.897 17.832 19.783 17.898 C 19.669 17.964 19.54 18 19.408 18 H 4.592 C 4.46 18 4.331 17.964 4.217 17.898 C 4.103 17.832 4.008 17.737 3.943 17.622 C 3.878 17.508 3.844 17.378 3.844 17.246 C 3.845 17.114 3.88 16.985 3.947 16.871 C 4.566 15.806 5.269 13.857 5.269 10.5 L 5.269 9.75 Z M 9 18 V 18.75 C 9 19.546 9.316 20.309 9.879 20.871 C 10.441 21.434 11.204 21.75 12 21.75 C 12.796 21.75 13.559 21.434 14.121 20.871 C 14.684 20.309 15 19.546 15 18.75 V 18',
    copy: 'M9 9V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-4M5 9h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z',
    shield: 'm12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Zm-4 9 3 3 5-6',
    search: 'm16 16 5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
    close: 'm5 5 14 14M5 19 19 5',
    receipt: 'M5 3h14v18l-3-2-4 2-4-2-3 2V3Zm3 5h8m-8 4h8',
    family: 'M4 21v-3c0-3 4-4 8-4s8 1 8 4v3M8 7a4 4 0 1 0 8 0 4 4 0 0 0-8 0',
    cards:
        'M4 8h13a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Zm-2 5h17M7 7l1-4 13 3-2 9',
};

export function Icon({
                         name,
                         size = iconDefaults.size,
                         color = iconDefaults.color,
                         filled = false,
                     }: Props) {
    return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            {name === 'wallet' ? (
                <>
                    <Rect
                        x={2}
                        y={3}
                        width={20}
                        height={18}
                        rx={5}
                        fill={filled ? color : 'none'}
                        stroke={color}
                        strokeWidth={iconDefaults.strokeWidth}
                    />
                    <Path
                        d="M5 7h9m8 4h-5a3 3 0 0 0 0 6h5"
                        stroke={filled ? 'white' : color}
                        strokeWidth={iconDefaults.strokeWidth}
                    />
                    <Circle cx={18} cy={14} r={1} fill={filled ? 'white' : color}/>
                </>
            ) : name === 'grid' ? (
                <>
                    {[
                        [3, 3],
                        [14, 3],
                        [3, 14],
                    ].map(([x, y]) => (
                        <Rect
                            key={x + ',' + y}
                            x={x}
                            y={y}
                            width={7}
                            height={7}
                            rx={1.5}
                            stroke={color}
                            fill={filled ? color : 'none'}
                            strokeWidth={iconDefaults.strokeWidth}
                        />
                    ))}
                    <Path
                        d="M14 16h7m-7 4h7"
                        stroke={color}
                        strokeWidth={iconDefaults.strokeWidth}
                        strokeLinecap="round"
                    />
                </>
            ) : (
                <Path
                    d={paths[name]}
                    stroke={color}
                    strokeWidth={
                        name === 'chevronDown' ? iconDefaults.heavyStrokeWidth : iconDefaults.strokeWidth
                    }
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            )}
        </Svg>
    );
}
