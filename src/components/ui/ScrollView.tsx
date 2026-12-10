import {ScrollView as NativeScrollView} from 'react-native';
import type {ComponentProps} from 'react';

export function ScrollView(props: ComponentProps<typeof NativeScrollView>) {
    return (
        <NativeScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            {...props}
        />
    );
}
