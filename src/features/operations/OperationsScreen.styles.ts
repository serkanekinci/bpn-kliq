import { StyleSheet } from 'react-native';
import { theme } from '../../theme';
export const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.colors.canvas }, header: { backgroundColor: theme.colors.ink, alignItems: 'center', paddingBottom: 24 },
  list: { padding: 24, gap: 12 }, row: { backgroundColor: 'white', borderRadius: 12, minHeight: 56, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 10 },
  label: { flex: 1 }, badge: { backgroundColor: '#FFE45E', paddingHorizontal: 4, borderRadius: 3 },
});
