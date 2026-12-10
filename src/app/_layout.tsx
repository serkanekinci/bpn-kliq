import {Stack} from 'expo-router';
import {
    Urbanist_400Regular,
    Urbanist_500Medium,
    Urbanist_600SemiBold,
    Urbanist_700Bold,
    useFonts,
} from '@expo-google-fonts/urbanist';
import {StatusBar} from 'expo-status-bar';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {AsyncState} from '../components/AsyncState';
import {t} from '../locales';

export default function RootLayout() {
    const [loaded, error] = useFonts({
        Urbanist_400Regular,
        Urbanist_500Medium,
        Urbanist_600SemiBold,
        Urbanist_700Bold,
    });
    if (error) return <AsyncState error={t('common.fontLoadError')}/>;
    if (!loaded) return <AsyncState/>;
    return (
        <SafeAreaProvider>
            <StatusBar style="dark"/>
            <Stack screenOptions={{headerShown: false}}/>
        </SafeAreaProvider>
    );
}
