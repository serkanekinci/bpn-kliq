import { StyleSheet } from 'react-native';
import { theme } from '../../theme';
export const styles = StyleSheet.create({
  content: { padding: 24, gap: 16 }, row: { padding: 16, backgroundColor: 'white', borderRadius: 14, flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: theme.colors.mint, justifyContent: 'center', alignItems: 'center' },
  copy: { flex: 1, gap: 4 }, empty: { alignItems: 'center', backgroundColor: 'white', padding: 24, borderRadius: 16, gap: 20 },
});
