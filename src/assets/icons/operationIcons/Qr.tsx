import Svg, {Path, type SvgProps} from 'react-native-svg';

export default function Qr(props: SvgProps) {
    return (
        <Svg width="24" height="24" viewBox="736 936 24 24" fill="none" {...props}>
            <Path
                d="M738 945V942.5C738 940.01 740.01 938 742.5 938H745"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#05D989"
            />
            <Path
                d="M751 938H753.5C755.99 938 758 940.01 758 942.5V945"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#05D989"
            />
            <Path
                d="M758 952V953.5C758 955.99 755.99 958 753.5 958H752"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#05D989"
            />
            <Path
                d="M745 958H742.5C740.01 958 738 955.99 738 953.5V951"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#05D989"
            />
            <Path
                d="M753 945.5V950.5C753 952.5 752 953.5 750 953.5H746C744 953.5 743 952.5 743 950.5V945.5C743 943.5 744 942.5 746 942.5H750C752 942.5 753 943.5 753 945.5Z"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#05D989"
            />
            <Path
                d="M755 948H741"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#05D989"
            />
        </Svg>
    );
}
