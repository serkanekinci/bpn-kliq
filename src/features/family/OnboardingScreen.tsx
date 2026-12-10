import {useState} from 'react';
import {router} from 'expo-router';
import {SvgXml} from 'react-native-svg';
import {Screen} from '../../components/Screen';
import {Button} from '../../components/Button';
import {Icon, type IconName} from '../../components/Icon';
import {Pressable, ScrollView, Text, View} from '../../components/ui';
import {illustrations} from '../../assets/illustrations';
import onboarding from '../../data/onboarding.json';
import {theme} from '../../theme';
import {styles} from './OnboardingScreen.styles';
import {t} from '../../locales';

const artwork: Record<string, string> = {
    onboarding_family_1: illustrations.family,
    onboarding_tracking_2: illustrations.empty,
    onboarding_permissions_3: illustrations.warning,
};
const highlightIcon: Record<string, IconName> = {
    'shield-check': 'shield',
    'bell-ring': 'bell',
    sliders: 'grid',
};

export default function OnboardingScreen() {
    const [step, setStep] = useState(0);
    const slide = onboarding.slides[step];
    const isLastStep = step === onboarding.slides.length - 1;

    return (
        <Screen
            title={t('family.addMember')}
            footer={
                <Button
                    label={slide.ctaText}
                    onPress={() => {
                        if (isLastStep) router.replace('/family/add');
                        else setStep((current) => current + 1);
                    }}
                />
            }
        >
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.stepHeader}>
                    <Text size={11} weight="bold" color={theme.colors.violet}>
                        {slide.badgeText}
                    </Text>
                    <Text size={11} color={theme.colors.muted}>
                        {slide.step} / {onboarding.slides.length}
                    </Text>
                </View>
                <SvgXml
                    xml={artwork[slide.illustrationKey] ?? illustrations.family}
                    width={220}
                    height={220}
                    style={styles.illustration}
                />
                <Text size={23} weight="bold" style={styles.title}>
                    {slide.title}
                </Text>
                <Text size={15} color={theme.colors.muted} style={styles.description}>
                    {slide.description}
                </Text>
                <View style={styles.highlight}>
                    <Icon
                        name={highlightIcon[slide.highlightBox.icon] ?? 'shield'}
                        color={theme.colors.violet}
                        size={22}
                    />
                    <Text size={13} weight="medium" style={styles.highlightText}>
                        {slide.highlightBox.text}
                    </Text>
                </View>
                <View style={styles.pagination}>
                    {onboarding.slides.map((item, index) => (
                        <Pressable
                            key={item.id}
                            accessibilityRole="tab"
                            accessibilityState={{selected: index === step}}
                            accessibilityLabel={item.badgeText}
                            onPress={() => setStep(index)}
                            style={[styles.dot, index === step && styles.activeDot]}
                        />
                    ))}
                </View>
            </ScrollView>
        </Screen>
    );
}
