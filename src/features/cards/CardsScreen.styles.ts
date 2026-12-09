import { StyleSheet } from 'react-native';
import { theme } from '../../theme';
export const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.colors.canvas, padding: 24 },
  title: { marginVertical: 24 }, card: { padding: 24, backgroundColor: theme.colors.ink, borderRadius: 20, gap: 28 },
});
