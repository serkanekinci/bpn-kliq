# Kliq Ailem

Expo ve React Native ile geliştirilen Kliq Ailem mobil uygulaması. Uygulama ekranları Figma tasarımı temel alınarak
hazırlanmış; akışlar ve senaryolar proje ile birlikte verilen `src/data` altındaki mock verilerle çalışacak şekilde
uyarlanmıştır.

## Tasarım ve mock-data uyarlamaları

Figma, ekranların görsel düzenini ve temel kullanıcı akışlarını tanımlıyor. Mock-data ise tasarımda gösterilmeyen ek
doğrulama sonuçları, yetkiler ve işlem senaryoları içeriyor. Uygulamada tasarımın görünümü korunurken bu ek durumların
da çalışması sağlandı. Tespit edilen farklar ve uygulanan çözümler:

### 1. Kliq Ailem'e üye ekleme başlangıç akışı

**Tasarım:** “Kliq Ailem'e Ekle” butonu doğrudan aile üyesi ekleme formunu açıyor.

**Mock-data:** `src/data/onboarding.json`, aile üyesi ekleme öncesinde üç adımlı bir bilgilendirme akışı tanımlıyor.

**Çözüm:** Buton önce onboarding ekranını açıyor. Kullanıcı adımları tamamladıktan sonra telefon ve TCKN alanlarının
bulunduğu üye ekleme formuna geçiyor. Böylece mock-data'daki akış kullanılıyor ve tasarımdaki üye ekleme ekranı akışın
son adımı olarak korunuyor.

### 2. Aile üyesi ekleme doğrulamaları ve sonuçları

**Tasarım:** Form ve başarılı ekleme durumu gösterilmiş; diğer doğrulama senaryoları kapsamlı biçimde belirtilmemiş.

**Mock-data:** `src/data/children.json` içindeki `availableToAddChildren` listesi, `verificationScenario` ve
`expectedModal` alanlarıyla başarılı ekleme, muvafakatname/kontrat hatası ve yaş sınırı durumlarını tanımlıyor.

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
işlem tipi ve tarih filtreleri üzerinden çalışıyor.

### 5. Limit ve yetki işlemleri

**Tasarım ve mock-data farkı:** Figma; cüzdan, fiziksel kart ve sanal kart bölümlerinin yerleşimini ve görsel
davranışını tanımlıyor. `src/data/permissions.json` ise bu alanlara ait yetki adlarını, başlangıç durumlarını ve
bağımlılıkları sağlıyor; içerik ve gruplama tasarımla birebir örtüşmüyor.

**Çözüm:** Tasarımdaki ekran hiyerarşisi korunarak mock-data yetkileri uygun bölümlere yerleştirildi. Cüzdan
limitlerinin altına hesap işlem yetkileri eklendi; fiziksel kart yetkileri fiziksel kart bölümünde gösterildi ve sanal
kart yetkileri sanal kart akışına uyarlandı. İlk değerler JSON'dan okunuyor. Değişiklikler taslak olarak tutuluyor;
kullanıcı “Güncelle” ile kaydettiğinde aile üyesi ekleme akışındaki gibi uygulama oturumu boyunca saklanıyor.
Kaydedilmemiş değişiklikler iptal edildiğinde veya sekme değiştirildiğinde önceki kayıtlı değerlere dönüyor.

## Mock-data kaynakları

- `src/data/children.json`: Kayıtlı çocuklar ve eklenebilir adayların doğrulama senaryoları
- `src/data/onboarding.json`: Aile üyesi ekleme öncesi bilgilendirme adımları
- `src/data/permissions.json`: Hesap, fiziksel kart ve sanal kart yetkileri ile başlangıç durumları
- `src/data/transactions.json`: Hesap hareketleri listesi ve işlem detaylarında kullanılan örnek işlem verileri

## Geliştirme

### Teknolojiler

- **Expo SDK 58 ve React Native 0.88:** iOS, Android ve web hedeflerini destekleyen uygulama altyapısı.
- **TypeScript:** Ekranlar, servisler ve mock-data tipleri için statik tip kontrolü.
- **Expo Router:** Sekme navigasyonu ve aile/işlem detayları için dosya tabanlı yönlendirme.
- **Urbanist:** Tasarımdaki yazı karakteri; Expo Google Fonts üzerinden yükleniyor.
- **React Native SVG:** Tasarıma özel ikonlar, logolar ve illüstrasyonlar.
- **Tarih seçici:** `@react-native-community/datetimepicker` ile tarih filtreleme.
- **Yerelleştirme:** `src/locales` altında Türkçe ve İngilizce sözlükler; uygulamanın varsayılan dili Türkçe.

### Proje yapısı

```text
src/
├── app/          # Expo Router ekran rotaları ve sekme düzeni
├── assets/       # SVG tabanlı ikonlar, logolar ve illüstrasyonlar
├── components/   # Ortak bileşenler ve özelleştirilmiş React Native UI bileşenleri
├── data/         # Uygulamanın mock verileri (JSON ve TypeScript)
├── features/     # Özellik bazlı ekranlar ve ilgili stiller
├── hooks/        # Paylaşılan React hook'ları
├── locales/      # Türkçe ve İngilizce metin sözlükleri
├── services/     # Mock-data üzerinden çalışan uygulama servisleri
├── theme/        # Renk, tipografi ve ortak tasarım değerleri
└── types/        # Paylaşılan TypeScript tipleri
```

Ekran bileşenleri `src/features` altında özelliklerine göre gruplanır; ekran stilleri ilgili ekranın ayrı `.styles.ts`
dosyasında tutulur. Ortak arayüz parçaları `src/components` içinden paylaşılır.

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
