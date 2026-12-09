import { useRef, useState } from 'react';
import { router } from 'expo-router';
import { Screen } from '../../components/Screen';
import { Button } from '../../components/Button';
import { Dialog } from '../../components/Dialog';
import { Text, ScrollView } from '../../components/ui';
import { familyService, type Candidate } from '../../services/familyService';
import { styles } from './AddChildScreen.styles';
import { PhoneField, PHONE_COUNTRIES, type PhoneCountry } from './components/PhoneField';
import { IdentityField, isValidTckn } from './components/IdentityField';

type InviteResult = { kind: 'SUCCESS' | 'DUPLICATE' | 'NOT_FOUND' | 'REJECTED'; candidate?: Candidate };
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
    busy.current = true; setLoading(true); setError('');
    try { setResult(await familyService.inviteChild({ identityNumber, phone: `${country.code} ${phone}`, countryCode: country.code })); }
    catch (reason) { setError(reason instanceof Error ? reason.message : 'İşlem tamamlanamadı.'); }
    finally { busy.current = false; setLoading(false); }
  };
  const duplicate = result?.kind === 'DUPLICATE';
  const success = result?.kind === 'SUCCESS';
  const candidate = result?.candidate;
  const title = success ? 'Tebrikler' : duplicate ? 'Aile Üyesi Eklenemedi' : result?.kind === 'NOT_FOUND' ? 'Bilgiler Doğrulanamadı' : candidate?.expectedModal.title ?? '';
  const message = success ? 'Kliq Aileme üye ekleme talebin başarıyla alındı.' : duplicate ? 'Bu aile üyesi zaten Kliq Ailem listesinde bulunuyor.' : result?.kind === 'NOT_FOUND' ? 'Girdiğin T.C. kimlik numarası ile eşleşen bir aile üyesi bulunamadı.' : candidate?.expectedModal.message ?? '';
  const retry = () => setResult(undefined);
  return <Screen title="Aile Üyesi Ekle" footer={<Button label="Davet Gönder" loading={loading} disabled={!ready} onPress={() => void submit()} textStyle={styles.submitText} />}>
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <PhoneField value={phone} onChange={value => { setPhone(value); setPhoneTouched(true); }} country={country} onCountryChange={nextCountry => { setCountry(nextCountry); setPhone(current => current.slice(0, nextCountry.maxDigits)); }} invalid={phoneTouched && !phoneValid} />
      {phoneTouched && !phoneValid && <Text size={11} style={styles.error}>{country.minDigits === country.maxDigits ? `${country.name} telefon numarasını ${country.maxDigits} hane olarak gir.` : `${country.name} telefon numarasını ${country.minDigits}–${country.maxDigits} hane olarak gir.`}</Text>}
      <IdentityField value={identityNumber} onChange={value => { setIdentityNumber(value); setIdentityTouched(true); }} invalid={identityTouched && !identityValid} />
      {identityTouched && !identityValid && <Text size={11} style={styles.error}>Geçerli bir 11 haneli T.C. kimlik numarası gir.</Text>}
      {!!error && <Text style={styles.error}>{error}</Text>}
    </ScrollView>
    <Dialog visible={!!result} title={title} message={message} status={success ? 'success' : 'warning'}
      primaryLabel={success ? 'Kliq Ailem’e Git' : duplicate ? 'Tamam' : candidate?.expectedModal.primaryButtonText ?? 'Tamam'}
      onPrimary={() => { setResult(undefined); if (success || duplicate) router.replace('/family'); else if (candidate) retry(); }}
      secondaryLabel={success ? 'Ana Sayfa’ya Dön' : duplicate ? undefined : 'Vazgeç'}
      onSecondary={success ? () => { setResult(undefined); router.replace('/'); } : undefined}
      onClose={() => { setResult(undefined); if (success) router.replace('/family'); }} />
  </Screen>;
}
