import { StyleSheet } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { illustrations } from '../assets/illustrations';
import { Modal, View, Text } from './ui';
import { Button } from './Button';
import { theme } from '../theme';
type Props = { visible: boolean; title: string; message: string; onClose: () => void;
  primaryLabel?: string; onPrimary?: () => void; secondaryLabel?: string; onSecondary?: () => void; secondaryLoading?: boolean; status?: 'success' | 'warning' | 'info' };
export function Dialog({ visible, title, message, onClose, primaryLabel = 'Tamam', onPrimary = onClose, secondaryLabel, onSecondary, secondaryLoading, status = 'warning' }: Props) {
  return <Modal visible={visible} onRequestClose={onClose}>
    <View style={styles.scrim}><View accessibilityViewIsModal style={styles.card}>
      {status === 'success' ? <View style={styles.successMark}><Text size={34} weight="bold" color="#FFFFFF">✓</Text></View> : <SvgXml xml={status === 'info' ? illustrations.family : illustrations.warning} width={"auto"} height={144} />}
      <Text weight="bold" size={18} style={styles.center}>{title}</Text>
      <Text color={theme.colors.muted} style={styles.center}>{message}</Text>
      <Button label={primaryLabel} onPress={onPrimary} />
      {secondaryLabel && <Button label={secondaryLabel} variant="outline" loading={secondaryLoading} onPress={onSecondary ?? onClose} />}
    </View></View>
  </Modal>;
}
const styles = StyleSheet.create({
  scrim: { flex: 1, backgroundColor: '#222B45AA', justifyContent: 'center', padding: 24 },
  card: { backgroundColor: theme.colors.white, padding: 24, borderRadius: 16, gap: 20 },
  successMark: { width: 76, height: 76, borderRadius: 38, backgroundColor: theme.colors.primary, alignSelf: 'center', justifyContent: 'center', alignItems: 'center' },
  center: { textAlign: 'center' },
});
