import {useEffect, useEffectEvent} from 'react';
import {View} from 'react-native';
import Svg, {Circle, Path} from 'react-native-svg';
import {Pressable} from '@/components/Pressable';
import {Text} from '@/components/Text';
import {useTranslation} from '@/hooks/useTranslation';
import {theme} from '@/theme';
import {styles} from './style';

type Props = {
    visible: boolean;
    title: string;
    description: string;
    onClose: () => void;
};

export function Snackbar({visible, title, description, onClose}: Props) {
    const t = useTranslation();

    const dismiss = useEffectEvent(onClose);

    useEffect(() => {
        if (!visible) return;
        const timer = setTimeout(() => dismiss(), 4000);
        return () => clearTimeout(timer);
    }, [visible]);

    if (!visible) return null;

    return (
        <View style={styles.snackbar} accessibilityLiveRegion="polite">
            <Svg width={20} height={20} viewBox="0 0 20 20" accessibilityLabel={t('snackbar.success')}>
                <Circle cx={10} cy={10} r={10} fill={theme.colors.ink}/>
                <Path
                    d="m6.5 10 2.5 2.5 5-5"
                    stroke={theme.colors.mint}
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </Svg>
            <View style={styles.copy}>
                <Text weight="bold" color="ink">
                    {title}
                </Text>
                <Text size="xs" color="ink">
                    {description}
                </Text>
            </View>
            <Pressable
                style={styles.closeButton}
                hitSlop={12}
                accessibilityLabel={t('snackbar.close')}
                onPress={onClose}
            >
                <Svg width={16} height={16} viewBox="0 0 16 16">
                    <Path
                        d="m6 6 4 4m0-4-4 4"
                        stroke={theme.colors.ink}
                        strokeWidth={1.1}
                        strokeLinecap="round"
                    />
                    <Path
                        d="M5 1.5h6c1.6 0 2.5 1 2.5 2.5v8c0 1.5-.9 2.5-2.5 2.5H5c-1.6 0-2.5-1-2.5-2.5V4c0-1.5.9-2.5 2.5-2.5Z"
                        fill="none"
                        stroke={theme.colors.ink}
                        strokeWidth={1}
                    />
                </Svg>
            </Pressable>
        </View>
    );
}
