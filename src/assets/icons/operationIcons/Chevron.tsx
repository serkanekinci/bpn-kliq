import Svg, {Path, type SvgProps} from 'react-native-svg';

export default function Chevron(props: SvgProps) {
    return (
        <Svg width="24" height="24" viewBox="1007 732 24 24" fill="none" {...props}>
            <Path
                d="M1015.91 751.92L1022.43 745.4C1023.2 744.63 1023.2 743.37 1022.43 742.6L1015.91 736.08"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#222B45"
            />
        </Svg>
    );
}
