import type {PropsWithChildren, ReactNode} from 'react';
import {StyleSheet} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {router} from 'expo-router';
import {Pressable, Text, View} from './ui';
import {Icon} from './Icon';
import {theme} from '../theme';
import {t} from '../locales';

export function Screen({
                           title,
                           children,
                           footer,
                           headerRight,
                       }: PropsWithChildren<{ title: string; footer?: ReactNode; headerRight?: ReactNode }>) {
    const insets = useSafeAreaInsets();
    return (
        <View style={[styles.root, {paddingTop: insets.top}]}>
            <View style={styles.header}>
                <Pressable
                    accessibilityLabel={t('common.back')}
                    onPress={() => router.back()}
                    style={styles.back}
                >
                    <Icon name="back" size={18}/>
                </Pressable>
                <Text weight="bold" size={17}>
                    {title}
                </Text>
                {headerRight && <View style={styles.headerRight}>{headerRight}</View>}
            </View>
            <View style={styles.body}>{children}</View>
            {footer && (
                <View style={[styles.footer, {paddingBottom: Math.max(insets.bottom, 16)}]}>
                    {footer}
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    root: {flex: 1, backgroundColor: theme.colors.canvas},
    header: {height: 60, justifyContent: 'center', alignItems: 'center'},
    back: {position: 'absolute', left: 12, padding: 12},
    headerRight: {position: 'absolute', right: 12, padding: 12},
    body: {flex: 1},
    footer: {paddingHorizontal: 24, paddingTop: 12, gap: 12},
});
