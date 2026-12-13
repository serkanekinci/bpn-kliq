import {View} from 'react-native';
import {Text} from '@/components/Text';
import {definitions} from '@/constants/permissions';
import {useTranslation} from '@/hooks/useTranslation';
import type {Permission, PermissionArea, PermissionSettings} from '@/types/permissions';
import {PermissionRow} from './PermissionRow';
import {styles} from './style';

const titles = {
    wallet: 'permissions.walletTitle',
    physicalCard: 'permissions.physicalUsage',
    virtualCard: 'permissions.virtualUsage',
} as const;

type Props = {
    area: PermissionArea;
    enabled: PermissionSettings['enabled'];
    disabled: boolean;
    onToggle: (permission: Permission, enabled: boolean) => void;
};

export function PermissionList({area, enabled, disabled, onToggle}: Props) {
    const t = useTranslation();

    return (
        <View style={styles.section}>
            <Text size={13} weight="bold">
                {t(titles[area])}
            </Text>
            <View style={styles.settingCard}>
                {definitions[area].map((permission, index) => (
                    <PermissionRow
                        key={permission.id}
                        title={t(`permissionCopy.${permission.id}.title`)}
                        description={t(`permissionCopy.${permission.id}.description`)}
                        value={enabled[permission.id]}
                        disabled={disabled || (!!permission.dependsOn && !enabled[permission.dependsOn])}
                        isLast={index === definitions[area].length - 1}
                        onChange={(enabled) => onToggle(permission, enabled)}
                    />
                ))}
            </View>
        </View>
    );
}
