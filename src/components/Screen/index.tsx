import {router} from 'expo-router';
import type {PropsWithChildren, ReactNode} from 'react';
import {View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Icon} from '@/components/Icon';
import {Pressable} from '@/components/Pressable';
import {Text} from '@/components/Text';
import {useTranslation} from '@/hooks/useTranslation';
import {styles} from './style';

export function Screen({
                           title,
                           children,
                           footer,
                           headerRight,
                           refreshFailure,
                       }: PropsWithChildren<{
    title: string;
    footer?: ReactNode;
    headerRight?: ReactNode;
    refreshFailure?: { message: string; retry: () => void };
}>) {
    const t = useTranslation();

    const insets = useSafeAreaInsets();
    return (
        <View style={[styles.root, {paddingTop: insets.top}]}>
            <View style={styles.header}>
                <Pressable
                    accessibilityLabel={t('common.back')}
                    hitSlop={4}
                    onPress={() => router.back()}
                    style={styles.back}
                >
                    <Icon name="back" size={18}/>
                </Pressable>
                <Text size={17} weight="bold" accessibilityRole="header" style={styles.title}>
                    {title}
                </Text>
                {headerRight && <View style={styles.headerRight}>{headerRight}</View>}
            </View>
            {refreshFailure && (
                <Pressable style={styles.refresh} onPress={refreshFailure.retry}>
                    <Text accessibilityLiveRegion="polite" size="sm" color="ink">
                        {refreshFailure.message} {t('common.retry')}
                    </Text>
                </Pressable>
            )}
            <View style={styles.body}>{children}</View>
            {footer && (
                <View style={[styles.footer, {paddingBottom: Math.max(insets.bottom, 16)}]}>
                    {footer}
                </View>
            )}
        </View>
    );
}
