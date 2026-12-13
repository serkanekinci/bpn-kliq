import Svg, {Path, type SvgProps} from 'react-native-svg';

export default function Send(props: SvgProps) {
    return (
        <Svg width="24" height="24" viewBox="736 1072 24 24" fill="none" {...props}>
            <Path
                d="M754.07 1081.57L748 1075.5L741.93 1081.57"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#05D989"
            />
            <Path
                d="M748 1092.5V1075.67"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#05D989"
            />
        </Svg>
    );
}
