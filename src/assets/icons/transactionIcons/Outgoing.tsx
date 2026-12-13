import Svg, {Path, Rect, type SvgProps} from 'react-native-svg';

export default function Outgoing(props: SvgProps) {
    return (
        <Svg width="48" height="48" viewBox="257 1127 48 48" fill="none" {...props}>
            <Rect x="257" y="1127" width="48" height="48" rx="24" fill="#246BFD" fillOpacity="0.08"/>
            <Path
                d="M289.27 1160.75H272.73"
                strokeWidth="1.45946"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#222B45"
            />
            <Path
                d="M287.811 1142.75L274.189 1156.37"
                strokeWidth="1.45946"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#222B45"
            />
            <Path
                d="M287.811 1152.74V1142.75H277.818"
                strokeWidth="1.45946"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#222B45"
            />
        </Svg>
    );
}
