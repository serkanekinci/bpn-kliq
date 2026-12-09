import { useState } from 'react';
import { SvgXml } from 'react-native-svg';
import { View, Text, Pressable } from '../../../components/ui';
import { familyEmptyAssets } from '../../../assets/familyEmpty';
import { styles } from './EmptyFamily.styles';

const slides = [
  { key: 'journey', icon: 'family', label: 'Çocuğunun Kliq Yolculuğu Başlasın', description: 'Harçlığını yönetmeyi, para biriktirmeyi ve sorumlu harcama yapabilmeyi güvenli şekilde öğrenmesine yardımcı ol.' },
  { key: 'control', icon: 'shield', label: 'Kontrol Sende, Deneyim Çocuğunda', description: 'Çocuğun harcama yaparken sen de hesabını kolayca yönet ve güvenle harcama yapabildiğini takip et.' },
] as const;

export function EmptyFamily() {
  const [selected, setSelected] = useState(0);
  const slide = slides[selected];
  return <>
    <View style={styles.intro}>
      <SvgXml xml={familyEmptyAssets[slide.key]} width="100%" height={244} />
      <View style={styles.tabs} accessibilityRole="tablist">
        {slides.map((item, index) => <Pressable key={item.key} accessibilityRole="tab" accessibilityLabel={item.label}
          accessibilityState={{ selected: index === selected }} onPress={() => setSelected(index)}
          style={[styles.tab, index === selected && styles.selectedTab]} hitSlop={{ top: 4, bottom: 4 }}>
          <SvgXml xml={(item.icon === 'family'
            ? (index === selected ? familyEmptyAssets.familyActive : familyEmptyAssets.familyInactive)
            : (index === selected ? familyEmptyAssets.shieldActive : familyEmptyAssets.shieldInactive))} width={20} height={20} />
        </Pressable>)}
      </View>
      <View style={styles.introCopy}>
        <Text size={16} weight="bold" style={styles.title}>{slide.label}</Text>
        <Text size={14} style={styles.description}>{slide.description}</Text>
      </View>
    </View>
    <Text size={12} weight="bold" style={styles.sectionTitle}>Kliq Ailem</Text>
    <View style={styles.empty}>
      <SvgXml xml={familyEmptyAssets.empty} width={180} height={180} />
      <Text size={16} weight="bold" style={styles.emptyTitle}>Henüz Aile Üyesi Eklemedin</Text>
      <Text size={12} style={styles.emptyDescription}>Velisi/vasisi olduğun 18 yaşından küçük{ '\n' }Kliq Ailem üyeleri burada listelenecek.</Text>
    </View>
  </>;
}
