import {useState} from 'react';
import {SvgXml} from 'react-native-svg';
import {Pressable, Text, View} from '../../../components/ui';
import {familyEmptyAssets} from '../../../components/icons';
import {styles} from './EmptyFamily.styles';
import {t} from '../../../locales';

const slides = [
    {
        key: 'journey',
        icon: 'family',
        labelKey: 'family.journeyTitle',
        descriptionKey: 'family.journeyDescription',
    },
    {
        key: 'control',
        icon: 'shield',
        labelKey: 'family.controlTitle',
        descriptionKey: 'family.controlDescription',
    },
] as const;

export function EmptyFamily() {
    const [selected, setSelected] = useState(0);
    const slide = slides[selected];
    return (
        <>
            <View style={styles.intro}>
                <SvgXml xml={familyEmptyAssets[slide.key]} width="100%" height={244}/>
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
                            <SvgXml
                                xml={
                                    item.icon === 'family'
                                        ? index === selected
                                            ? familyEmptyAssets.familyActive
                                            : familyEmptyAssets.familyInactive
                                        : index === selected
                                            ? familyEmptyAssets.shieldActive
                                            : familyEmptyAssets.shieldInactive
                                }
                                width={20}
                                height={20}
                            />
                        </Pressable>
                    ))}
                </View>
                <View style={styles.introCopy}>
                    <Text size={16} weight="bold" style={styles.title}>
                        {t(slide.labelKey)}
                    </Text>
                    <Text size={14} style={styles.description}>
                        {t(slide.descriptionKey)}
                    </Text>
                </View>
            </View>
            <Text size={12} weight="bold" style={styles.sectionTitle}>
                {t('family.title')}
            </Text>
            <View style={styles.empty}>
                <SvgXml xml={familyEmptyAssets.empty} width={180} height={180}/>
                <Text size={16} weight="bold" style={styles.emptyTitle}>
                    {t('family.emptyTitle')}
                </Text>
                <Text size={12} style={styles.emptyDescription}>
                    {t('family.emptyDescription')}
                </Text>
            </View>
        </>
    );
}
