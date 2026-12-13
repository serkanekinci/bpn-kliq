import Svg, {Defs, Path, type SvgProps} from 'react-native-svg';

export default function Shield(props: SvgProps) {
    return (
        <Svg viewBox="1476.25 966 20 20" {...props}>
            <Defs></Defs>
            <Path
                d="M1484.99 967.858L1480.83 969.425C1479.87 969.783 1479.09 970.917 1479.09 971.933V978.125C1479.09 979.108 1479.74 980.4 1480.53 980.992L1484.12 983.667C1485.29 984.55 1487.22 984.55 1488.4 983.667L1491.98 980.992C1492.77 980.4 1493.42 979.108 1493.42 978.125V971.933C1493.42 970.908 1492.64 969.775 1491.68 969.417L1487.52 967.858C1486.82 967.6 1485.68 967.6 1484.99 967.858Z"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#222B45"
            />
            <Path
                d="M1483.79 975.892L1485.13 977.233L1488.72 973.65"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#222B45"
            />
        </Svg>
    );
}
