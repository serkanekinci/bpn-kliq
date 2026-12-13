import {View} from 'react-native';
import {Switch} from '@/components/Switch';
import {Text} from '@/components/Text';
import {styles} from './style';

export function PermissionRow({
                                  title,
                                  description,
                                  value,
                                  onChange,
                                  disabled = false,
                                  isLast = false,
                              }: {
    title: string;
    description?: string;
    value: boolean;
    onChange: (value: boolean) => void;
    disabled?: boolean;
    isLast?: boolean;
}) {
    return (
        <View style={[styles.permissionRow, isLast && styles.permissionRowLast]}>
            <View style={styles.permissionCopy}>
                <Text size={13}>{title}</Text>
                {!!description && (
                    <Text size="xxs" color="muted">
                        {description}
                    </Text>
                )}
            </View>
            <Switch
                accessibilityLabel={title}
                value={value}
                disabled={disabled}
                onValueChange={onChange}
                style={styles.switch}
            />
        </View>
    );
}
