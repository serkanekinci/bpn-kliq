import Svg, {Path, type SvgProps} from 'react-native-svg';

export default function Request(props: SvgProps) {
    return (
        <Svg width="24" height="24" viewBox="736 1140 24 24" fill="none" {...props}>
            <Path
                d="M754.07 1154.43L748 1160.5L741.93 1154.43"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#05D989"
            />
            <Path
                d="M748 1143.5V1160.33"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#05D989"
            />
        </Svg>
    );
}
