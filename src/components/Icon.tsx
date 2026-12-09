import Svg, { Path, Rect, Circle } from 'react-native-svg';
import { theme } from '../theme';
export type IconName = 'wallet' | 'cards' | 'grid' | 'plus' | 'up' | 'down' | 'minus' | 'arrow' | 'back' | 'chevron' | 'bell' | 'copy' | 'family' | 'shield' | 'search' | 'close' | 'receipt';
type Props = { name: IconName; size?: number; color?: string; filled?: boolean };
export function Icon({ name, size = 24, color = theme.colors.ink, filled = false }: Props) {
  const paths: Partial<Record<IconName, string>> = {
    plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', up: 'M12 21V3m-7 7 7-7 7 7',
    down: 'M12 3v18m-7-7 7 7 7-7', arrow: 'M3 12h18m-7-7 7 7-7 7',
    back: 'M21 12H3m7-7-7 7 7 7', chevron: 'm9 5 7 7-7 7',
    bell: 'M5 17h14l-2-3V9a5 5 0 0 0-10 0v5l-2 3Zm5 3a2 2 0 0 0 4 0',
    copy: 'M9 9V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-4M5 9h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z',
    shield: 'm12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Zm-4 9 3 3 5-6',
    search: 'm16 16 5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
    close: 'm5 5 14 14M5 19 19 5', receipt: 'M5 3h14v18l-3-2-4 2-4-2-3 2V3Zm3 5h8m-8 4h8',
    family: 'M4 21v-3c0-3 4-4 8-4s8 1 8 4v3M8 7a4 4 0 1 0 8 0 4 4 0 0 0-8 0',
    cards: 'M4 8h13a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Zm-2 5h17M7 7l1-4 13 3-2 9',
  };
  return <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    {name === 'wallet' ? <>
      <Rect x={2} y={3} width={20} height={18} rx={5} fill={filled ? color : 'none'} stroke={color} strokeWidth={1.5} />
      <Path d="M5 7h9m8 4h-5a3 3 0 0 0 0 6h5" stroke={filled ? 'white' : color} strokeWidth={1.5} />
      <Circle cx={18} cy={14} r={1} fill={filled ? 'white' : color} />
    </> : name === 'grid' ? <>
      {[ [3,3], [14,3], [3,14] ].map(([x,y]) => <Rect key={x+','+y} x={x} y={y} width={7} height={7} rx={1.5} stroke={color} fill={filled ? color : 'none'} strokeWidth={1.5} />)}
      <Path d="M14 16h7m-7 4h7" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
    </> : <Path d={paths[name]} stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />}
  </Svg>;
}
