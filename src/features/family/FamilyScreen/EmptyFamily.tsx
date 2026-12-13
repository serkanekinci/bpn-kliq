import {useState} from 'react';
import {View} from 'react-native';
import {familyEmptyAssets} from '@/assets';
import {Pressable} from '@/components/Pressable';
import {Text} from '@/components/Text';
import {Vector} from '@/components/Vector';
import {useTranslation} from '@/hooks/useTranslation';
import {styles} from './style';

const slides = [
    {
        key: 'journey',
        active: 'familyActive',
        inactive: 'familyInactive',
        labelKey: 'family.journeyTitle',
        descriptionKey: 'family.journeyDescription',
    },
    {
        key: 'control',
        active: 'shieldActive',
        inactive: 'shieldInactive',
        labelKey: 'family.controlTitle',
        descriptionKey: 'family.controlDescription',
    },
] as const;

export function EmptyFamily() {
    const t = useTranslation();

    const [selected, setSelected] = useState(0);
    const slide = slides[selected];
    return (
        <>
            <View style={styles.intro}>
                <Vector source={familyEmptyAssets[slide.key]} width="100%" height={244}/>
                <View style={styles.tabs} accessibilityRole="tablist">
                    {slides.map((item, index) => (
                        <Pressable
                            key={item.key}
                            accessibilityRole="tab"
                            accessibilityLabel={t(item.labelKey)}
                            accessibilityState={{selected: index === selected}}
                            onPress={() => setSelected(index)}
                            style={[styles.tab, index === selected && styles.selectedTab]}
                            hitSlop={{top: 4, bottom: 4}}
                        >
                            <Vector
                                source={familyEmptyAssets[index === selected ? item.active : item.inactive]}
                                width={20}
                                height={20}
                            />
                        </Pressable>
                    ))}
                </View>
                <View style={styles.introCopy}>
                    <Text size="lg" weight="bold" style={styles.title}>
                        {t(slide.labelKey)}
                    </Text>
                    <Text style={styles.description}>{t(slide.descriptionKey)}</Text>
                </View>
            </View>
            <Text size="sm" weight="bold" style={styles.sectionTitle}>
                {t('family.title')}
            </Text>
            <View style={styles.empty}>
                <Vector source={familyEmptyAssets.empty} width={180} height={180}/>
                <Text size="lg" weight="bold" style={styles.emptyTitle}>
                    {t('family.emptyTitle')}
                </Text>
                <Text size="sm" style={styles.emptyDescription}>
                    {t('family.emptyDescription')}
                </Text>
            </View>
        </>
    );
}
