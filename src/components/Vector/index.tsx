import {type ComponentType, memo} from 'react';
import type {SvgProps} from 'react-native-svg';

type Props = SvgProps & { source: ComponentType<SvgProps> };

export const Vector = memo(function Vector({source: Artwork, ...props}: Props) {
    return <Artwork {...props} />;
});
