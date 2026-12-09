import { SvgXml } from 'react-native-svg';
import { kliqBadgeMark } from '../assets/kliqBadgeMark';

export function KliqAppMark({ size = 16 }: { size?: number }) {
  return <SvgXml xml={kliqBadgeMark} width={size} height={size} />;
}
