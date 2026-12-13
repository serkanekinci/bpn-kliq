import Svg, {Path, type SvgProps} from 'react-native-svg';

export default function Pay(props: SvgProps) {
    return (
        <Svg width="24" height="24" viewBox="736 1208 24 24" fill="none" {...props}>
            <Path
                d="M742 1220H754"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#05D989"
            />
        </Svg>
    );
}
