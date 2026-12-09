import { StyleSheet } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { illustrations } from '../assets/illustrations';
import { Modal, View, Text } from './ui';
import { Button } from './Button';
import { theme } from '../theme';
type Props = { visible: boolean; title: string; message: string; onClose: () => void;
  primaryLabel?: string; onPrimary?: () => void; secondaryLabel?: string };
export function Dialog({ visible, title, message, onClose, primaryLabel = 'Tamam', onPrimary = onClose, secondaryLabel }: Props) {
  return <Modal visible={visible} onRequestClose={onClose}>
    <View style={styles.scrim}><View accessibilityViewIsModal style={styles.card}>
      <SvgXml xml={illustrations.warning} width={168} height={144} />
      <Text weight="bold" size={18} style={styles.center}>{title}</Text>
      <Text color={theme.colors.muted} style={styles.center}>{message}</Text>
      <Button label={primaryLabel} onPress={onPrimary} />
      {secondaryLabel && <Button label={secondaryLabel} variant="outline" onPress={onClose} />}
    </View></View>
  </Modal>;
}
const styles = StyleSheet.create({
  scrim: { flex: 1, backgroundColor: '#222B45AA', justifyContent: 'center', padding: 24 },
  card: { backgroundColor: theme.colors.white, padding: 24, borderRadius: 16, gap: 20 },
  center: { textAlign: 'center' },
});
