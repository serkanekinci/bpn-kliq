import {LinearGradient} from 'expo-linear-gradient';
import {useState} from 'react';
import {type NativeScrollEvent, type NativeSyntheticEvent, type StyleProp, View, type ViewStyle,} from 'react-native';
import {financeIcon} from '@/assets';
import {illustrations} from '@/assets/illustrations/illustrations';
import {Icon} from '@/components/Icon';
import {Pressable} from '@/components/Pressable';
import {ScrollView} from '@/components/ScrollView';
import {Text} from '@/components/Text';
import {Vector} from '@/components/Vector';
import {useTranslation} from '@/hooks/useTranslation';
import type {Campaign} from '@/types/campaign';
import {styles} from './style';

export function CampaignCarousel({
                                     items,
                                     onPress,
                                     style,
                                 }: {
    items: Campaign[];
    onPress: (item: Campaign) => void;
    style?: StyleProp<ViewStyle>;
}) {
    const t = useTranslation();

    const [width, setWidth] = useState(0);
    const [active, setActive] = useState(0);
    const update = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        if (width) setActive(Math.round(event.nativeEvent.contentOffset.x / width));
    };

    return (
        <View style={style} onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
            <ScrollView
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onMomentumScrollEnd={update}
            >
                {items.map((item) => (
                    <View key={item.id} style={[styles.slide, {width}]}>
                        <Pressable accessibilityLabel={t(item.titleKey)} onPress={() => onPress(item)}>
                            <LinearGradient
                                colors={item.colors}
                                start={{x: 0, y: 0}}
                                end={{x: 1, y: 1}}
                                style={styles.card}
                            >
                                <Vector
                                    source={illustrations.family}
                                    width={114}
                                    height={114}
                                    style={styles.illustration}
                                />
                                <View style={styles.copy}>
                                    <View style={styles.category}>
                                        <Vector source={financeIcon} width={16} height={16}/>
                                        <Text size="xxs" weight="regular" color="white" style={styles.categoryText}>
                                            {t(item.categoryKey)}
                                        </Text>
                                    </View>
                                    <Text weight="bold" color="white" style={styles.title}>
                                        {t(item.titleKey)}
                                    </Text>
                                    <Text size="xxs" weight="regular" color="white" style={styles.description}>
                                        {t(item.descriptionKey)}
                                    </Text>
                                </View>
                                <View style={styles.arrow}>
                                    <Icon name="arrow" size={18}/>
                                </View>
                            </LinearGradient>
                        </Pressable>
                    </View>
                ))}
            </ScrollView>
            <View style={styles.pagination}>
                {items.map((item, index) => (
                    <View
                        key={item.id}
                        accessibilityLabel={index === active ? t('common.selectedSlide') : undefined}
                        style={[styles.dot, index === active && styles.active]}
                    />
                ))}
            </View>
        </View>
    );
}
