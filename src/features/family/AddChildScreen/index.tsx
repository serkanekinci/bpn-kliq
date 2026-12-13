import {router} from 'expo-router';
import {Button} from '@/components/Button';
import {IdentityField} from '@/components/IdentityField';
import {PhoneField} from '@/components/PhoneField';
import {Screen} from '@/components/Screen';
import {ScrollView} from '@/components/ScrollView';
import {Text} from '@/components/Text';
import {useAddChild} from '@/hooks/useAddChild';
import {useTranslation} from '@/hooks/useTranslation';
import {InviteDialog} from './InviteDialog';
import {styles} from './style';

export default function AddChildScreen() {
    const t = useTranslation();

    const {
        country,
        phone,
        identityNumber,
        phoneInvalid,
        identityInvalid,
        setPhone,
        selectCountry,
        setIdentityNumber,
        submit,
        ready,
        result,
        clearResult,
        error,
        loading,
    } = useAddChild();
    return (
        <Screen
            title={t('family.addMember')}
            footer={
                <Button
                    label={t('family.sendInvite')}
                    loading={loading}
                    disabled={!ready}
                    onPress={() => void submit()}
                    textStyle={styles.submitText}
                />
            }
        >
            <ScrollView contentContainerStyle={styles.content}>
                <PhoneField
                    key={country.code}
                    country={country}
                    value={phone}
                    onChange={setPhone}
                    onCountryChange={selectCountry}
                    invalid={phoneInvalid}
                />
                {phoneInvalid && (
                    <Text accessibilityRole="alert" size="xs" style={styles.error}>
                        {country.minDigits === country.maxDigits
                            ? t('family.phoneDigitsExact', {
                                country: t(country.nameKey),
                                digits: country.maxDigits,
                            })
                            : t('family.phoneDigitsRange', {
                                country: t(country.nameKey),
                                minDigits: country.minDigits,
                                maxDigits: country.maxDigits,
                            })}
                    </Text>
                )}
                <IdentityField
                    value={identityNumber}
                    onChange={setIdentityNumber}
                    invalid={identityInvalid}
                />
                {identityInvalid && (
                    <Text accessibilityRole="alert" size="xs" style={styles.error}>
                        {t('family.invalidIdentity')}
                    </Text>
                )}
                {!!error && (
                    <Text accessibilityRole="alert" style={styles.error}>
                        {error}
                    </Text>
                )}
            </ScrollView>
            {result && (
                <InviteDialog
                    result={result}
                    onClose={clearResult}
                    onViewFamily={() => router.replace('/family')}
                    onEditPermissions={(id) =>
                        router.push({pathname: '/family/[id]/permissions', params: {id}})
                    }
                />
            )}
        </Screen>
    );
}
