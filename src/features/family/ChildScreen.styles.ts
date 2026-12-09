import { StyleSheet } from 'react-native';
import { theme } from '../../theme';
export const styles = StyleSheet.create({
  content: { paddingHorizontal: 24, paddingTop: 12, paddingBottom: 24, gap: 24 },
  accountCard: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 12, shadowColor: '#222B45', shadowOpacity: 0.06, shadowRadius: 7, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  mintPanel: { minHeight: 72, borderRadius: 8, backgroundColor: '#EAF8F1', paddingHorizontal: 12, paddingVertical: 9, flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatarWrap: { width: 52, height: 52, alignItems: 'center', justifyContent: 'center' },
  avatar: { width: 46, height: 46, borderRadius: 23, backgroundColor: '#E2E7E5', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  avatarBadge: { position: 'absolute', right: 0, bottom: 0, width: 17, height: 17, borderRadius: 9, backgroundColor: '#40FFB4', borderWidth: 1, borderColor: 'white', alignItems: 'center', justifyContent: 'center' },
  accountCopy: { flex: 1, gap: 4 }, label: { color: theme.colors.ink, marginBottom: 8 },
  group: { backgroundColor: '#FFFFFF', borderRadius: 12, paddingHorizontal: 16, overflow: 'hidden', shadowColor: '#222B45', shadowOpacity: 0.05, shadowRadius: 7, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  row: { minHeight: 42, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, backgroundColor: '#FFFFFF' }, rowLabel: { flex: 1 },
  financialRow: { minHeight: 48 },
  closeButton: { minHeight: 52, borderRadius: 12, backgroundColor: 'transparent', borderColor: '#FF5B66', borderWidth: 1 },
  closeButtonText: { fontSize: 16, color: '#FF5B66' },
});
