import { useState } from 'react';
import { StyleSheet, type NativeScrollEvent, type NativeSyntheticEvent, type StyleProp, type ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SvgXml } from 'react-native-svg';
import { financeIcon } from '../assets/financeIcon';
import { illustrations } from '../assets/illustrations';
import { ScrollView, View, Text, Pressable } from './ui';
import { Icon } from './Icon';
import { theme } from '../theme';
type Campaign = { id: string; category: string; title: string; description: string; colors: string[] };
export function CampaignCarousel({ items, onPress, style }: { items: Campaign[]; onPress: (item: Campaign) => void; style?: StyleProp<ViewStyle> }) {
  const [width, setWidth] = useState(0);
  const [active, setActive] = useState(0);
  const update = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (width) setActive(Math.round(event.nativeEvent.contentOffset.x / width));
  };
  return <View style={style} onLayout={event => setWidth(event.nativeEvent.layout.width)}>
    <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false} onMomentumScrollEnd={update}>
      {items.map(item => <View key={item.id} style={{ width, paddingHorizontal: 24 }}>
        <Pressable accessibilityLabel={item.title} onPress={() => onPress(item)}>
          <LinearGradient colors={item.colors as [string, string, ...string[]]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.card}>
            <SvgXml xml={illustrations.family} width={114} height={114} style={styles.illustration} />
            <View style={styles.copy}>
              <View style={styles.category}>
                <SvgXml xml={financeIcon} width={16} height={16} />
                <Text weight="regular" size={10} color="white" style={styles.categoryText}>{item.category}</Text>
              </View>
              <Text weight="bold" size={14} color="white" style={styles.title}>{item.title}</Text>
              <Text weight="regular" size={10} color="white" style={styles.description}>{item.description}</Text>
            </View>
            <View style={styles.arrow}><Icon name="arrow" size={18} /></View>
          </LinearGradient>
        </Pressable>
      </View>)}
    </ScrollView>
    <View style={styles.pagination}>{items.map((item, index) => <View key={item.id} accessibilityLabel={index === active ? 'Seçili slayt' : undefined} style={[styles.dot, index === active && styles.active]} />)}</View>
  </View>;
}
const styles = StyleSheet.create({
  card: { height: 114, borderRadius: 12, overflow: 'hidden' },
  illustration: { position: 'absolute', left: 0, bottom: 0 },
  copy: { marginLeft: 126, paddingTop: 14, paddingRight: 10 },
  category: { flexDirection: 'row', alignItems: 'center', gap: 4, height: 16 },
  categoryText: { letterSpacing: 0.2 },
  title: { letterSpacing: 0.2, marginTop: 10, lineHeight: 17 }, description: { letterSpacing: 0.2, marginTop: 7, lineHeight: 12 },
  arrow: { position: 'absolute', right: 12, top: 12, borderRadius: 20, backgroundColor: theme.colors.mint, padding: 2 },
  pagination: { flexDirection: 'row', gap: 8, justifyContent: 'center', marginTop: 8 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: theme.colors.disabled }, active: { backgroundColor: theme.colors.primary },
});
