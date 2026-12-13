import {View} from 'react-native';
import {Pressable} from '@/components/Pressable';
import {Text} from '@/components/Text';
import {useTranslation} from '@/hooks/useTranslation';
import type {PermissionArea} from '@/types/permissions';
import {styles} from './style';

const tabs = [
    {key: 'wallet', labelKey: 'permissions.walletTab'},
    {key: 'physicalCard', labelKey: 'permissions.physicalTab'},
    {key: 'virtualCard', labelKey: 'permissions.virtualTab'},
] as const;

export function PermissionTabs({
                                   activeTab,
                                   handleTabPress,
                               }: {
    activeTab: PermissionArea;
    handleTabPress: (area: PermissionArea) => void;
}) {
    const t = useTranslation();

    return (
        <View style={styles.tabs}>
            {tabs.map((tab) => (
                <Pressable
                    key={tab.key}
                    accessibilityRole="tab"
                    accessibilityState={{selected: activeTab === tab.key}}
                    style={[styles.tab, activeTab === tab.key && styles.selectedTab]}
                    onPress={() => handleTabPress(tab.key)}
                >
                    <Text size="sm" weight={activeTab === tab.key ? 'bold' : 'medium'} color="ink">
                        {t(tab.labelKey)}
                    </Text>
                </Pressable>
            ))}
        </View>
    );
}
