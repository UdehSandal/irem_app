# Claude Code Proje Brifingi
## Proje Adı
**Küçük Prens Evreninde Stardew Valley Temalı Etkileşimli Aşk Sitesi**

---

## 1) Claude Code için En Kritik Uygulama Kuralı

> **Bu proje mutlaka 10 parçaya bölünerek geliştirilecek.**
> Claude Code her parçayı tek tek tamamlamalı, **her parçanın sonunda durmalı** ve bana şu mantıkta mutlaka soru sormalı:
>
> **"Bu kısım istediğin gibi oldu mu? Eğer istediğin gibiyse bir sonraki kısma geçebilir miyim?"**
>
> Ben onay vermeden bir sonraki parçaya geçmemeli.

### Zorunlu Uygulama Şekli
- Projeyi tek seferde bitirmeye çalışma.
- Önce sadece ilgili parçayı geliştir.
- O parçanın çıktısını, yaptığı değişiklikleri ve test notlarını özetle.
- Sonra kullanıcı onayı iste.
- **Kullanıcı açıkça onay vermeden bir sonraki adıma geçme.**

Bu kural projede **zorunlu** davranış kuralıdır.

---

## 2) Projenin Genel Özeti

Bu proje, internet sitesi gibi çalışacak ama klasik bir landing page değil; daha çok **hikâye anlatımı + mini oyun + etkileşimli romantik deneyim** birleşimi olacak.

### Ana tema
- **Küçük Prens evreni ambiyansı**
- **Stardew Valley tarzı piksel görsel dil**
- Romantik, sıcak, tatlı, nostaljik, masalsı bir atmosfer

### Deneyim akışı
Kullanıcı:
1. Giriş sayfasında romantik bir sahne ile karşılaşır.
2. Kalp göndererek hikâyeyi başlatır.
3. Karakterler gezegen etrafında koşar ve portala girer.
4. Portal ile piknik/arka bahçe alanına geçilir.
5. Burada görevler, kulübeler ve küçük etkileşimler vardır.
6. Sonra ön bahçedeki çiçek bahçesine geçilir.
7. Çiçekler toplanır, sandık açılır, kalp geri alınır.
8. Tüm görevler tamamlanınca özel mektup açılır.

---

## 3) Hedef Platform ve Teknik Yaklaşım

### Hedef platform
- Öncelik: **desktop web**
- Sonraki aşama: tablet uyumlu hale getirilebilir
- Mobil ikinci öncelik olabilir, ama ilk versiyonda ana odak desktop olsun

### Önerilen teknik yapı
Claude Code mümkünse şu yaklaşımla ilerlesin:

- **Next.js (App Router)** veya **Vite + React + TypeScript**
- **TypeScript** zorunlu tercih
- **Tailwind CSS** veya düzenli bir CSS modül yapısı
- Oyun hissi ve sahne bazlı etkileşimler için:
  - basit yaklaşım: React + CSS animation + Framer Motion / GSAP
  - daha oyun benzeri yaklaşım: React üstünde **Phaser 3** veya canvas tabanlı bir katman
- Durum yönetimi için:
  - **Zustand** önerilir
- İçerik ve görev yönetimi için:
  - JSON tabanlı veri yapıları
- Varlık yönetimi için:
  - `/public/assets/...` altında sprite, UI ve sahne varlıkları

### Mimari yaklaşım önerisi
Bu projede hibrit yapı en uygunudur:
- Üst katmanda React/Next.js arayüzü
- Sahne geçişleri ve overlay’ler React ile
- Karakter hareketleri, takip mekaniği, collectible mantığı gibi oyun hissi veren bölümler Phaser ya da sahne yöneten ayrı bileşen mantığıyla

Eğer Phaser karmaşık gelirse, ilk sürümde React + absolute positioning + sprite animasyon + state machine mantığıyla da yapılabilir.

---

## 4) Sanat Yönü / Görsel Dil

### Genel sanat yönü
- Stardew Valley esintili piksel art
- Sıcak renk paleti
- Nostaljik ve duygusal ton
- Romantik ama sade okunabilir UI
- Piksel görseller ile masalsı geçiş efektleri
- Küçük Prens etkisi özellikle giriş ekranında güçlü hissedilmeli

### Atmosfer notları
- Giriş sahnesi: yıldızlı gökyüzü, yumuşak parlayan ambiyans, şiirsel romantizm
- Piknik/arka bahçe: sıcak, huzurlu, sakin, sevimli günlük hayat tonu
- Ön bahçe/çiçek bahçesi: tatlı, renkli, ödüllendirici, finale hazırlayan atmosfer

---

## 5) Referans Görseller

Aşağıdaki görseller bu markdown dosyasına entegre edilmiştir. Claude Code bu görselleri tasarım ve yerleşim referansı olarak kullanmalı.

> Not: Eğer Antigravity / Claude Code ortamı markdown içindeki yerel görselleri doğrudan göstermiyorsa, bu markdown dosyası ile aynı klasörde bulunan `assets/` klasörünü de birlikte yükle. Gerekirse görselleri ayrıca prompt ekleri olarak da ver.

### 5.1 Arayüz Referansları

#### Giriş Sayfası Taslağı
![Giriş sayfası taslağı](./assets/01-giris-sayfasi-taslagi.png)

#### Piknik Alanı ve Arka Bahçe Taslağı
![Piknik alanı ve arka bahçe taslağı](./assets/02-piknik-arka-bahce-taslagi.png)

#### Ön Bahçe ve Çiçek Bahçesi Taslağı
![Ön bahçe ve çiçek bahçesi taslağı](./assets/03-on-bahce-cicek-bahcesi-taslagi.png)

### 5.2 Karakter Referansları

#### Kız Çocuk Karakter Referansı
![Kız çocuk karakter referansı](./assets/04-karakter-kiz-cocuk.png)

#### Baba Karakter Referansı
![Baba karakter referansı](./assets/05-karakter-baba.png)

#### Anne Karakter Referansı
![Anne karakter referansı](./assets/06-karakter-anne.png)

#### Kedi Karakter Referansı
![Kedi karakter referansı](./assets/07-karakter-kedi.png)

### 5.3 Görseller entegre edilemezse ne yapılmalı?
Eğer Claude Code markdown içindeki görselleri düzgün okuyamazsa:

1. Bu markdown ile birlikte `assets` klasörünü de aynı proje köküne koy.
2. Claude’a ayrıca şunu söyle:
   - **"README içindeki assets klasöründeki 7 görsel, arayüz ve karakter referansıdır. Tasarımı bu referanslara göre kur."**
3. Gerekirse görselleri ayrı ayrı yükleyip şu başlıklarla ver:
   - Giriş sayfası taslağı
   - Piknik alanı / arka bahçe taslağı
   - Ön bahçe / çiçek bahçesi taslağı
   - Kız çocuk karakteri
   - Baba karakteri
   - Anne karakteri
   - Kedi karakteri
4. Eğer yerel resim linkleri bozulursa, markdown linklerini şu mantıkla düzelt:
   - `./assets/01-giris-sayfasi-taslagi.png`
   - `./assets/02-piknik-arka-bahce-taslagi.png`
   - `./assets/03-on-bahce-cicek-bahcesi-taslagi.png`
   - `./assets/04-karakter-kiz-cocuk.png`
   - `./assets/05-karakter-baba.png`
   - `./assets/06-karakter-anne.png`
   - `./assets/07-karakter-kedi.png`

---

## 6) Sayfa / Sahne Tasarımı

# SAHNE 1 — Giriş Sayfası

## Tema
Küçük Prens evreni ambiyansında, Stardew Valley karakterleri ile romantik bir giriş ekranı.

## Arayüz görünümü
- Arka planda şiirsel, masalsı, Küçük Prens hissi veren gökyüzü atmosferi olmalı.
- Sayfanın ortasında, üstünde **"Seni çok seviyorum"** yazan küçük bir gezegen olmalı.
- Bu gezegenin etrafında aşağıdaki karakterler duruyor olmalı:
  - baba
  - anne
  - kız çocuk
  - kedi
- Sayfanın alt kısmında bir mesaj alanı yer almalı.
- Bu mesaj alanının üstünde şu yazı görünmeli:
  - **"Sen de beni seviyorsan kalp koy"**
- Mesaj kutusunun:
  - en solunda **kalp simgesi / `<3`**
  - en sağında **mesaj gönderme simgesi** olmalı.

## Giriş sahnesi fonksiyon mekanizması
1. Kullanıcı mesaj alanına tıkladığında küçük bir pop-up mesaj giriş alanı açılmalı.
2. Kullanıcı bu alana `<3` yazıp gönder simgesine tıklayınca etkileşim tetiklenmeli.
3. Normalde sabit duran karakterler gezegen etrafında koşmaya başlamalı.
4. Karakterler toplam **3 tur** atmalı.
5. Sonra gezegenin sol alt kısmındaki **portala** doğru yönelmeliler.
6. Sırasıyla portala giriyormuş gibi görünmeliler.
7. Portal büyüyerek/derinleşerek ekranı içine almalı.
8. Ardından **bulutların açılma efekti** ile yeni sahneye geçilmeli.
9. Kullanıcı piknik alanına ışınlanmış hissi yaşamalı.

## Bu sahne için teknik notlar
- Giriş sahnesi bir **state machine** ile kurgulanmalı:
  - `idle`
  - `message_popup_open`
  - `heart_sent`
  - `orbit_running`
  - `portal_entering`
  - `portal_transition`
  - `scene_change_to_picnic`
- 3 tur koşma animasyonu kontrollü olmalı, rastgele değil.
- Karakterlerin portal içine girişleri sırayla olabilir.
- Bulut geçişi full-screen overlay ile yapılabilir.

---

# SAHNE 2 — Piknik Alanı ve Arka Bahçe

## Tema
Tamamen Stardew Valley görünümünde bir ev, arka bahçe ve oyun alanı.

## Arayüz görünümü
- Ortada bir arka bahçe sahnesi olacak.
- Tam ortada piknik örtüsü yer alacak.
- Piknik örtüsünün üzerinde uzanmış şekilde:
  - bir anne karakter
  - bir baba karakter
  bulunacak.
- Karakterlerin düşünce balonu olacak ve içinde:
  - **"Hayaller"**
  yazacak.
- Piknik örtüsünün sağ alt köşesinde **hasır piknik sepeti** olacak.
- Piknik örtüsünün sağ üst köşesinde **rulo bir görev listesi** olacak.
- Görev listesi tıklanabilir olduğunu belli etmek için **hafif yanıp sönecek**.
- Piknik örtüsünün etrafında:
  - Stardew Valley tarzı **kedi**
  - Stardew Valley tarzı **kız çocuk**
  birbirini kovalıyor gibi dolaşmalı.
- Piknik alanının üst kısmında bir **ağaç** olmalı.
- Bu ağaçtan aşağı doğru bir **ip** sarkmalı.
- Sol alt köşede **Hatıra Kulübesi** olmalı.
- Sol üst köşede **Analog Kulübe** olmalı.
- Sağ tarafta, piknik örtüsünün de sağında olacak şekilde büyük ve güzel bir **Stardew Valley evi** bulunmalı.
- Piknik örtüsünün altında/alt çevresinde dolaşan hayvanlar olmalı:
  - 1 alpaka
  - 2 tavuk
  - 2 tavşan
- Evin sağ tarafına doğru gidildikçe bir sonraki sahne olan **ön bahçe / çiçek bahçesi**ne geçilmeli.

## Arka bahçe karakter hareketi
- Oyuncu esasen **anne karakteri** kontrol edecek.
- Hareket tuşları:
  - `W, A, S, D`
  - ayrıca yön tuşları da desteklenmeli.
- **Baba karakteri**, anne karakterin arkasından onu takip etmeli.
- Takip hissi sevimli ve hafif gecikmeli olabilir.

## Görev listesi mekanizması
Piknik örtüsündeki görev listesine tıklanınca pop-up açılmalı.

### Görev listesi içeriği
**Görev listesi:**
- Zaman Çizelgesi evine gir
- Fotoğraf evine gir
- Çiçek topla
- Kalbini geri al

> Not: Kullanıcının taslağında kulübe isimleri arayüzde “Analog Kulübe” ve “Hatıra Kulübesi” olarak geçiyor. Görev metinlerinde ise “Zaman Çizelgesi evi” ve “Fotoğraf evi” yazıyor. Claude Code bunu çakışma olarak görmesin. Aşağıdaki eşleştirmeyi kullansın:
>
> - **Zaman Çizelgesi evi = Hatıra Kulübesi**
> - **Fotoğraf evi = Analog Kulübe**

### Görev listesi davranışı
- Her görevin solunda bir checkbox / tik kutusu olacak.
- Görev listesine bir kere tıklanınca arayüzün **sağ alt köşesine taşınabilir/mini panel gibi sabitlenen** bir görev listesi haline gelmeli.
- Açılıp kapanabilir olmalı.
- Sağ üst köşesinde `X` butonu olmalı.
- `X` ile sadece liste kapansın, oyun devam etsin.
- Görevler tamamlandıkça tiklenmeli.

## Ağaçtaki ip / kağıt mekanizması
- Ağaca bağlı ipe tıklanınca yere bir kağıt parçası düşmeli.
- Yere düşen kağıda tıklanınca bir pop-up açılmalı.
- Bu pop-up içinde şu yazı görünmeli:
  - **"Sana bu ağacın altında sarılmak isterdim."**
- Pop-up’ın sağ üstünde bir `X` olmalı.
- `X` ile kapanmalı.

## Analog Kulübe (Fotoğraf Evi)
- İçeri girilebilir olmalı.
- İç mekan Stardew Valley tarzında, analog fotoğraf odası gibi tasarlanmalı.
- Duvarda karı-koca karakterlerin güzel anlarını gösteren görseller yer almalı.
- Bu duvar görsellerine tıklanınca büyütülmüş modal gibi açılmalı.
- `X` ile kapanmalı.

## Hatıra Kulübesi (Zaman Çizelgesi Evi)
- İçeri girilebilir olmalı.
- İç mekan gezilebilir olmalı.
- Duvarlarda takvim yaprakları olmalı.
- Kullanıcının daha sonra vereceği **özel tarihler** listesinden **3 tarih** duvarda takvim yapraklarında görünmeli.
- Tarihler **gün / ay / yıl** şeklinde belirgin olmalı.
- Ek olarak bir takvim yaprağı daha olmalı ve bunun üzerindeki tarih **sansürlü / gizlenmiş** görünmeli.
- Takvim yapraklarına tıklanınca büyütülmüş şekilde açılmalı.
- `X` ile kapanmalı.

## Arka bahçeden ön bahçeye geçiş
- Anne karakter sağa doğru ilerledikçe kamera / sahne sağa kaymalı.
- Yeterince sağa gidilince ön bahçeye geçiş olmalı.
- Bu geçiş keskin değil, perspektif / yumuşak kaydırmalı olmalı.

---

# SAHNE 3 — Ön Bahçe ve Çiçek Bahçesi

## Tema
Tamamen Stardew Valley görünümünde olan evin ön bahçesi ve çiçek bahçesi.

## Arayüz görünümü
- İkinci sahnedeki büyük ev, bu yeni sahnede **sol tarafta** kalmalı.
- Evden ön bahçeye geçişte **veranda** bulunmalı.
- Ön bahçede büyük bir çiçek bahçesi yer almalı.
- Bahçe dikdörtgen bir alan gibi düşünülecek ve **4 eşit bölgeye ayrılacak**.

### Bahçe düzeni
- Sol üst: **Papatyalar**
- Sol alt: **Güller**
- Sağ üst: **Zambaklar**
- Sağ alt: **Laleler**

### Yol ve sandık
- Verandadan başlayıp bahçenin sonuna kadar uzanan tatlı bir **çakıllı yol** olmalı.
- Bu yolun en sonunda bir **sandık** bulunmalı.

## Çiçek toplama mekanizması
- Her çiçek grubunun ortasında bulunan belirli çiçekler toplanabilir olmalı.
- Bu toplanabilir çiçekler dikkat çekmek için **yanıp sönmeli**.
- Toplanan her çiçek için sayaç **+1** artmalı.
- Sayaç toplamda **4** çiçeğe kadar saymalı.
- 4 çiçek toplanınca görev tamamlanmış sayılmalı.

## Sandık ve kalp geri alma sekansı
- 4 çiçek toplandıktan sonra sandık açılabilir hale gelmeli.
- Sandık açıldığında bir cutscene başlamalı.
- Bu cutscene’de:
  1. erkek karakter kadın karakterin kalbini çalar,
  2. sandığa girer,
  3. sandığın kapağını kapatır.
- Bu sırada kullanıcı yalnızca izleyici olmalı; kontrol devre dışı kalmalı.
- Ardından kadın karakter sandığı tekrar açıp kalbini geri almalı.
- Bu, **“Kalbini geri al”** görevinin tamamlanma anı olmalı.
- Tüm görevler tamamlandığı için otomatik olarak bir mektup açılmalı.

## Ödül mektubu
- Mektup Stardew Valley tarzında bir mektup kağıdı olarak açılmalı.
- İçinde kullanıcının daha sonra vereceği **“mektup mesajı”** yer almalı.
- Mektup bir modal / overlay şeklinde açılabilir.
- Romantik final hissi vermeli.

---

## 7) Görev Tamamlama Kuralları

Görevler aşağıdaki koşullarla tamamlanmış sayılmalı:

1. **Zaman Çizelgesi evine gir**
   - Hatıra Kulübesi’ne girilip çıkılınca tamamlanmış sayılmalı.

2. **Fotoğraf evine gir**
   - Analog Kulübe’ye girilip çıkılınca tamamlanmış sayılmalı.

3. **Çiçek topla**
   - Toplam 4 çiçek toplanınca tamamlanmış sayılmalı.

4. **Kalbini geri al**
   - Sandık ikinci kez açılıp kalp geri alınınca tamamlanmış sayılmalı.

### Final kuralı
- 4 görev de tamamlanınca mektup **otomatik** açılmalı.

---

## 8) Oyun Durumları / State Yapısı

Claude Code mümkünse projeyi aşağıdaki gibi veri odaklı kurgulasın.

### Örnek global state
```ts
interface GameState {
  currentScene: 'landing' | 'backyard' | 'frontyard' | 'analogCabin' | 'memoryCabin';
  landingStarted: boolean;
  heartSent: boolean;
  portalSequenceCompleted: boolean;

  playerPosition: { x: number; y: number };
  partnerPosition: { x: number; y: number };

  questOpened: boolean;
  questPinned: boolean;

  quests: {
    memoryCabinVisited: boolean;
    analogCabinVisited: boolean;
    flowersCollected: number;
    flowersQuestDone: boolean;
    heartRecovered: boolean;
  };

  paperDropped: boolean;
  paperRead: boolean;

  chestUnlocked: boolean;
  chestCutscenePlayed: boolean;
  finalLetterOpened: boolean;
}
```

### Görevlerden türeyen değerler
```ts
const allQuestsCompleted =
  quests.memoryCabinVisited &&
  quests.analogCabinVisited &&
  quests.flowersQuestDone &&
  quests.heartRecovered;
```

---

## 9) İçerik Verileri İçin Ayrı Dosyalar

Claude Code sabit metinleri ve ileride değişecek verileri ayrı dosyalarda tutsun.

### Önerilen veri dosyaları
- `src/data/tasks.ts`
- `src/data/specialDates.ts`
- `src/data/letterMessage.ts`
- `src/data/gallery.ts`
- `src/data/uiText.ts`

### Örnek: `specialDates.ts`
```ts
export const specialDates = [
  { day: '00', month: '00', year: '0000', label: 'placeholder-1' },
  { day: '00', month: '00', year: '0000', label: 'placeholder-2' },
  { day: '00', month: '00', year: '0000', label: 'placeholder-3' },
];
```

### Örnek: `letterMessage.ts`
```ts
export const letterMessage = `
Buraya daha sonra verilecek olan özel mektup mesajı gelecek.
`;
```

---

## 10) Bileşen Yapısı Önerisi

### Üst seviye yapı
- `AppShell`
- `SceneManager`
- `OverlayManager`
- `AudioManager` (opsiyonel ama önerilir)

### Sahne bileşenleri
- `LandingScene`
- `BackyardScene`
- `FrontyardScene`
- `AnalogCabinScene`
- `MemoryCabinScene`

### Ortak UI bileşenleri
- `MessageInput`
- `PopupModal`
- `QuestPanel`
- `PaperModal`
- `GalleryModal`
- `CalendarModal`
- `LetterModal`
- `TransitionOverlay`
- `DialogueBubble`
- `CollectCounter`

### Karakter / dünya bileşenleri
- `PlayerCharacter`
- `PartnerFollower`
- `ChildNPC`
- `CatNPC`
- `AnimalNPC`
- `Portal`
- `TreasureChest`
- `CollectibleFlower`

---

## 11) Dosya / Klasör Yapısı Önerisi

```bash
src/
  app/
  components/
    ui/
    scenes/
    characters/
    world/
    modals/
  data/
  hooks/
  store/
  utils/
  styles/
public/
  assets/
    ui/
    scenes/
    characters/
    flowers/
    buildings/
    effects/
```

---

## 12) Animasyon ve Etkileşim Detayı

### Giriş sayfası animasyonları
- Yıldız parlamaları
- Gezegen etrafında 3 tur koşu
- Portal emiş efekti
- Bulut açılma geçişi

### Arka bahçe animasyonları
- Görev listesi hafif yanıp sönme
- Kedi ve kız çocuğunun örtü çevresinde koşması
- Hayvanların rastgele ama kontrollü gezinmesi
- Ağaç ipine tıklayınca kağıt düşmesi

### Ön bahçe animasyonları
- Toplanabilir çiçeklerin hafif parlaması/yanıp sönmesi
- Sandık açılma kapağı animasyonu
- Kalp çalma / kalp geri alma cutscene animasyonu
- Mektup açılma animasyonu

---

## 13) Ses Tasarımı (Opsiyonel ama Şiddetle Önerilir)

### Önerilen sesler
- Giriş ekranında hafif, romantik, masalsı bir arka plan müziği
- Portal açılırken kısa bir büyülü ses efekti
- Piknik alanında kuş/cırcır böceği/çimen ambiyansı
- Görev tamamlanınca yumuşak bir onay sesi
- Çiçek toplarken hafif tatmin edici toplama sesi
- Sandık açılırken klik sesi
- Mektup açılırken kâğıt açılma sesi

> Eğer telif riskinden kaçınılacaksa telifsiz benzer ambiyanslar kullanılmalı. Doğrudan Stardew Valley seslerini kopyalamak yerine o hissi veren özgün/telifsiz sesler tercih edilmeli.

---

## 14) Kullanıcı Deneyimi Notları

- Arayüz romantik ama karmaşık olmamalı.
- Kullanıcı ne yapacağını sezgisel olarak anlayabilmeli.
- Tıklanabilir nesneler ufak parıltı / blink / hover ile belli olmalı.
- Görev listesi her an kullanıcının ilerlemesini gösterebilmeli.
- Geçişler duygusal ritmi bozmayacak kadar akıcı olmalı.
- Final mektubu tatmin edici bir ödül gibi hissettirmeli.

---

## 15) Eksik İçerikler / Sonradan Kullanıcıdan Alınacak Veriler

Claude Code bu alanlar için şimdilik placeholder kullanmalı.

### Sonradan kullanıcıdan gelecek içerikler
1. **Özel tarihler**
   - Hatıra Kulübesindeki 3 takvim yaprağında gösterilecek.

2. **Mektup mesajı**
   - Finalde açılacak mektubun içinde yer alacak.

3. (İsteğe bağlı) Analog Kulübe içindeki fotoğraflar
   - Şimdilik placeholder görseller kullanılabilir.

---

## 16) Claude Code’dan Beklenen Çalışma Biçimi

Claude Code aşağıdaki şekilde çalışmalı:

- Önce proje yapısını kur.
- Sonra sahneleri ve sistemleri tek tek inşa et.
- Her adım sonunda ne yaptığını açıkla.
- Sonra dur.
- Benden onay iste.

### Her adımdan sonra sorulacak zorunlu soru
> **"Bu kısım istediğin gibi oldu mu? Eğer istediğin gibiyse bir sonraki kısma geçebilir miyim?"**

---

## 17) Projeyi 10 Parçaya Bölünmüş Geliştirme Planı

# PARÇA 1 — Proje kurulumu ve temel mimari
**Amaç:**
- Proje iskeletini oluştur.
- Next.js/Vite + React + TypeScript kur.
- Klasör yapısını oluştur.
- Temel state yapısını ve sahne yönetimini oluştur.
- Placeholder sahne geçiş iskeletini hazırla.

**Teslim çıktısı:**
- Çalışan proje iskeleti
- Sahne yöneticisi
- Temel store / state yapısı

**Parça sonunda sor:**
- Bu kısım istediğin gibi oldu mu? Eğer istediğin gibiyse bir sonraki kısma geçebilir miyim?

---

# PARÇA 2 — Giriş sayfasının statik arayüzü
**Amaç:**
- Giriş sayfasının görsel yerleşimini kur.
- Küçük Prens esintili gökyüzü ambiyansı oluştur.
- Gezegeni, “Seni çok seviyorum” yazısını ve 4 karakterin duruş halini yerleştir.
- Alt mesaj alanı ve üst başlık metnini oluştur.

**Teslim çıktısı:**
- Statik ama görsel olarak kurulmuş giriş sahnesi

**Parça sonunda sor:**
- Bu kısım istediğin gibi oldu mu? Eğer istediğin gibiyse bir sonraki kısma geçebilir miyim?

---

# PARÇA 3 — Giriş etkileşimleri ve portal geçişi
**Amaç:**
- Mesaj kutusuna tıklanınca pop-up açılması
- `<3` girilince animasyon zincirinin tetiklenmesi
- Karakterlerin 3 tur koşması
- Portala giriş animasyonu
- Bulut açılma efekti ile piknik alanına geçiş

**Teslim çıktısı:**
- Giriş sahnesinin tam çalışır etkileşim akışı

**Parça sonunda sor:**
- Bu kısım istediğin gibi oldu mu? Eğer istediğin gibiyse bir sonraki kısma geçebilir miyim?

---

# PARÇA 4 — Piknik alanı / arka bahçe temel sahne kurulumu
**Amaç:**
- Arka bahçe sahnesinin temelini oluştur.
- Piknik örtüsü, uzanan anne-baba, “Hayaller” düşünce balonu, sepet, görev listesi, ağaç, ev, kulübeler ve hayvanları yerleştir.
- Anne karakterin yürüyebilmesi ve babanın onu takip etmesi eklensin.

**Teslim çıktısı:**
- Gezinilebilir arka bahçe sahnesi

**Parça sonunda sor:**
- Bu kısım istediğin gibi oldu mu? Eğer istediğin gibiyse bir sonraki kısma geçebilir miyim?

---

# PARÇA 5 — Görev listesi sistemi
**Amaç:**
- Görev listesi popup’ı
- Sağ altta sabitlenebilen görev paneli
- Aç/kapat davranışı
- Checkbox mantığı
- Görev durumlarının state’e bağlanması

**Teslim çıktısı:**
- Çalışır görev paneli ve görev state sistemi

**Parça sonunda sor:**
- Bu kısım istediğin gibi oldu mu? Eğer istediğin gibiyse bir sonraki kısma geçebilir miyim?

---

# PARÇA 6 — Ağaç kağıdı ve kulübelerin giriş/çıkış sistemi
**Amaç:**
- Ağaçtaki ipe tıklayınca kağıt düşmesi
- Kağıt modalı
- Analog Kulübe’ye giriş/çıkış
- Hatıra Kulübesi’ne giriş/çıkış
- Kulübelerden çıkınca ilgili görevlerin tamamlanması

**Teslim çıktısı:**
- Çalışan kulübe giriş sistemi ve kağıt etkileşimi

**Parça sonunda sor:**
- Bu kısım istediğin gibi oldu mu? Eğer istediğin gibiyse bir sonraki kısma geçebilir miyim?

---

# PARÇA 7 — Kulübe iç mekanları ve içerik modal’ları
**Amaç:**
- Analog Kulübe iç mekanını oluştur.
- Duvardaki fotoğrafların tıklanınca açılması
- Hatıra Kulübesi iç mekanını oluştur.
- Takvim yapraklarının açılır modal mantığı
- 3 özel tarih + 1 sansürlü tarih placeholder’ı

**Teslim çıktısı:**
- Çalışan iç mekan sahneleri ve açılır içerikler

**Parça sonunda sor:**
- Bu kısım istediğin gibi oldu mu? Eğer istediğin gibiyse bir sonraki kısma geçebilir miyim?

---

# PARÇA 8 — Ön bahçeye geçiş ve çiçek toplama sistemi
**Amaç:**
- Arka bahçeden ön bahçeye geçiş
- Veranda ve çiçek bahçesi sahnesi
- 4 çiçek grubu yerleşimi
- Toplanabilir çiçekler
- 0/4 → 4/4 sayaç sistemi
- 4 çiçek toplanınca görevin tamamlanması

**Teslim çıktısı:**
- Çalışan ön bahçe ve çiçek toplama sistemi

**Parça sonunda sor:**
- Bu kısım istediğin gibi oldu mu? Eğer istediğin gibiyse bir sonraki kısma geçebilir miyim?

---

# PARÇA 9 — Sandık cutscene’i ve kalbi geri alma görevi
**Amaç:**
- Sandığın 4 çiçekten sonra açılabilir olması
- Erkek karakterin kalbi çalıp sandığa girmesi
- Kullanıcı kontrolünün geçici kapanması
- Kadın karakterin sandığı yeniden açıp kalbi geri alması
- Görevin tamamlanması

**Teslim çıktısı:**
- Çalışan cutscene ve görev tamamlanma mantığı

**Parça sonunda sor:**
- Bu kısım istediğin gibi oldu mu? Eğer istediğin gibiyse bir sonraki kısma geçebilir miyim?

---

# PARÇA 10 — Final mektubu, polish ve test
**Amaç:**
- Tüm görevler tamamlanınca mektubun otomatik açılması
- Mektup içeriğinin placeholder ile çalışması
- İnce animasyon düzenlemeleri
- Etkileşim iyileştirmeleri
- Hata kontrolleri ve son testler

**Teslim çıktısı:**
- Uçtan uca çalışan final deneyim

**Parça sonunda sor:**
- Bu kısım istediğin gibi oldu mu? Eğer istediğin gibiyse proje tamamlandı diyebilir miyiz?

---

## 18) Claude Code için Kısa Komut Özeti

Aşağıdaki özeti Claude Code’a ayrıca iletebilirsin:

> Bu projeyi 10 parçaya bölerek geliştir. Her parçada sadece o parçanın kapsamındaki işi yap. Her parçanın sonunda dur ve bana şunu sor: “Bu kısım istediğin gibi oldu mu? Eğer istediğin gibiyse bir sonraki kısma geçebilir miyim?” Ben onay vermeden sonraki parçaya geçme. README’deki referans görselleri kullan. Görsel dili Küçük Prens + Stardew Valley karışımı romantik bir etkileşimli web deneyimi olacak şekilde kur. State yapısı düzenli, bileşen yapısı temiz, içerik verileri ayrı dosyalarda olsun.

---

## 19) Son Notlar

- Bu proje bir web sitesi gibi görünse de kullanıcı deneyimi açısından mini hikâyesel oyun yapısına sahip.
- Öncelik: duygusal etki + sevimli etkileşim + akıcı görev ilerleyişi.
- İlk sürümde placeholder içerikler kullanılabilir.
- Sonradan özel tarihler ve mektup içeriği eklenecek şekilde yapı esnek kurulmalı.

