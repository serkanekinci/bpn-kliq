import { useRef, useState } from 'react';
import { router } from 'expo-router';
import { SvgXml } from 'react-native-svg';
import { Screen } from '../../components/Screen';
import { Button } from '../../components/Button';
import { Dialog } from '../../components/Dialog';
import { Text, View, ScrollView, Pressable, Input } from '../../components/ui';
import { illustrations } from '../../assets/illustrations';
import onboarding from '../../data/onboarding.json';
import { candidates, familyService, type Candidate } from '../../services/familyService';
import { theme } from '../../theme';
import { styles } from './AddChildScreen.styles';
export default function AddChildScreen() {
  const [step, setStep] = useState(0);
  const [phone, setPhone] = useState('');
  const [candidateId, setCandidateId] = useState('');
  const [result, setResult] = useState<Candidate>();
  const [loading, setLoading] = useState(false);
  const busy = useRef(false);
  const [error, setError] = useState('');
  const intro = step < onboarding.slides.length;
  const slide = onboarding.slides[step];
  const submit = async () => {
    if (busy.current) return;
    busy.current = true; setLoading(true); setError('');
    try { setResult(await familyService.addChild(candidateId)); }
    catch (reason) { setError(reason instanceof Error ? reason.message : 'İşlem tamamlanamadı.'); }
    finally { busy.current = false; setLoading(false); }
  };
  const success = result?.verificationScenario === 'SUCCESS';
  return <Screen title={intro ? 'Kliq Ailem' : 'Aile Üyesi Ekle'} footer={<Button
    label={intro ? slide.ctaText : 'Davet Gönder'} loading={loading}
    disabled={!intro && (!candidateId || phone.replace(/\D/g, '').length !== 10)}
    onPress={() => intro ? setStep(value => value + 1) : void submit()} />}>
    <ScrollView contentContainerStyle={styles.content}>
      {intro ? <>
        <View style={styles.intro}><SvgXml xml={illustrations.family} width={210} height={210} />
          <Text weight="bold" size={20} style={styles.text}>{slide.title}</Text>
          <Text style={styles.text} color={theme.colors.muted}>{slide.description}</Text>
          <Text size={12} style={styles.text}>{slide.highlightBox.text}</Text>
        </View>
        <View style={styles.tabs}>{onboarding.slides.map((item, index) => <Pressable key={item.id} accessibilityLabel={'Tanıtım ' + (index + 1)} onPress={() => setStep(index)} style={[styles.dot, index === step && styles.active]} />)}</View>
      </> : <>
        <Text size={11}>GSM No</Text><View style={styles.phone}><Input value="+90" editable={false} accessibilityLabel="Ülke kodu" /><Input style={styles.phoneInput} value={phone} onChangeText={setPhone} keyboardType="phone-pad" maxLength={14} placeholder="(500) 000 00 00" accessibilityLabel="Telefon numarası" /></View>
        <Text size={11}>Aile üyesi</Text>
        {candidates.map(candidate => <Pressable key={candidate.id} style={[styles.candidate, candidateId === candidate.id && styles.selected]} onPress={() => setCandidateId(candidate.id)} accessibilityState={{ selected: candidateId === candidate.id }}>
          <Text weight="bold">{candidate.fullName}</Text><Text size={12} color={theme.colors.muted}>{candidate.maskedIdentityNumber} · {candidate.age} yaş</Text>
        </Pressable>)}
        {!!error && <Text style={styles.error}>{error}</Text>}
      </>}
    </ScrollView>
    <Dialog visible={!!result} title={result?.expectedModal.title ?? ''} message={result?.expectedModal.message ?? ''}
      primaryLabel={success ? 'Kliq Ailem’e Git' : result?.expectedModal.primaryButtonText}
      onPrimary={() => { setResult(undefined); if (success) router.replace('/family'); }}
      secondaryLabel="Vazgeç" onClose={() => { setResult(undefined); if (success) router.replace('/family'); }} />
  </Screen>;
}
