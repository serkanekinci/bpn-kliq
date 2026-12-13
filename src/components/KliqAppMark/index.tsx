import {kliqBadgeMark} from '@/assets';
import {Vector} from '@/components/Vector';

export function KliqAppMark({size = 16}: { size?: number }) {
    return <Vector source={kliqBadgeMark} width={size} height={size}/>;
}
