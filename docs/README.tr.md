<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Uygulama simgesi"></p>

<h1 align="center">Web için hash oluşturucu</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <img alt="WebAssembly" src="https://img.shields.io/badge/WebAssembly-hash--wasm-654FF0?logo=webassembly&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/tr/services/hash-generator/">Web sitesi</a> · <a href="https://hobbyworker.me/tr/projects/hash-generator/">Blog</a> · <a href="mailto:support@hobbyworker.me">İletişim</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <b>Türkçe</b> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Bir metnin veya dosyanın hash değerlerini birçok algoritmayla aynı anda hesaplayan (başlangıçta MD5, SHA-1,
SHA-256 ve SHA-512; açıldığında 40 algoritmadan herhangi biri) ve bunları bir indirme sayfasından yapıştırılan
değerle karşılaştıran bir web bileşeni. Dosya bir Web Worker içinde, parça parça ve yalnızca bir kez okunur; bu
sayede birkaç gigabaytlık bir dosya da işlenir ve sayfa yanıt vermeyi sürdürür. Her şey tarayıcıda gerçekleşir:
Metin, dosya, değerler ve anahtar hiçbir yere gönderilmez.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="“The quick brown fox jumps over the lazy dog” metni girilmiş Hash Oluşturucu: her birinin yanında kopyalama düğmesi bulunan MD5, SHA-1, SHA-256 ve SHA-512 değerleri ve SHA-256 ile eşleştiği saptanan, yapıştırılmış bir değer">
  </picture>
</p>

| Grup                                           | Algoritmalar                                                                                                                                                                                                                                                                                                    |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kriptografik hash fonksiyonları                | MD2 · MD4 · MD5 · SHA-1 · SHA-224 · SHA-256 · SHA-384 · SHA-512 · SHA-512/224 · SHA-512/256 · SHA3-224 · SHA3-256 · SHA3-384 · SHA3-512 · SHAKE128 · SHAKE256 · Keccak-224 · Keccak-256 · Keccak-384 · Keccak-512 · BLAKE2b-512 · BLAKE2s-256 · BLAKE3 · RIPEMD-160 · RIPEMD-256 · RIPEMD-320 · Whirlpool · SM3 |
| Sağlama toplamları                             | CRC-16/ARC · CRC-16/CCITT-FALSE · CRC-16/MODBUS · CRC-16/XMODEM · CRC-32 · CRC-32C · CRC-64/XZ · Adler-32                                                                                                                                                                                                       |
| Hızlı hash fonksiyonları (güvenlik için değil) | xxHash32 · xxHash64 · XXH3-64 · XXH3-128                                                                                                                                                                                                                                                                        |

- **Karşılaştırma** — bir indirme sayfasında yazan değeri yapıştırın; araç bu değerin hangi algoritmayla
  eşleştiğini ya da hiçbiriyle eşleşmediğini söyler. Büyük veya küçük harfle yazılmış yalın bir değeri, etiketli
  bir değeri (`sha256:…`, `SHA256 (file.iso) = …`), bir `sha256sum` veya `md5sum` satırını, bir
  Subresource Integrity değerini (`sha384-…`), Base64'ü ve Windows'taki `certutil` ile `Get-FileHash`
  komutlarının çıktısını okur.
- **HMAC** — bir anahtar girildiğinde kriptografik hash fonksiyonları normal değerler yerine HMAC değerleri
  verir. Sağlama toplamlarında, hızlı hash fonksiyonlarında ve SHAKE'te HMAC yoktur. Anahtar hiçbir zaman
  kaydedilmez.
- **Gösterim** — küçük harfli onaltılık, büyük harfli veya Base64.
- **Algoritma rehberi** — ikinci bir sekme her algoritmayı açıklar: temel bilgileri, yapısının şeması, adım adım
  nasıl hesaplandığı, ne kadar güvenli olduğu, nerede kullanıldığı ve hangi algoritmalarla ilişkili olduğu.

<p align="center"><img src="../.github/guide.png" width="720" alt="SHA-256 sayfası açık olan Algoritma rehberi sekmesi: solda algoritma listesi, sağda bir bilgi tablosu (Merkle–Damgård yapısı, 512 bitlik bloklar, 64 tur) ve onun altında blokların sıkıştırma fonksiyonundan geçişini gösteren bir şema"></p>

Algoritmaların çoğu, WebAssembly olarak çalışan [hash-wasm](https://github.com/Daninet/hash-wasm)
kütüphanesinden gelir. Onda bulunmayanlar (MD2, SHA-512/224, SHA-512/256, SHAKE128, SHAKE256, RIPEMD-256,
RIPEMD-320 ve dört CRC-16 çeşidi) burada TypeScript ile yazılmıştır. Her algoritma, yayımlanmış test
vektörleriyle sınanır.

Araç 22 dilde kullanılabilir: İngilizce, Korece, Japonca, Çince (Basitleştirilmiş ve Geleneksel), Almanca,
İspanyolca (İspanya ve Latin Amerika), Fransızca, İtalyanca, Portekizce (Portekiz ve Brezilya), Felemenkçe,
İsveççe, Lehçe, Rusça, Türkçe, Arapça, Hintçe, Tayca, Endonezce ve Vietnamca. Araç, içinde bulunduğu sayfanın
dilini kullanır; diğer dillerde İngilizce gösterilir. Renkleri cihazın açık veya koyu tema ayarına, sayfa kendi
ayarını aktarıyorsa sayfanınkine uyar.

Bu depodaki kaynak kod MIT lisanslıdır. En üstteki simge tanıtım amacıyla gösterilir: MIT lisansıyla değil CC BY-SA 4.0
ile lisanslanmıştır ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)) ve bu depodan yapılan derlemelerde
bulunmaz.

## Deneyin

Hash Oluşturucu, [hobbyworker.me](https://hobbyworker.me/tr/services/hash-generator/) adresinde 22 dilin tümünde
kullanılabilir.

## Gereksinimler

- Güncel bir tarayıcı: Chrome veya Edge 111 ve üzeri, Safari 16.4 ve üzeri, Firefox 114 ve üzeri.
- Hiçbir yerle bağlantı kurulmaz: Araç, kendi dosyalarını yüklemek dışında hiçbir istek göndermez.
  Content Security Policy; bu dosyalara ve WebAssembly'ye (`script-src 'self' 'wasm-unsafe-eval'`), worker'a
  (`worker-src 'self'`; `worker-src` tanımlı değilse `script-src`) ve öğenin kendi shadow root'una yerleştirdiği
  stillere (`style-src 'unsafe-inline'`) izin vermelidir.

## Derleme

```sh
npm install
npm run dev     # 5186 numaralı portta demo sayfası; dil, tema ve genişlik seçicileriyle
npm test        # birim testleri (Vitest)
npm run build   # dist/hash-generator.js, chunk'ları ve THIRD_PARTY_LICENSES.txt
```

Derleme ve testler Node.js 24 ile doğrulanmıştır.

`dist/hash-generator.js`, Svelte'i içeren ve yüklendiğinde `<hash-generator>` öğesini kaydeden bir ES modülüdür.
Yanında, gerektiğinde yüklenen chunk'ları bulunur: hash değerlerini hesaplayan worker
(`hash-generator-worker-….js`, hash-wasm bunun içindedir), İngilizce dışındaki her dilin metinleri
(`hash-generator-ko-….js`) ve her dilin algoritma rehberi (`hash-generator-explain-ko-….js`). Bunları tek bir
klasörde tutun ve `THIRD_PARTY_LICENSES.txt` dosyasını da onlarla birlikte dağıtın.

## Kullanım

1. Bir metin yazın veya yapıştırın; değerler siz yazdıkça görünür. Ya da metin kutusuna bir dosya bırakın, bir
   dosya yapıştırın veya **Dosya seç** düğmesine basın: Metin kutusu dosyanın kartına dönüşür,
   **Dosyayı kaldır** ise metin kutusunu geri getirir. Büyük bir dosyada hesaplamanın ne kadar ilerlediği,
   **Vazgeç** düğmesiyle birlikte gösterilir.
   50.000 karakterden uzun bir metin gösterilemeyecek kadar uzundur: metin kutusu, metnin boyutunu gösteren bir karta
   dönüşür; değerler yine de metnin tamamından hesaplanır ve **Metni temizle** boş metin kutusunu geri getirir.
2. **Algoritmaları seç**, 40 algoritmanın tümünün listesini yukarıdaki üç gruba ayrılmış olarak açar; her
   algoritmanın, rehberdeki sayfasını açan bir düğmesi vardır. Değerlerin son satırı olan
   **Diğer algoritmaları aç** da aynı listeyi açar. Açık olan algoritmalar cihazda hatırlanır.
3. Her değerin bir kopyalama düğmesi vardır; **Tümünü kopyala** ise gösterilen bütün değerleri her satıra bir
   tane olacak şekilde kopyalar (`SHA-256: …`). **Büyük harf** ve **Base64**, değerlerin gösterimini değiştirir.
4. Metnin hash değeri UTF-8 olarak ve metin tam yazıldığı gibi hesaplanır; baştaki ve sondaki boşluklar ile boş
   son satır da buna dâhildir. Satır sonları LF sayılır; **Windows satır sonları (CRLF)** ise bunları CR LF
   sayar ve böylece Windows'ta bir metin dosyasından üretilen değerle eşleşme sağlanır.
5. **HMAC anahtarı**, anahtar için bir alan açar. Bu alanda bir anahtar olduğu sürece değerler HMAC
   değerleridir; HMAC'i olmayan bir algoritma **HMAC yok** yazar. Anahtar bir metindir ve UTF-8 olarak işlenir.
6. **Karşılaştırılacak değer** alanına, yukarıdaki biçimlerden herhangi birindeki bir değer yapıştırılır. Yanıt,
   algoritmanın adıyla birlikte **Eşleşti** (değerler arasındaki satırı da işaretlenir) ya da **Eşleşmedi**
   olur. Değer, kapalı olan bir algoritmanın değerine benziyorsa araç bunun hangi algoritma olduğunu söyler ve
   onu açan bir düğme gösterir.
7. MD2, MD4, MD5 ve SHA-1, **Çakışmalara karşı zayıf** olarak işaretlenir: Bir dosyanın bozulup bozulmadığını
   yine gösterirler, ancak birinin onu kasıtlı olarak değiştirip değiştirmediğini göstermezler.
8. İkinci sekme olan **Algoritma rehberi**, algoritmaları listeler ve listeden seçilen algoritmayı açıklar.
   İlk sekmede bir değerin algoritma adı, o algoritmanın sayfasını açar.

## Bir sayfada kullanım

```html
<script type="module" src="hash-generator.js"></script>
<hash-generator></hash-generator>
```

Öğenin kendine ait bir özniteliği yoktur.

- Dil, öğenin kendi `lang` özniteliğinden veya en yakın üst öğeninkinden (genellikle `<html lang>`) alınır ve
  onunla birlikte değişir. Tarayıcının dili yalnızca hiçbir öğe bir dil belirtmediğinde kullanılır. Diller
  şunlardır: `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (İspanya) `es-419` (Latin Amerika) `fr` `pt`
  (Portekiz) `pt-br` (Brezilya) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; `zh-TW` veya `pt-BR`
  gibi etiketler bunlarla eşlenir.
- Açık veya koyu görünüm CSS `color-scheme` özelliğinden gelir; varsayılan olarak cihazın ayarıdır. Öğenin
  sayfanın koyu modunu izlemesi için ona bir `color-scheme` verin: `hash-generator { color-scheme: inherit; }`
  sayfanınkini alır; sayfa koyuyken `hash-generator { color-scheme: dark; }` da kullanılabilir. `light-dark()`
  desteklemeyen tarayıcılar (123 öncesi Chrome ve Edge, 120 öncesi Firefox, 17.5 öncesi Safari) açık renkleri
  gösterir.
- Öğe, kapsayıcısının verdiği genişliği doldurur ve bu genişlik dar olduğunda kendini yeniden düzenler.
- `localStorage` tek bir kayıt tutar: `hash-generator:preferences`. İçinde açık olan algoritmalar, büyük harf,
  Base64 ve satır sonu ayarı bulunur. Metin, dosyanın adı, değerler ve anahtar hiçbir zaman saklanmaz.
- Hangi sekmenin açık olduğu sayfanın adresinden anlaşılır: `?tab=algorithms` rehberi, `&algorithm=sha256` ise
  tek bir algoritmanın sayfasını gösterir; böylece rehberin bir sayfasına bağlantı verilebilir. Öğe bu iki
  parametreyi `history.replaceState` ile yazar ve diğer bütün parametreleri olduğu gibi bırakır.
- Kullanıcının yaptıkları, yukarı doğru yayılan (bubbling) ve composed bir `hash-generator` olayıyla dışarı
  bildirilir. Olayın `detail` alanında türler ve sayılar bulunur; metin, dosya adı, değer veya anahtar asla
  bulunmaz:

  | `detail.type` | Ne zaman gönderilir                                                                                                                      | Diğer alanlar                                                                                                                                                   |
  | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `hash`        | değerler gösterildiğinde: metinde, metin 1.5 saniye boyunca aynı kaldığında; dosyada hemen; aynı girdi için art arda iki kez gönderilmez | `method` (`text` `file`), `count` — gösterilen değer sayısı, `hmac` (`true` `false`) ve dosya için `size` (`under_1mb` `under_100mb` `under_1gb` `1gb_or_more`) |
  | `copy`        | bir değer kopyalandığında                                                                                                                | `algorithm` (`sha256` gibi bir kimlik veya `all`)                                                                                                               |
  | `verify`      | yapıştırılan bir değer karşılaştırıldığında                                                                                              | `result` (`match` `mismatch` `not_computed` `no_hmac` `unknown_length` `unreadable`) ve `match` ise `algorithm`                                                 |
  | `algorithm`   | bir algoritma açıldığında veya kapatıldığında                                                                                            | `algorithm`, `action` (`on` `off`), `count` — sonrasında açık olan algoritma sayısı                                                                             |
  | `option`      | bir seçenek değiştirildiğinde                                                                                                            | `option` (`uppercase` `base64` `crlf`), `checked` (`true` `false`)                                                                                              |
  | `cancel`      | bir hesaplama durdurulduğunda                                                                                                            | `method` (`text` `file`)                                                                                                                                        |
  | `tab`         | bir sekme seçildiğinde                                                                                                                   | `tab` (`hash` `algorithms`)                                                                                                                                     |
  | `explain`     | bir algoritmanın sayfası açıldığında                                                                                                     | `algorithm`, `placement` (`picker` `row` `list`)                                                                                                                |

  `EVENT` ve `HashEvent` türü dışa aktarılır.

Kendi derlemesini yapan biri araca iki bölüm ekleyebilir. `buttonRowItem()`, metin kutusunun altındaki satırın
sonuna çizilen bir Svelte bileşeni; `footer()` ise en alta çizilen bir bileşen verir. Her birine o anda
gösterilen dil (`{ language }`) iletilir ve her biri aracın shadow root'unun içinde, aracın renkleriyle yer
alır:

```ts
import { defineHashGenerator, HashGeneratorElement } from "./src/app/index.ts";
import Footer from "./Footer.svelte";

class MyHashGenerator extends HashGeneratorElement {
  protected footer() {
    return Footer;
  }
}
defineHashGenerator("hash-generator", MyHashGenerator);
```

`src/app/index.ts` hiçbir şey kaydetmez; bu yüzden alt sınıf `hash-generator` adını alabilir. Kaynak kod,
`vite.config.ts` içinde tanımlanan yol takma adlarıyla (`$domain`, `$data`, `$presentation`, `$ui`) yazılmıştır;
onu derleyen her derlemede de aynı takma adlar tanımlı olmalıdır.

## Yapı

```
src/
├── domain/         algoritmalar ve bilgileri, metnin baytlara dönüştürülmesi, değerin gösterimi, yapıştırılan değerin okunması (girdi-çıktı yok)
├── data/           hash hesaplama (hash-wasm ve burada yazılan algoritmalar), Web Worker, localStorage, pano, sayfanın adresi ve dili
├── presentation/   arayüzün çizdikleri: değerler ve durumları, sekmeler, olaylar, dil
├── ui/             arayüz (Svelte), 22 dildeki metinleri (words/), 22 dildeki algoritma rehberi (explain/), şemalar
└── app/            <hash-generator> öğesi: index.ts genel API'dir ve hiçbir şey kaydetmez, main.ts bundle'ın giriş noktasıdır
tests/              Vitest: her algoritmanın test vektörleri, parça parça verilen girdi, metin ve gösterim, yapıştırılan değerler, metinler ve rehber
scripts/            her import'un içe doğru yöneldiğinin denetimi: ui → presentation → domain ← data
licenses/           hash-wasm içindeki algoritmaların lisans bildirimleri ve en üstteki simgenin lisansı (CC BY-SA 4.0)
docs/               bu README dosyaları
index.html          demo sayfası
```

Yalnızca `data` hash-wasm'ı, yalnızca `ui` ile `app` de Svelte'i içe aktarır; `npm run check` bunu denetler. Her
dilin metinleri ve rehberi, İngilizcedekilerle aynı anahtarlara ve yer tutuculara sahiptir; bunu da tür
denetleyicisi ile testler denetler.

## Sınırlamalar

- Parola hash fonksiyonları (bcrypt, scrypt, Argon2, PBKDF2) burada yoktur. Bunlar bir tuz ve bir maliyet değeri
  alır; ayrı bir aracın konusudur.
- Her seferinde tek dosya. Klasör okunmaz.
- Metnin hash değeri her zaman UTF-8 olarak hesaplanır ve satır sonlarının tümü tek bir biçimde yazılır. Başka
  baytların (UTF-16, karışık satır sonları) hash değerini hesaplamak için bunları bir dosyaya kaydedip o
  dosyanın hash değerini hesaplayın.
- HMAC anahtarı metindir. Onaltılık baytlar olarak verilen bir anahtar girilemez.
- SHAKE128 ve SHAKE256, 256 ve 512 bit verir; BLAKE2b, BLAKE2s ve BLAKE3 ise 512, 256 ve 256 bit verir. Başka
  çıktı uzunlukları ile BLAKE2 ve BLAKE3'ün anahtarlı kipleri sunulmaz.
- CRC-16 ve CRC-64'ün pek çok çeşidi vardır; burada yalnızca yukarıdaki dört CRC-16 çeşidi ile CRC-64/XZ
  bulunur.
- Ne kadar çok algoritma açıksa büyük bir dosya o kadar uzun sürer: Dosyanın her parçası sırayla bunların her
  birinden geçer.

## Lisans

MIT — bkz. [LICENSE](../LICENSE). Derleme sırasında yazılan `THIRD_PARTY_LICENSES.txt` dosyasında hash-wasm'ın,
içindeki algoritmaların ve Svelte'in lisansları yer alır; algoritmaların bildirimleri ayrıca
[`licenses/hash-wasm-algorithms.txt`](../licenses/hash-wasm-algorithms.txt) dosyasında da bulunur.
En üstteki simge: CC BY-SA 4.0 — [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt) dosyasına bakın.
