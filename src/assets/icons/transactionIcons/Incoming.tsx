import Svg, {Path, Rect, type SvgProps} from 'react-native-svg';

export default function Incoming(props: SvgProps) {
    return (
        <Svg width="48" height="48" viewBox="1664 2711 48 48" fill="none" {...props}>
            <Rect x="1664" y="2711" width="48" height="48" rx="24" fill="#246BFD" fillOpacity="0.08"/>
            <Path
                d="M1679.73 2744.75H1696.27"
                strokeWidth="1.45946"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#222B45"
            />
            <Path
                d="M1681.19 2740.37L1694.81 2726.75"
                strokeWidth="1.45946"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#222B45"
            />
            <Path
                d="M1681.19 2730.38V2740.37H1691.18"
                strokeWidth="1.45946"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#222B45"
            />
        </Svg>
    );
}
