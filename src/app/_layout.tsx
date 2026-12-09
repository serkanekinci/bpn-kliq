import { Stack } from 'expo-router';
import { useFonts, Urbanist_400Regular, Urbanist_500Medium, Urbanist_600SemiBold, Urbanist_700Bold } from '@expo-google-fonts/urbanist';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AsyncState } from '../components/AsyncState';
export default function RootLayout() {
  const [loaded, error] = useFonts({ Urbanist_400Regular, Urbanist_500Medium, Urbanist_600SemiBold, Urbanist_700Bold });
  if (error) return <AsyncState error="Yazı tipi yüklenemedi. Uygulamayı yeniden açın." />;
  if (!loaded) return <AsyncState />;
  return <SafeAreaProvider><StatusBar style="dark" /><Stack screenOptions={{ headerShown: false }} /></SafeAreaProvider>;
}
