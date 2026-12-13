import Svg, {Path} from 'react-native-svg';
import {theme} from '@/theme';

export function CountryChevron() {
    return (
        <Svg width={12} height={8} viewBox="0 0 12 8" fill="none">
            <Path
                d="M2.25 2.5L6 5.5L9.75 2.5"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke={theme.colors.subtle}
            />
        </Svg>
    );
}
