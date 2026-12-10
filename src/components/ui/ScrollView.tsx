import {ScrollView as NativeScrollView, type ScrollViewInstance} from 'react-native';
import {type ComponentProps, forwardRef} from 'react';

export const ScrollView = forwardRef<ScrollViewInstance, ComponentProps<typeof NativeScrollView>>(
    function ScrollView(props, ref) {
        return (
            <NativeScrollView
                ref={ref}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                {...props}
            />
        );
    },
);
