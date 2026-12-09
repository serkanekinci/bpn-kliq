import { useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import { Screen } from '../../components/Screen';
import { AsyncState } from '../../components/AsyncState';
import { Button } from '../../components/Button';
import { Dialog } from '../../components/Dialog';
import { View, Text, ScrollView, Pressable, Switch, Input } from '../../components/ui';
import { permissionGroups } from '../../services/familyService';
import { usePermissions } from './usePermissions';
import { theme } from '../../theme';
import { styles } from './PermissionsScreen.styles';
const tabs = ['Cüzdan', 'Fiziksel Kart', 'Sanal Kart'];
export default function PermissionsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const state = usePermissions(id);
  const [tab, setTab] = useState(0);
  const [confirmation, setConfirmation] = useState<{ title: string; message: string; action: () => void }>();
  const group = permissionGroups[tab === 0 ? 0 : 1];
  const virtual = tab === 2;
  const limitKey = ['account', 'card', 'virtual'][tab];
  const key = (value: string) => virtual ? 'virtual_' + value : value;
  const draft = state.draft;
  const masterEnabled = !!draft?.values[key(group.masterToggle.id)];
  const toggle = (permission: typeof group.permissions[number], enabled: boolean) => {
    if (enabled && permission.requiresConfirmationOnEnable) {
      setConfirmation({ title: 'Onay gerekiyor', message: permission.confirmationWarning ?? permission.description,
        action: () => state.toggle(key(permission.id), true) });
    } else state.toggle(key(permission.id), enabled);
  };
  return <Screen title="Limit ve Yetki İşlemleri" footer={<Button label="Kart Ayarlarını Güncelle"
    loading={state.saving} disabled={!state.dirty || state.loading}
    onPress={() => setConfirmation({ title: 'Değişiklikleri kaydet?', message: 'Yetki değişiklikleri bu hesap için uygulanacaktır.', action: () => void state.save() })} />}>
    {state.loading || state.error || !draft ? <AsyncState error={state.error} retry={state.retry} /> : <ScrollView contentContainerStyle={styles.content}>
      {state.toast && <View style={styles.toast} accessibilityLiveRegion="polite"><Text weight="bold">Tebrikler!</Text><Text size={12}>Kart ayarların başarıyla güncellendi.</Text></View>}
      <View style={styles.tabs}>{tabs.map((label,index) => <Pressable key={label} style={[styles.tab, index === tab && styles.active]} onPress={() => setTab(index)} accessibilityRole="tab" accessibilityState={{ selected: tab === index }}><Text size={11} weight="semibold">{label}</Text></Pressable>)}</View>
      {tab > 0 && <View style={styles.card}><View style={styles.cardIcon} /><View style={styles.cardCopy}><Text weight="bold">{virtual ? 'Kliq Sanal Kart' : 'Kliq Kart'}</Text><Text size={10} color={theme.colors.muted}>{virtual ? 'Sanal kart yetkileri' : 'Fiziksel kart yetkileri'}</Text></View><View style={styles.badge}><Text size={10} color="white">{masterEnabled ? 'Aktif' : 'Pasif'}</Text></View></View>}
      <Text size={12} weight="bold">{tab === 0 ? 'Cüzdan İşlem Yetkileri' : 'Kart Kullanım İşlem Yetkileri'}</Text>
      <View style={styles.group}>
        <View style={styles.row}><View style={styles.label}><Text size={13} weight="semibold">{group.masterToggle.title}</Text></View><Switch accessibilityLabel={group.masterToggle.title} disabled={state.saving} value={masterEnabled} onValueChange={value => state.toggle(key(group.masterToggle.id), value)} /></View>
        <View><Text size={11} color={theme.colors.muted}>{tab === 0 ? 'İşlem Limiti (Aylık)' : 'Kart Harcama Limiti'}</Text>
          <Input style={styles.limit} value={draft.limits[limitKey]} editable={masterEnabled && !state.saving} onChangeText={value => state.setLimit(limitKey,value)} keyboardType="decimal-pad" accessibilityLabel="Harcama limiti" /></View>
        {group.permissions.map(permission => {
          const enabled = !!draft.values[key(permission.id)];
          const dependencyEnabled = !permission.dependsOn || !!draft.values[key(permission.dependsOn)];
          return <View key={permission.id} style={styles.row}><View style={styles.label}><Text size={12}>{permission.title}</Text></View>
            <Switch accessibilityLabel={permission.title} disabled={!masterEnabled || !dependencyEnabled || state.saving} value={enabled} onValueChange={value => toggle(permission,value)} /></View>;
        })}
      </View>
      {!!state.saveError && <Text style={styles.error}>{state.saveError}</Text>}
    </ScrollView>}
    <Dialog visible={!!confirmation} title={confirmation?.title ?? ''} message={confirmation?.message ?? ''}
      primaryLabel="Onayla" secondaryLabel="Vazgeç" onClose={() => setConfirmation(undefined)}
      onPrimary={() => { const action = confirmation?.action; setConfirmation(undefined); action?.(); }} />
  </Screen>;
}
