import { StyleSheet } from 'react-native';
import { theme } from '../../theme';
export const styles = StyleSheet.create({
  content: { padding: 24, gap: 12 }, filters: { gap: 12, marginBottom: 8 }, dates: { flexDirection: 'row', gap: 8 }, date: { flex: 1 },
  select: { borderWidth: 1, borderColor: theme.colors.subtle, borderRadius: 10, backgroundColor: 'white', padding: 16, flexDirection: 'row', justifyContent: 'space-between' },
  row: { backgroundColor: 'white', borderRadius: 16, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 80 },
  icon: { width: 40, height: 40, borderRadius: 20, backgroundColor: theme.colors.soft, alignItems: 'center', justifyContent: 'center' },
  copy: { flex: 1, gap: 4 }, amount: { alignItems: 'flex-end', gap: 6, maxWidth: 105 },
  empty: { backgroundColor: 'white', borderRadius: 16, padding: 24, alignItems: 'center', gap: 20, marginTop: 24 },
  center: { textAlign: 'center' }, scrim: { flex: 1, backgroundColor: '#222B4566', justifyContent: 'flex-end' },
  sheet: { padding: 24, paddingBottom: 40, backgroundColor: theme.colors.white, borderTopLeftRadius: 20, borderTopRightRadius: 20, gap: 8 },
  option: { padding: 16, borderRadius: 10 }, selected: { backgroundColor: '#EAF9F1' }, error: { color: theme.colors.danger },
});
