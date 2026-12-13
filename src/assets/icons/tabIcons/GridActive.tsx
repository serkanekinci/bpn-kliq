import Svg, {Path, type SvgProps} from 'react-native-svg';

export default function GridActive(props: SvgProps) {
    return (
        <Svg width="24" height="24" viewBox="1000 1304 24 24" fill="none" {...props}>
            <Path
                d="M1023 1312.27V1308.23C1023 1306.64 1022.36 1306 1020.77 1306H1016.73C1015.14 1306 1014.5 1306.64 1014.5 1308.23V1312.27C1014.5 1313.86 1015.14 1314.5 1016.73 1314.5H1020.77C1022.36 1314.5 1023 1313.86 1023 1312.27Z"
                fill="#05D989"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#05D989"
            />
            <Path
                d="M1011.5 1312.52V1307.98C1011.5 1306.57 1010.86 1306 1009.27 1306H1005.23C1003.64 1306 1003 1306.57 1003 1307.98V1312.51C1003 1313.93 1003.64 1314.49 1005.23 1314.49H1009.27C1010.86 1314.5 1011.5 1313.93 1011.5 1312.52Z"
                fill="#05D989"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#05D989"
            />
            <Path
                d="M1011.5 1323.77V1319.73C1011.5 1318.14 1010.86 1317.5 1009.27 1317.5H1005.23C1003.64 1317.5 1003 1318.14 1003 1319.73V1323.77C1003 1325.36 1003.64 1326 1005.23 1326H1009.27C1010.86 1326 1011.5 1325.36 1011.5 1323.77Z"
                fill="#05D989"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#05D989"
            />
            <Path d="M1016 1319.5H1022" strokeWidth="1.5" strokeLinecap="round" stroke="#222B45"/>
            <Path d="M1016 1323.5H1022" strokeWidth="1.5" strokeLinecap="round" stroke="#222B45"/>
        </Svg>
    );
}
