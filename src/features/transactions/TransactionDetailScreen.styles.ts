import { StyleSheet } from 'react-native';
import { theme } from '../../theme';
export const styles = StyleSheet.create({
  content: { paddingHorizontal: 24, paddingTop: 12, paddingBottom: 18, gap: 12 },
  summary: { backgroundColor: '#FFF1F3', paddingHorizontal: 16, paddingVertical: 14, borderRadius: 12, gap: 5 },
  details: { backgroundColor: 'white', paddingHorizontal: 14, paddingVertical: 5, borderRadius: 12, gap: 0 },
  row: { minHeight: 34, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingVertical: 6, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#ECECF1' }, label: { width: '44%' }, value: { flex: 1, textAlign: 'right', color: theme.colors.ink },
  total: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#E5E5EA', paddingTop: 10, paddingHorizontal: 2 },
  brandFooter: { minHeight: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 2 },
  kliqLogo: { borderLeftWidth: 3, borderLeftColor: theme.colors.primary, paddingLeft: 5 }, fastLogo: { alignItems: 'flex-end' }, legal: { maxWidth: 170, textAlign: 'right' },
});
