import {SvgXml} from 'react-native-svg';

const countryChevron =
    '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="3792 724 12 8" fill="none"><path d="M3794.25 726.5L3798 729.5L3801.75 726.5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#9095A2" /></svg>';

export function CountryChevron() {
    return <SvgXml xml={countryChevron} width={12} height={8}/>;
}
