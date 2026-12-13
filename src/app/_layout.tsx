import {Urbanist_400Regular} from '@expo-google-fonts/urbanist/400Regular';
import {Urbanist_500Medium} from '@expo-google-fonts/urbanist/500Medium';
import {Urbanist_600SemiBold} from '@expo-google-fonts/urbanist/600SemiBold';
import {Urbanist_700Bold} from '@expo-google-fonts/urbanist/700Bold';
import {useFonts} from 'expo-font';
import {Stack} from 'expo-router';
import {StatusBar} from 'expo-status-bar';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {AsyncState} from '@/components/AsyncState';
import {useTranslation} from '@/hooks/useTranslation';

export default function RootLayout() {
    const t = useTranslation();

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
