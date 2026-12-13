import Svg, {Path, Rect, type SvgProps} from 'react-native-svg';

export default function Card(props: SvgProps) {
    return (
        <Svg width="48" height="48" viewBox="1664 2803 48 48" fill="none" {...props}>
            <Rect x="1664" y="2803" width="48" height="48" rx="24" fill="#246BFD" fillOpacity="0.08"/>
            <Path
                d="M1698 2823.5H1678"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#222B45"
            />
            <Path
                d="M1694 2831.5H1692"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#222B45"
            />
            <Path
                d="M1689.5 2831.5H1685.5"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#222B45"
            />
            <Path
                d="M1693.56 2818.5H1682.45C1678.89 2818.5 1678 2819.38 1678 2822.89V2831.1C1678 2834.61 1678.89 2835.49 1682.44 2835.49H1693.56C1697.11 2835.5 1698 2834.62 1698 2831.11V2822.89C1698 2819.38 1697.11 2818.5 1693.56 2818.5Z"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#222B45"
            />
        </Svg>
    );
}
