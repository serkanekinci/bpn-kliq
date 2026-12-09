import { StyleSheet } from 'react-native';
import { theme } from '../../theme';
export const styles = StyleSheet.create({
  content: { padding: 24, gap: 20 }, tabs: { flexDirection: 'row', backgroundColor: theme.colors.primary, borderRadius: 16, padding: 3 },
  tab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 12 }, active: { backgroundColor: 'white' },
  group: { borderRadius: 16, padding: 16, backgroundColor: 'white', gap: 16 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  label: { flex: 1 }, note: { lineHeight: 16, marginTop: 4 }, limit: { marginTop: 8 },
  card: { backgroundColor: 'white', borderRadius: 12, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12 },
  cardIcon: { width: 28, height: 42, backgroundColor: theme.colors.primary, borderRadius: 4 },
  cardCopy: { flex: 1, gap: 6 }, badge: { borderRadius: 12, paddingVertical: 3, paddingHorizontal: 10, backgroundColor: theme.colors.violet },
  toast: { padding: 16, backgroundColor: theme.colors.mint, borderRadius: 12, gap: 4 }, error: { color: theme.colors.danger },
});
