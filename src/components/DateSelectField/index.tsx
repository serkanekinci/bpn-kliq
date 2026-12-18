import DateTimePicker, {type DateTimePickerEvent} from '@react-native-community/datetimepicker';
import {useState} from 'react';
import {Platform, View} from 'react-native';
import {Icon} from '@/components/Icon';
import {Modal} from '@/components/Modal';
import {Pressable} from '@/components/Pressable';
import {Text} from '@/components/Text';
import {useTranslation} from '@/hooks/useTranslation';
import {getLocale} from '@/locales';
import {theme} from '@/theme';
import {clampDate, displayDay, formatDay, parseDay} from '@/utils/date';
import {styles} from './style';

type Props = {
    label: string;
    value: string;
    onChange: (value: string) => void;
    minimumDate?: Date;
    maximumDate?: Date;
};

export function DateSelectField({label, value, onChange, minimumDate, maximumDate}: Props) {
    const t = useTranslation();
    const pickerLocale = getLocale() === 'tr' ? 'tr-TR' : 'en-US';

    const [visible, setVisible] = useState(false);
    const [draftDate, setDraftDate] = useState(() => (value ? parseDay(value) : new Date()));
    const open = () => {
        setDraftDate(clampDate(value ? parseDay(value) : new Date(), minimumDate, maximumDate));
        setVisible(true);
    };
    const onAndroidChange = (event: DateTimePickerEvent, selected?: Date) => {
        setVisible(false);
        if (event.type === 'set' && selected) onChange(formatDay(selected));
    };
    const commit = () => {
        onChange(formatDay(clampDate(draftDate, minimumDate, maximumDate)));
        setVisible(false);
    };

    return (
        <>
            <Pressable
                accessibilityLabel={t('common.selectDate', {label})}
                style={[styles.field, value && styles.filled]}
                onPress={open}
            >
                {value && (
                    <Text pointerEvents="none" style={styles.label}>
                        {label}
                    </Text>
                )}
                <Text size="lg" style={styles.value} color={value ? 'ink' : 'subtle'}>
                    {value ? displayDay(value) : label}
                </Text>
                <Icon name="chevronDown" size={18} color={value ? theme.colors.ink : theme.colors.subtle}/>
            </Pressable>
            {Platform.OS === 'ios' ? (
                <Modal
                    visible={visible}
                    transparent
                    animationType="slide"
                    onRequestClose={() => setVisible(false)}
                >
                    <View style={styles.modalRoot}>
                        <Pressable
                            accessibilityLabel={t('common.closeDatePicker')}
                            style={styles.backdrop}
                            onPress={() => setVisible(false)}
                        />
                        <View style={styles.sheet}>
                            <Pressable style={styles.done} onPress={commit}>
                                <Text size="lg" weight="bold" color="ink">
                                    {t('common.done')}
                                </Text>
                            </Pressable>
                            <DateTimePicker
                                key={pickerLocale}
                                value={draftDate}
                                mode="date"
                                display="spinner"
                                locale={pickerLocale}
                                minimumDate={minimumDate}
                                maximumDate={maximumDate}
                                onChange={(_, selected) => {
                                    if (selected) setDraftDate(selected);
                                }}
                            />
                        </View>
                    </View>
                </Modal>
            ) : (
                visible && (
                    <DateTimePicker
                        value={draftDate}
                        mode="date"
                        display="default"
                        minimumDate={minimumDate}
                        maximumDate={maximumDate}
                        onChange={onAndroidChange}
                    />
                )
            )}
        </>
    );
}
