import type {ComponentProps} from 'react';
import {ScrollView as NativeScrollView} from 'react-native';

export function ScrollView(props: ComponentProps<typeof NativeScrollView>) {
    return (
        <NativeScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            automaticallyAdjustKeyboardInsets
            {...props}
        />
    );
}
