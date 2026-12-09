import { StyleSheet } from 'react-native';
import { theme } from '../../theme';
export const styles = StyleSheet.create({
  content: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 12, paddingBottom: 24, gap: 12 }, filters: { gap: 16, marginBottom: 4 }, dates: { flexDirection: 'row', gap: 14 },
  select: { position: 'relative', borderWidth: 1, borderColor: '#9095A2', borderRadius: 12, backgroundColor: 'white', minHeight: 52, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  selectFilled: { borderColor: theme.colors.ink },
  selectLabel: { position: 'absolute', zIndex: 1, left: 11, top: -8, paddingHorizontal: 4, backgroundColor: theme.colors.canvas, color: theme.colors.ink, fontSize: 12, fontFamily: theme.fonts.medium },
  row: { backgroundColor: 'white', borderRadius: 18, paddingHorizontal: 12, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 80, shadowColor: '#222B45', shadowOpacity: .05, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 1 },
  icon: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' }, copy: { flex: 1, gap: 3 }, amount: { alignItems: 'flex-end', gap: 5, maxWidth: 150 },
  empty: { flex: 1, backgroundColor: 'white', borderRadius: 10, padding: 20, alignItems: 'center', justifyContent: 'center', gap: 13, marginTop: 16 }, center: { textAlign: 'center' },
  pickerRoot: { flex: 1, justifyContent: 'flex-end' },
  pickerBackdrop: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: '#222B4566' },
  pickerPanel: { backgroundColor: '#B0F1DC' },
  pickerDone: { height: 48, paddingHorizontal: 16, backgroundColor: '#7DE8C2', alignItems: 'flex-end', justifyContent: 'center' },
  wheelWrap: { height: 210, position: 'relative' },
  wheelContent: { paddingVertical: 84 },
  wheelItem: { height: 42, alignItems: 'center', justifyContent: 'center' },
  wheelSelection: { position: 'absolute', top: 84, left: 20, right: 20, height: 42, borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#929AA9' },
  error: { color: theme.colors.danger, fontSize: 10 },
});
