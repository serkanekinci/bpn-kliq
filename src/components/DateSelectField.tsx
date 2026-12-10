import {useState} from 'react';
import {Platform} from 'react-native';
import DateTimePicker, {type DateTimePickerEvent} from '@react-native-community/datetimepicker';
import {Icon} from './Icon';
import {Modal, Pressable, Text, View} from './ui';
import {theme} from '../theme';
import {styles} from './DateSelectField.styles';
import {t} from '../locales';

type Props = {
    label: string;
    value: string;
    onChange: (value: string) => void;
    minimumDate?: Date;
    maximumDate?: Date;
};

const parseDay = (value: string) => {
    const [year, month, day] = value.split('-').map(Number);
    return new Date(year, month - 1, day);
};
const formatDay = (date: Date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
const displayDay = (value: string) => {
    const [year, month, day] = value.split('-');
    return `${day}.${month}.${year}`;
};
const clampDate = (date: Date, minimumDate?: Date, maximumDate?: Date) => {
    if (minimumDate && date < minimumDate) return minimumDate;
    if (maximumDate && date > maximumDate) return maximumDate;
    return date;
};

export function DateSelectField({label, value, onChange, minimumDate, maximumDate}: Props) {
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
                accessibilityRole="button"
                accessibilityLabel={`${label} seç`}
                style={[styles.field, value && styles.filled]}
                onPress={open}
            >
                {value && (
                    <Text pointerEvents="none" style={styles.label}>
                        {label}
                    </Text>
                )}
                <Text size={16} color={value ? theme.colors.ink : theme.colors.subtle}>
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
                            <Pressable accessibilityRole="button" style={styles.done} onPress={commit}>
                                <Text size={16} weight="bold" color={theme.colors.ink}>
                                    {t('common.done')}
                                </Text>
                            </Pressable>
                            <DateTimePicker
                                value={draftDate}
                                mode="date"
                                display="spinner"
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
