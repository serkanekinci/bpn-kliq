import {useEffect, useRef} from 'react';
import Svg, {Circle, Path} from 'react-native-svg';
import {Pressable, Text, View} from './ui';
import {styles} from './Snackbar.styles';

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
            <Svg width={20} height={20} viewBox="0 0 20 20" accessibilityLabel="Başarılı">
                <Circle cx={10} cy={10} r={10} fill="#222B45"/>
                <Path d="m6.5 10 2.5 2.5 5-5" stroke="#40FFB4" strokeWidth={1.5} strokeLinecap="round"
                      strokeLinejoin="round"/>
            </Svg>
            <View style={styles.copy}>
                <Text size={14} weight="bold" color="#222B45">{title}</Text>
                <Text size={11} color="#222B45">{description}</Text>
            </View>
            <Pressable
                style={styles.closeButton}
                accessibilityLabel="Bildirimi kapat"
                accessibilityRole="button"
                onPress={onClose}
            >
                <Svg width={16} height={16} viewBox="0 0 16 16">
                    <Path d="m6 6 4 4m0-4-4 4" stroke="#222B45" strokeWidth={1.1} strokeLinecap="round"/>
                    <Path
                        d="M5 1.5h6c1.6 0 2.5 1 2.5 2.5v8c0 1.5-.9 2.5-2.5 2.5H5c-1.6 0-2.5-1-2.5-2.5V4c0-1.5.9-2.5 2.5-2.5Z"
                        fill="none" stroke="#222B45" strokeWidth={1}/>
                </Svg>
            </Pressable>
        </View>
    );
}
