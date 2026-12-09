import { StyleSheet } from 'react-native';
import { theme } from '../../theme';
export const styles = StyleSheet.create({
  content: { padding: 24, gap: 20 }, intro: { backgroundColor: 'white', borderRadius: 16, padding: 24, alignItems: 'center', gap: 20 },
  text: { textAlign: 'center', lineHeight: 20 }, tabs: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: theme.colors.disabled },
  active: { backgroundColor: theme.colors.primary }, phone: { flexDirection: 'row', gap: 8 }, phoneInput: { flex: 1 },
  candidate: { padding: 16, borderRadius: 12, backgroundColor: 'white', borderWidth: 1, borderColor: theme.colors.line, gap: 6 },
  selected: { borderColor: theme.colors.primary }, error: { color: theme.colors.danger },
});
