import {useRef, useState} from 'react';
import {router} from 'expo-router';
import {Screen} from '../../components/Screen';
import {Button} from '../../components/Button';
import {Dialog} from '../../components/Dialog';
import {ScrollView, Text} from '../../components/ui';
import {type Candidate, familyService} from '../../services/familyService';
import {styles} from './AddChildScreen.styles';
import {PHONE_COUNTRIES, type PhoneCountry, PhoneField} from './components/PhoneField';
import {IdentityField, isValidTckn} from './components/IdentityField';
import {t} from '../../locales';

type InviteResult = {
    kind: 'SUCCESS' | 'DUPLICATE' | 'NOT_FOUND' | 'REJECTED';
    candidate?: Candidate;
    modal?: Candidate['expectedModal'];
    member?: { id: string };
};
export default function AddChildScreen() {
    const [country, setCountry] = useState<PhoneCountry>(PHONE_COUNTRIES[0]);
    const [phone, setPhone] = useState('');
    const [identityNumber, setIdentityNumber] = useState('');
    const [phoneTouched, setPhoneTouched] = useState(false);
    const [identityTouched, setIdentityTouched] = useState(false);
    const [result, setResult] = useState<InviteResult>();
    const [loading, setLoading] = useState(false);
    const busy = useRef(false);
    const [error, setError] = useState('');
    const phoneValid = phone.length >= country.minDigits && phone.length <= country.maxDigits;
    const identityValid = isValidTckn(identityNumber);
    const ready = phoneValid && identityValid;
    const submit = async () => {
        if (!ready || busy.current) return;
        busy.current = true;
        setLoading(true);
        setError('');
        try {
            setResult(
                await familyService.inviteChild({
                    identityNumber,
                    phone: `${country.code} ${phone}`,
                    countryCode: country.code,
                }),
            );
        } catch (reason) {
            setError(reason instanceof Error ? reason.message : t('common.unknownError'));
        } finally {
            busy.current = false;
            setLoading(false);
        }
    };
    const duplicate = result?.kind === 'DUPLICATE';
    const success = result?.kind === 'SUCCESS';
    const candidate = result?.candidate;
    const ageLimit = candidate?.verificationScenario === 'ERROR_AGE_LIMIT';
    const title =
        result?.modal?.title ??
        (success
            ? t('family.addSuccessTitle')
            : duplicate
                ? t('family.addDuplicateTitle')
                : result?.kind === 'NOT_FOUND'
                    ? t('family.verifyTitle')
                    : candidate
                        ? t(ageLimit ? 'family.ageLimitTitle' : 'family.contractErrorTitle')
                        : '');
    const message =
        result?.modal?.message ??
        (success
            ? t('family.addSuccessMessage')
            : duplicate
                ? t('family.addDuplicateMessage')
                : result?.kind === 'NOT_FOUND'
                    ? t('family.verifyMessage')
                    : candidate
                        ? t(ageLimit ? 'family.ageLimitMessage' : 'family.contractErrorMessage', {
                            childName: candidate.fullName,
                        })
                        : '');
    const retry = () => setResult(undefined);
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
            <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
                <PhoneField
                    value={phone}
                    onChange={(value) => {
                        setPhone(value);
                        setPhoneTouched(true);
                    }}
                    country={country}
                    onCountryChange={(nextCountry) => {
                        setCountry(nextCountry);
                        setPhone((current) => current.slice(0, nextCountry.maxDigits));
                    }}
                    invalid={phoneTouched && !phoneValid}
                />
                {phoneTouched && !phoneValid && (
                    <Text size={11} style={styles.error}>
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
                    onChange={(value) => {
                        setIdentityNumber(value);
                        setIdentityTouched(true);
                    }}
                    invalid={identityTouched && !identityValid}
                />
                {identityTouched && !identityValid && (
                    <Text size={11} style={styles.error}>
                        {t('family.invalidIdentity')}
                    </Text>
                )}
                {!!error && <Text style={styles.error}>{error}</Text>}
            </ScrollView>
            <Dialog
                visible={!!result}
                title={title}
                message={message}
                status={success ? 'success' : 'warning'}
                primaryLabel={
                    result?.modal?.primaryButtonText ??
                    (success
                        ? t('family.goToFamily')
                        : duplicate
                            ? t('common.done')
                            : ageLimit
                                ? t('family.understood')
                                : candidate
                                    ? t('common.retry')
                                    : t('common.done'))
                }
                onPrimary={() => {
                    setResult(undefined);
                    if (success || duplicate) router.replace('/family');
                    else if (candidate) retry();
                }}
                secondaryLabel={
                    result?.modal?.secondaryButtonText ??
                    (success ? undefined : duplicate ? undefined : t('common.cancel'))
                }
                onSecondary={
                    success
                        ? () => {
                            setResult(undefined);
                            if (result.member?.id) {
                                router.push({
                                    pathname: '/family/[id]/permissions',
                                    params: {id: result.member.id},
                                });
                            } else {
                                router.replace('/family');
                            }
                        }
                        : undefined
                }
                onClose={() => {
                    setResult(undefined);
                    if (success) router.replace('/family');
                }}
            />
        </Screen>
    );
}
