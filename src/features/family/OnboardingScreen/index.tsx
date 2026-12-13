import {router} from 'expo-router';
import {useState} from 'react';
import {View} from 'react-native';
import {illustrations} from '@/assets/illustrations/illustrations';
import {Button} from '@/components/Button';
import {Icon, type IconName} from '@/components/Icon';
import {Pressable} from '@/components/Pressable';
import {Screen} from '@/components/Screen';
import {ScrollView} from '@/components/ScrollView';
import {Text} from '@/components/Text';
import {Vector} from '@/components/Vector';
import {useTranslation} from '@/hooks/useTranslation';
import onboarding from '@/mocks/fixtures/onboarding.json';
import {theme} from '@/theme';
import {styles} from './style';

const artwork: Record<string, typeof illustrations.family> = {
    onboarding_family_1: illustrations.family,
    onboarding_tracking_2: illustrations.empty,
    onboarding_permissions_3: illustrations.warning,
};
const highlightIcon: Record<string, IconName> = {
    'shield-check': 'shield',
    'bell-ring': 'bell',
    sliders: 'grid',
};

function slideKey(id: string) {
    if (id === 'slide_1' || id === 'slide_2' || id === 'slide_3') return id;
    throw new Error(`Unknown onboarding slide: ${id}`);
}

export default function OnboardingScreen() {
    const t = useTranslation();

    const [step, setStep] = useState(0);
    const slide = onboarding.slides[step];
    const key = slideKey(slide.id);
    const isLastStep = step === onboarding.slides.length - 1;

    return (
        <Screen
            title={t('family.addMember')}
            footer={
                <Button
                    label={t(`onboarding.${key}.ctaText`)}
                    onPress={() => {
                        if (isLastStep) router.replace('/family/add');
                        else setStep((current) => current + 1);
                    }}
                />
            }
        >
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.stepHeader}>
                    <Text size="xs" weight="bold" color="violet">
                        {t(`onboarding.${key}.badgeText`)}
                    </Text>
                    <Text size="xs" color="muted">
                        {slide.step} / {onboarding.slides.length}
                    </Text>
                </View>
                <Vector
                    source={artwork[slide.illustrationKey] ?? illustrations.family}
                    width={220}
                    height={220}
                    style={styles.illustration}
                />
                <Text size={23} weight="bold" style={styles.title}>
                    {t(`onboarding.${key}.title`)}
                </Text>
                <Text size={15} color="muted" style={styles.description}>
                    {t(`onboarding.${key}.description`)}
                </Text>
                <View style={styles.highlight}>
                    <Icon
                        name={highlightIcon[slide.highlightBox.icon] ?? 'shield'}
                        color={theme.colors.violet}
                        size={22}
                    />
                    <Text size={13} style={styles.highlightText}>
                        {t(`onboarding.${key}.highlight`)}
                    </Text>
                </View>
                <View style={styles.pagination}>
                    {onboarding.slides.map((item, index) => (
                        <Pressable
                            key={item.id}
                            accessibilityRole="tab"
                            accessibilityState={{selected: index === step}}
                            hitSlop={8}
                            accessibilityLabel={t(`onboarding.${slideKey(item.id)}.badgeText`)}
                            onPress={() => setStep(index)}
                            style={[styles.dot, index === step && styles.activeDot]}
                        />
                    ))}
                </View>
            </ScrollView>
        </Screen>
    );
}
