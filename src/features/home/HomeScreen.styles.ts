import { StyleSheet } from 'react-native';
import { theme } from '../../theme';
export const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.colors.canvas },
  header: { height: 239, paddingHorizontal: 16, backgroundColor: theme.colors.ink },
  account: { marginTop: 16, gap: 10 }, line: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  accountText: { color: 'white' }, tools: { position: 'absolute', right: 16, top: 24, flexDirection: 'row', alignItems: 'center', gap: 24 },
  avatar: { width: 32, height: 32, borderRadius: 16, backgroundColor: theme.colors.mint, borderWidth: 1.5, borderColor: 'white', alignItems: 'center', justifyContent: 'center' },
  balanceLabel: { marginTop: 36 }, balance: { marginTop: 18, fontSize: 40, lineHeight: 48, letterSpacing: -0.8 },
  actions: { position: 'absolute', left: 29, right: 29, bottom: -28, flexDirection: 'row', justifyContent: 'space-between' },
  action: { width: 64, height: 64, backgroundColor: theme.colors.mint, borderRadius: 12, alignItems: 'center', justifyContent: 'center', gap: 5 },
  carousel: { marginTop: 52 }, section: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 26, marginHorizontal: 16, marginBottom: 20 },
  sectionLink: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  transactions: { paddingHorizontal: 24, gap: 12, paddingBottom: 12 },
  transaction: { height: 80, borderRadius: 16, backgroundColor: 'white', padding: 12, flexDirection: 'row', alignItems: 'center', gap: 8 },
  transactionIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: theme.colors.soft, alignItems: 'center', justifyContent: 'center' },
  transactionCopy: { flex: 1, gap: 4 }, transactionAmount: { alignItems: 'flex-end', gap: 4 },
});
