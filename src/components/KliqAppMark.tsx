import {SvgXml} from 'react-native-svg';
import {kliqBadgeMark} from './icons';

export function KliqAppMark({size = 16}: { size?: number }) {
    return <SvgXml xml={kliqBadgeMark} width={size} height={size}/>;
}
