# Kliq Ailem

Expo ve React Native ile geliştirilen Kliq Ailem mobil uygulaması. Uygulama ekranları Figma tasarımı temel alınarak
hazırlanmış; akışlar ve senaryolar `src/mocks/fixtures` altındaki mock verilerle çalışacak şekilde
uyarlanmıştır.

## Tasarım ve mock-data uyarlamaları

Figma, ekranların görsel düzenini ve temel kullanıcı akışlarını tanımlıyor. Mock-data ise tasarımda gösterilmeyen ek
doğrulama sonuçları, yetkiler ve işlem senaryoları içeriyor. Uygulamada tasarımın görünümü korunurken bu ek durumların
da çalışması sağlandı. Tespit edilen farklar ve uygulanan çözümler:

### 1. Kliq Ailem'e üye ekleme başlangıç akışı

**Tasarım:** “Kliq Ailem'e Ekle” butonu doğrudan aile üyesi ekleme formunu açıyor.

**Mock-data:** `src/mocks/fixtures/onboarding.json`, aile üyesi ekleme öncesinde üç adımlı bir bilgilendirme akışı
tanımlıyor.

**Çözüm:** Buton önce onboarding ekranını açıyor. Kullanıcı adımları tamamladıktan sonra telefon ve TCKN alanlarının
bulunduğu üye ekleme formuna geçiyor. Böylece mock-data'daki akış kullanılıyor ve tasarımdaki üye ekleme ekranı akışın
son adımı olarak korunuyor.

### 2. Aile üyesi ekleme doğrulamaları ve sonuçları

**Tasarım:** Form ve başarılı ekleme durumu gösterilmiş; diğer doğrulama senaryoları kapsamlı biçimde belirtilmemiş.

**Mock-data:** `src/mocks/fixtures/children.json` içindeki `verificationScenario` alanı başarılı ekleme,
muvafakatname hatası ve yaş sınırı durumlarını tanımlıyor. Servis sonucu döndürüyor, `InviteDialog` metinleri sözlükten
alıyor.

**Çözüm:** Girilen TCKN mock listedeki adaylarla karşılaştırılıyor; sonuç ve modal içeriği ilgili adayın senaryosuna
göre belirleniyor. TCKN eşleşmeyen adaylar için de başarısız sonuç akışı eklendi. Türkiye telefon numarası 10 hane, TCKN
11 hane ve geçerli TCKN kontrolünden geçiyor. Eksik veya hatalı girişlerde alan altında uyarı gösteriliyor. Ülke kodu
seçimi ve ülkeye göre telefon numarası uzunluğu/biçim doğrulaması da destekleniyor.

### 3. Hesap kapatma ve boş aile durumu

**Tasarım:** Çocuk detay ekranında “Hesabı Kapat” butonu için bir kapatma akışı veya sonuç ekranı tanımlanmamış.

**Çözüm:** Buton aktif hale getirildi. Kullanıcıya işlem öncesi onay gösteriliyor; onaylandığında ilgili çocuk uygulama
oturumu boyunca mock aile listesinden kaldırılıyor. Başarılı sonuç ekranında “Ana Sayfa’ya Dön” ve “Kliq Ailem’e Git”
seçenekleri sunuluyor. Kliq Ailem’e dönüldüğünde kalan üyeler listeleniyor; son çocuk da kaldırılmışsa test amaçlı bir
geçiş butonuna gerek kalmadan çocuksuz görünüm kendiliğinden açılıyor. Kapatılan üye, aynı oturumda TCKN’siyle yeniden
davet edilebilmesi için `availableToAddChildren` mock listesine ekleniyor. Mock liste uygulama yeniden başlatıldığında
başlangıç verisine döner.

### 4. Hesap hareketleri filtre ekranı

**Tasarım:** İşlem tipi, başlangıç tarihi ve bitiş tarihi filtreleri bulunuyor. Son durum/“if case” tasarımında ayrıca
“İşlem ara” alanı ve filtre ikonu yer alıyor.

**Uygulama kararı:** “İşlem ara” alanı ve yanındaki filtre ikonu mevcut ekrana eklenmedi; işlem listesi tasarımdaki
işlem tipi ve tarih filtreleri üzerinden çalışıyor. Filtreler işlem türüyle doğrudan eşleşir.
Liste, detay, dekont ve tarih filtresi aynı ISO zamanı cihazın yerel saatine dönüştürür.

### 5. Limit ve yetki işlemleri

**Tasarım ve mock-data farkı:** Figma; cüzdan, fiziksel kart ve sanal kart bölümlerinin yerleşimini ve görsel
davranışını tanımlıyor. `src/mocks/fixtures/permissions.json` başlangıç değerlerini, `src/constants/permissions.ts`
yetki gruplarını, bağımlılıkları ve onay gerektiren işlemleri tanımlar. Metinler `src/locales` altında tutulur.

**Çözüm:** Tasarımdaki ekran hiyerarşisi korunarak mock-data yetkileri uygun bölümlere yerleştirildi. Cüzdan
limitlerinin altına hesap işlem yetkileri eklendi; fiziksel kart yetkileri fiziksel kart bölümünde gösterildi ve sanal
kart yetkileri sanal kart akışına uyarlandı. İlk değerler JSON'dan okunuyor. Değişiklikler taslak olarak tutuluyor;
kullanıcı “Güncelle” ile kaydettiğinde aile üyesi ekleme akışındaki gibi uygulama oturumu boyunca saklanıyor.
Kaydedilmemiş değişiklikler iptal edildiğinde veya sekme değiştirildiğinde önceki kayıtlı değerlere dönüyor.
Arka planda yenileme sırasında değişmiş taslak korunur.

### Tutar girişi

`Money` tutarları tam sayı kuruş olarak taşır. Türkçe girişte `1.234,50` → `123450` kuruş.
Negatif limitler, belirsiz ayraçlar ve ikiden fazla ondalık basamak reddedilir. Geçersiz giriş düzeltilene
kadar kaydetme devre dışı kalır.

## Mock-data kaynakları

- `src/mocks/fixtures/children.json`: Kayıtlı çocuklar ve eklenebilir adayların doğrulama senaryoları
- `src/mocks/fixtures/onboarding.json`: Aile üyesi ekleme öncesi bilgilendirme adımları
- `src/mocks/fixtures/permissions.json`: Hesap, fiziksel kart ve sanal kart yetkileri ile başlangıç durumları
- `src/mocks/fixtures/transactions.ts`: Üyeye göre işlem listeleri, işlem türü ve kategori kodları

## Geliştirme

### Teknolojiler

- **Expo SDK 58 ve React Native 0.88:** iOS, Android ve web hedeflerini destekleyen uygulama altyapısı.
- **TypeScript:** Ekranlar, servisler ve mock-data tipleri için statik tip kontrolü.
- **Expo Router:** Sekme navigasyonu ve aile/işlem detayları için dosya tabanlı yönlendirme.
- **Urbanist:** Tasarımdaki yazı karakteri; Expo Google Fonts üzerinden yükleniyor.
- **React Native SVG:** Tasarıma özel ikonlar, logolar ve illüstrasyonlar.
- **Tarih seçici:** `@react-native-community/datetimepicker` ile tarih filtreleme.
- **Yerelleştirme:** Varsayılan dil Türkçe. Ana ekrandaki profil simgesinden oturum için İngilizce veya Türkçe
  seçilebilir.

### Proje yapısı

```text
src/
├── app/          # Expo Router ekran rotaları ve sekme düzeni
├── assets/       # SVG tabanlı ikonlar, logolar ve illüstrasyonlar
├── components/   # Ortak bileşenler ve genel form alanları
├── constants/    # Yetki tanımları ve bağımlılıklar
├── features/     # Ekranlar, ekrana özel bileşenler ve stilleri
├── hooks/        # Veri yükleme, form ve durum yönetimi hook'ları
├── locales/      # Türkçe ve İngilizce metin sözlükleri
├── mocks/        # Örnek veriler ve oturum boyunca paylaşılan bellek içi kayıtlar
├── reducers/     # Yetki düzenleyicisinin durum geçişleri
├── services/     # Aile, yetki ve işlem servisleri
├── theme/        # Renkler, fontlar ve yazı boyutları
├── types/        # Paylaşılan veri tipleri
└── utils/        # Doğrulama, biçimlendirme ve iş kuralları
```

- **Ortak bileşen:** `src/components/MemberAvatar/` içinde `index.tsx` ve `style.ts` bulunur. Özel stili
  olmayan basit bileşenlerde yalnızca `index.tsx` yeterlidir.
  Bir bileşenin kendi yardımcıları da aynı klasörde kalır (örneğin `PhoneField/CountryPicker.tsx`).
- **Ekrana özel bileşen:** `src/features/family/FamilyScreen/EmptyFamily.tsx` yalnızca bu ekranda kullanılır.
  `index.tsx` ile aynı `style.ts` dosyasını paylaşır.
- Ortak bileşenler, hook'lar ve servisler `src/features` içinden dosya almaz.

### Stil değerleri

`@/theme` üzerinden `theme.colors`, `theme.fonts` ve `theme.sizes` kullanılır.
`Text` standart boyutları (`<Text size="sm" weight="bold">`) ve sayısal değerleri (`<Text size={13}>`) kabul eder.
Varsayılan boyut `md` (14), yazı kalınlığı `medium`. Boşluk, köşe yarıçapı ve gölge gibi değerler
ilgili bileşenin veya ekranın `style.ts` dosyasında tanımlanır.

### Doğrulama

```sh
npx tsc --noEmit
npm run lint
npm run format:check
```

### Çalıştırma

```sh
npm install
npm run start
```

Platforma özel başlatma komutları:

```sh
npm run ios
npm run android
npm run web
```
