import {View} from 'react-native';
import {Modal} from '@/components/Modal';
import {Pressable} from '@/components/Pressable';
import {Text} from '@/components/Text';
import {useTranslation} from '@/hooks/useTranslation';
import {PHONE_COUNTRIES, type PhoneCountry} from '@/utils/phone';
import {styles} from './style';

export function CountryPicker({
                                  open,
                                  onClose,
                                  onCountryChange,
                              }: {
    open: boolean;
    onClose: () => void;
    onCountryChange: (country: PhoneCountry) => void;
}) {
    const t = useTranslation();

    return (
        <Modal visible={open} onRequestClose={onClose} animationType="slide">
            <View style={styles.scrim}>
                <Pressable
                    accessibilityLabel={t('common.cancel')}
                    style={styles.backdrop}
                    onPress={onClose}
                />
                <View style={styles.sheet}>
                    <Text size="lg" weight="bold">
                        {t('family.selectCountry')}
                    </Text>
                    {PHONE_COUNTRIES.map((item) => (
                        <Pressable
                            key={item.code}
                            style={styles.countryOption}
                            onPress={() => {
                                onCountryChange(item);
                                onClose();
                            }}
                        >
                            <Text size="xxl">{item.flag}</Text>
                            <Text style={styles.countryName}>{t(item.nameKey)}</Text>
                            <Text size="sm">{item.code}</Text>
                        </Pressable>
                    ))}
                </View>
            </View>
        </Modal>
    );
}
