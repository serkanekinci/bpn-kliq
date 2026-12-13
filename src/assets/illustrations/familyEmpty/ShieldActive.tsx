import Svg, {Path, type SvgProps} from 'react-native-svg';

export default function ShieldActive(props: SvgProps) {
    return (
        <Svg viewBox="1950.75 966 20 20" fill="none" {...props}>
            <Path
                d="M1959.99 967.858L1955.83 969.425C1954.87 969.783 1954.09 970.917 1954.09 971.933V978.125C1954.09 979.108 1954.74 980.4 1955.53 980.992L1959.12 983.667C1960.29 984.55 1962.22 984.55 1963.4 983.667L1966.98 980.992C1967.77 980.4 1968.42 979.108 1968.42 978.125V971.933C1968.42 970.908 1967.64 969.775 1966.68 969.417L1962.52 967.858C1961.82 967.6 1960.68 967.6 1959.99 967.858Z"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="white"
            />
            <Path
                d="M1958.79 975.892L1960.13 977.233L1963.72 973.65"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="white"
            />
        </Svg>
    );
}
