import { Alert as NativeAlert } from 'react-native';
export const Alert = {
  alert: (...args: Parameters<typeof NativeAlert.alert>) => NativeAlert.alert(...args),
};
