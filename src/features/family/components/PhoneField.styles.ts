import { StyleSheet } from 'react-native';
import { theme } from '../../../theme';
export const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  countryField: { width: 119, height: 51, borderWidth: 1, borderColor: '#9095A2', borderRadius: 12, backgroundColor: '#FFFFFF', justifyContent: 'center' },
  countryLabel: { position: 'absolute', zIndex: 1, left: 8, top: -7, backgroundColor: '#FFFFFF', paddingHorizontal: 4, color: theme.colors.ink, fontSize: 10, fontFamily: theme.fonts.medium },
  countryButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', gap: 8, height: '100%', paddingHorizontal: 15, paddingTop: 2 },
  countryChevron: { marginLeft: 12 },
  phoneField: { flex: 1, height: 51, borderWidth: 1, borderColor: '#9095A2', borderRadius: 12, backgroundColor: '#FFFFFF', justifyContent: 'center' },
  invalid: { borderColor: theme.colors.danger, borderWidth: 1.5 },
  phoneInput: { minHeight: 49, borderWidth: 0, paddingHorizontal: 15, fontSize: 16, fontFamily: theme.fonts.medium },
  scrim: { flex: 1, justifyContent: 'flex-end', backgroundColor: '#222B4566' },
  sheet: { backgroundColor: '#FFFFFF', paddingHorizontal: 24, paddingTop: 22, paddingBottom: 42, borderTopLeftRadius: 18, borderTopRightRadius: 18, gap: 12 },
  countryOption: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 12 },
  countryName: { flex: 1, fontFamily: theme.fonts.medium, color: theme.colors.ink },
});
