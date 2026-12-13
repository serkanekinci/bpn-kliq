import Svg, {Path, type SvgProps} from 'react-native-svg';

export default function Grid(props: SvgProps) {
    return (
        <Svg width="24" height="24" viewBox="525 1304 24 24" fill="none" {...props}>
            <Path
                d="M548 1312.27V1308.23C548 1306.64 547.36 1306 545.77 1306H541.73C540.14 1306 539.5 1306.64 539.5 1308.23V1312.27C539.5 1313.86 540.14 1314.5 541.73 1314.5H545.77C547.36 1314.5 548 1313.86 548 1312.27Z"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#646B7D"
            />
            <Path
                d="M536.5 1312.52V1307.98C536.5 1306.57 535.86 1306 534.27 1306H530.23C528.64 1306 528 1306.57 528 1307.98V1312.51C528 1313.93 528.64 1314.49 530.23 1314.49H534.27C535.86 1314.5 536.5 1313.93 536.5 1312.52Z"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#646B7D"
            />
            <Path
                d="M536.5 1323.77V1319.73C536.5 1318.14 535.86 1317.5 534.27 1317.5H530.23C528.64 1317.5 528 1318.14 528 1319.73V1323.77C528 1325.36 528.64 1326 530.23 1326H534.27C535.86 1326 536.5 1325.36 536.5 1323.77Z"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#646B7D"
            />
            <Path d="M541 1319.5H547" strokeWidth="1.5" strokeLinecap="round" stroke="#646B7D"/>
            <Path d="M541 1323.5H547" strokeWidth="1.5" strokeLinecap="round" stroke="#646B7D"/>
        </Svg>
    );
}
