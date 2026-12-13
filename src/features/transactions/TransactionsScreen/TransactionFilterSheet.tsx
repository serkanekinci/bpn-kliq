import {useState} from 'react';
import {View} from 'react-native';
import {Modal} from '@/components/Modal';
import {Pressable} from '@/components/Pressable';
import {ScrollView} from '@/components/ScrollView';
import {Text} from '@/components/Text';
import {useTranslation} from '@/hooks/useTranslation';
import {type FilterKey, filters} from '@/utils/transactionFilters';
import {styles} from './style';

const ITEM_HEIGHT = styles.wheelItem.height;

export function TransactionFilterSheet({
                                           value,
                                           onClose,
                                           onChoose,
                                       }: {
    value?: FilterKey;
    onClose: () => void;
    onChoose: (key: FilterKey) => void;
}) {
    const t = useTranslation();

    const [draftFilter, setDraftFilter] = useState<FilterKey>(value ?? 'ALL');
    return (
        <Modal visible onRequestClose={onClose} animationType="slide">
            <View style={styles.pickerRoot}>
                <Pressable
                    accessibilityLabel={t('transactions.closeTypePicker')}
                    style={styles.pickerBackdrop}
                    onPress={onClose}
                />
                <View style={styles.pickerPanel}>
                    <Pressable style={styles.pickerDone} onPress={() => onChoose(draftFilter)}>
                        <Text size="lg" weight="bold">
                            {t('common.done')}
                        </Text>
                    </Pressable>
                    <View style={styles.wheelWrap}>
                        <ScrollView
                            key={draftFilter}
                            contentOffset={{
                                x: 0,
                                y: filters.findIndex((item) => item.key === draftFilter) * ITEM_HEIGHT,
                            }}
                            contentContainerStyle={styles.wheelContent}
                            snapToInterval={ITEM_HEIGHT}
                            decelerationRate="fast"
                            showsVerticalScrollIndicator={false}
                            onMomentumScrollEnd={(event) => {
                                const index = Math.min(
                                    filters.length - 1,
                                    Math.max(0, Math.round(event.nativeEvent.contentOffset.y / ITEM_HEIGHT)),
                                );
                                setDraftFilter(filters[index]?.key ?? 'ALL');
                            }}
                        >
                            {filters.map((item) => (
                                <Pressable
                                    key={item.key}
                                    accessibilityState={{selected: item.key === draftFilter}}
                                    style={styles.wheelItem}
                                    onPress={() => {
                                        setDraftFilter(item.key);
                                    }}
                                >
                                    <Text
                                        size={item.key === draftFilter ? 'xxl' : 'md'}
                                        weight={item.key === draftFilter ? 'bold' : 'regular'}
                                        color={item.key === draftFilter ? 'ink' : 'wheelInactive'}
                                    >
                                        {t(item.labelKey)}
                                    </Text>
                                </Pressable>
                            ))}
                        </ScrollView>
                        <View pointerEvents="none" style={styles.wheelSelection}/>
                    </View>
                </View>
            </View>
        </Modal>
    );
}
