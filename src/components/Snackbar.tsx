import {theme} from '../theme';
import {useEffect, useRef} from 'react';
import Svg, {Circle, Path} from 'react-native-svg';
import {Pressable, Text, View} from './ui';
import {styles} from './Snackbar.styles';
import {t} from '../locales';

type Props = {
    visible: boolean;
    title: string;
    description: string;
    onClose: () => void;
};

export function Snackbar({visible, title, description, onClose}: Props) {
    const onCloseRef = useRef(onClose);
    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    useEffect(() => {
        if (!visible) return;
        const timer = setTimeout(() => onCloseRef.current(), 4000);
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
                <Text size={14} weight="bold" color={theme.colors.ink}>
                    {title}
                </Text>
                <Text size={11} color={theme.colors.ink}>
                    {description}
                </Text>
            </View>
            <Pressable
                style={styles.closeButton}
                accessibilityLabel={t('snackbar.close')}
                accessibilityRole="button"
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
