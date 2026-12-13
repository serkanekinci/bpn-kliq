import Svg, {Path, type SvgProps} from 'react-native-svg';

export default function Topup(props: SvgProps) {
    return (
        <Svg width="24" height="24" viewBox="736 1004 24 24" fill="none" {...props}>
            <Path
                d="M742 1016H754"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#05D989"
            />
            <Path
                d="M748 1022V1010"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#05D989"
            />
        </Svg>
    );
}
