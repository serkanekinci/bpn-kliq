import { ActivityIndicator as NativeActivityIndicator, type ActivityIndicatorProps } from 'react-native';
import { theme } from '../../theme';
export function ActivityIndicator(props: ActivityIndicatorProps) {
  return <NativeActivityIndicator color={theme.colors.primary} {...props} />;
}
