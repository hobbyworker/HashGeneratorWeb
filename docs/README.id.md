<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ikon aplikasi"></p>

<h1 align="center">Generator hash untuk web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <img alt="WebAssembly" src="https://img.shields.io/badge/WebAssembly-hash--wasm-654FF0?logo=webassembly&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/id/services/hash-generator/">Situs web</a> · <a href="https://hobbyworker.me/id/projects/hash-generator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Kontak</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <b>Bahasa Indonesia</b> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Komponen web yang menghitung nilai hash sebuah teks atau file dengan banyak algoritma sekaligus — awalnya MD5,
SHA-1, SHA-256, dan SHA-512, dan yang mana pun dari 40 algoritma setelah diaktifkan — lalu membandingkannya
dengan nilai yang ditempel dari halaman unduhan. File dibaca satu kali, sepotong demi sepotong, di dalam Web
Worker, sehingga file berukuran beberapa gigabyte pun dapat diproses dan halaman tetap responsif. Semuanya
berlangsung di browser: teks, file, nilai hash, dan kunci tidak pernah dikirim ke mana pun.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Generator Hash dengan 'The quick brown fox jumps over the lazy dog' yang sudah diketik: nilai MD5, SHA-1, SHA-256, dan SHA-512, masing-masing dengan tombol salin, dan nilai yang ditempel dinyatakan cocok dengan SHA-256">
  </picture>
</p>

| Kelompok                          | Algoritma                                                                                                                                                                                                                                                                                                       |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hash kriptografis                 | MD2 · MD4 · MD5 · SHA-1 · SHA-224 · SHA-256 · SHA-384 · SHA-512 · SHA-512/224 · SHA-512/256 · SHA3-224 · SHA3-256 · SHA3-384 · SHA3-512 · SHAKE128 · SHAKE256 · Keccak-224 · Keccak-256 · Keccak-384 · Keccak-512 · BLAKE2b-512 · BLAKE2s-256 · BLAKE3 · RIPEMD-160 · RIPEMD-256 · RIPEMD-320 · Whirlpool · SM3 |
| Checksum                          | CRC-16/ARC · CRC-16/CCITT-FALSE · CRC-16/MODBUS · CRC-16/XMODEM · CRC-32 · CRC-32C · CRC-64/XZ · Adler-32                                                                                                                                                                                                       |
| Hash cepat (bukan untuk keamanan) | xxHash32 · xxHash64 · XXH3-64 · XXH3-128                                                                                                                                                                                                                                                                        |

- **Perbandingan** — tempel nilai yang tercantum di halaman unduhan, dan alat ini memberi tahu algoritma mana
  yang cocok dengan nilai itu, atau bahwa tidak ada yang cocok. Alat ini membaca nilai polos dalam huruf besar
  maupun kecil, nilai berlabel (`sha256:…`, `SHA256 (file.iso) = …`), satu baris output `sha256sum` atau
  `md5sum`, nilai Subresource Integrity (`sha384-…`), Base64, serta output `certutil` dan `Get-FileHash` di
  Windows.
- **HMAC** — jika kunci diisi, hash kriptografis menghasilkan nilai HMAC. Checksum, hash cepat, dan SHAKE tidak
  memiliki HMAC. Kunci tidak pernah disimpan.
- **Notasi** — heksadesimal huruf kecil, huruf besar, atau Base64.
- **Panduan algoritma** — tab kedua menjelaskan setiap algoritma: fakta-faktanya, diagram strukturnya, cara
  penghitungannya langkah demi langkah, keamanannya, penggunaannya, dan algoritma yang sekeluarga dengannya.

<p align="center"><img src="../.github/guide.png" width="720" alt="Tab Panduan algoritma yang terbuka pada SHA-256: daftar algoritma di kiri, dan di kanan tabel fakta — struktur Merkle–Damgård, blok 512 bit, 64 putaran — di atas diagram blok-blok yang melewati fungsi kompresi"></p>

Sebagian besar algoritma berasal dari [hash-wasm](https://github.com/Daninet/hash-wasm), dalam bentuk
WebAssembly. Algoritma yang tidak tersedia di sana — MD2, SHA-512/224, SHA-512/256, SHAKE128, SHAKE256,
RIPEMD-256, RIPEMD-320, dan keempat CRC-16 — ditulis di sini dalam TypeScript. Setiap algoritma diuji dengan
nilai uji yang telah dipublikasikan.

Alat ini tersedia dalam 22 bahasa — Inggris, Korea, Jepang, Tionghoa (Sederhana dan Tradisional), Jerman,
Spanyol (Spanyol dan Amerika Latin), Prancis, Italia, Portugis (Portugal dan Brasil), Belanda, Swedia, Polandia,
Rusia, Turki, Arab, Hindi, Thai, Indonesia, dan Vietnam — dan mengikuti bahasa halaman tempatnya berada. Untuk
bahasa lain, alat ini tampil dalam bahasa Inggris. Warnanya mengikuti setelan terang atau gelap perangkat, atau
setelan halaman jika halaman meneruskannya.

Kode sumber di repositori ini berlisensi MIT. Ikon di bagian atas hanya ditampilkan sebagai gambaran: ikon itu tidak
dicakup lisensi MIT, melainkan berlisensi CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)),
dan tidak disertakan dalam hasil build dari repositori ini.

## Coba

Generator Hash dapat digunakan di [hobbyworker.me](https://hobbyworker.me/id/services/hash-generator/), dalam
ke-22 bahasa tersebut.

## Persyaratan

- Browser terkini: Chrome atau Edge 111 ke atas, Safari 16.4 ke atas, Firefox 114 ke atas.
- Tidak ada yang dihubungi: alat ini tidak mengirim permintaan apa pun selain memuat file-filenya sendiri.
  Content Security Policy harus mengizinkan file-file itu dan WebAssembly
  (`script-src 'self' 'wasm-unsafe-eval'`), worker (`worker-src 'self'`, atau `script-src` jika `worker-src`
  tidak ditetapkan), serta gaya yang ditempatkan elemen di shadow root-nya sendiri
  (`style-src 'unsafe-inline'`).

## Build

```sh
npm install
npm run dev     # halaman demo di port 5186, dengan pengalih bahasa, tema, dan lebar
npm test        # pengujian unit (Vitest)
npm run build   # dist/hash-generator.js, chunk-nya, dan THIRD_PARTY_LICENSES.txt
```

Build dan pengujian telah diperiksa dengan Node.js 24.

`dist/hash-generator.js` adalah modul ES yang menyertakan Svelte dan mendaftarkan `<hash-generator>` saat
dimuat. Di sampingnya terdapat chunk-nya, yang dimuat saat diperlukan: worker yang menghitung hash
(`hash-generator-worker-….js`, berisi hash-wasm), teks antarmuka tiap bahasa selain bahasa Inggris
(`hash-generator-ko-….js`), dan panduan algoritma tiap bahasa (`hash-generator-explain-ko-….js`). Simpan
semuanya dalam satu folder, dan sertakan `THIRD_PARTY_LICENSES.txt` bersamanya saat didistribusikan.

## Cara menggunakan

1. Ketik atau tempel teks, dan nilainya muncul selagi Anda mengetik. Atau seret file ke kotak teks, tempel file,
   atau tekan **Pilih file**: kotak teks berubah menjadi kartu file tersebut, dan **Hapus file** mengembalikan
   kotak teks. Untuk file besar, ditampilkan sejauh mana penghitungan sudah berjalan, beserta tombol
   **Batalkan**.
   Teks lebih dari 50.000 karakter terlalu panjang untuk ditampilkan: kotak teks berubah menjadi kartu berisi
   ukurannya, nilainya tetap dihitung dari seluruh teks, dan **Hapus teks** mengembalikan kotak teks yang kosong.
2. **Pilih algoritma** membuka daftar ke-40 algoritma, dalam tiga kelompok di atas; tiap algoritma memiliki
   tombol yang membuka halamannya di panduan. Baris terakhir daftar nilai, **Aktifkan algoritma lain**, membuka
   daftar yang sama. Algoritma yang diaktifkan diingat di perangkat.
3. Setiap nilai memiliki tombol salin, dan **Salin semua** menyalin semua nilai yang ditampilkan, satu nilai per
   baris (`SHA-256: …`). **Huruf besar** dan **Base64** mengubah cara nilai ditulis.
4. Teks di-hash sebagai UTF-8, persis seperti yang tertulis — termasuk spasi di awal dan akhir serta baris
   terakhir yang kosong. Jeda barisnya di-hash sebagai LF; dengan **Akhir baris Windows (CRLF)**, jeda baris
   di-hash sebagai CR LF, agar cocok dengan nilai yang dibuat dari file teks di Windows.
5. **Kunci HMAC** membuka kolom isian untuk kunci. Selama kolom itu terisi, nilai yang ditampilkan adalah nilai
   HMAC; algoritma yang tidak memiliki HMAC menampilkan **Tanpa HMAC**. Kunci berupa teks, dan dipakai sebagai
   byte UTF-8-nya.
6. **Nilai untuk dibandingkan** menerima nilai yang ditempel dalam bentuk mana pun yang disebutkan di atas.
   Jawabannya adalah **Cocok** beserta nama algoritmanya — barisnya di daftar nilai juga ditandai — atau
   **Tidak cocok**. Jika nilai itu tampak seperti nilai dari algoritma yang sedang nonaktif, alat ini
   menyebutkan algoritmanya, beserta tombol untuk mengaktifkannya.
7. MD2, MD4, MD5, dan SHA-1 diberi tanda **Rentan terhadap tabrakan**: keempatnya masih bisa menunjukkan apakah
   sebuah file rusak, tetapi tidak bisa menunjukkan apakah seseorang sengaja mengubahnya.
8. **Panduan algoritma**, tab kedua, menampilkan daftar algoritma dan menjelaskan algoritma yang dipilih dari
   daftar itu. Nama algoritma pada sebuah nilai di tab pertama membuka halaman algoritma itu.

## Menggunakannya di halaman

```html
<script type="module" src="hash-generator.js"></script>
<hash-generator></hash-generator>
```

Elemen ini tidak memiliki atribut sendiri.

- Bahasanya adalah `lang` milik elemen atau milik leluhur terdekatnya — biasanya `<html lang>` — dan ikut
  berubah bersamanya. Bahasa browser hanya dipakai jika tidak ada elemen yang menyatakan bahasa. Bahasa yang
  tersedia adalah `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Spanyol) `es-419` (Amerika Latin) `fr` `pt`
  (Portugal) `pt-br` (Brasil) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; tag seperti `zh-TW` atau
  `pt-BR` dipetakan ke bahasa yang sesuai.
- Terang atau gelap ditentukan oleh `color-scheme` CSS, yang secara default mengikuti setelan perangkat. Agar
  mengikuti mode gelap halaman, beri elemen itu `color-scheme`: `hash-generator { color-scheme: inherit; }`
  mengambil milik halaman, atau `hash-generator { color-scheme: dark; }` selama halaman dalam mode gelap.
  Browser tanpa `light-dark()` (Chrome dan Edge sebelum 123, Firefox sebelum 120, Safari sebelum 17.5)
  menampilkan warna terang.
- Elemen ini mengisi lebar yang diberikan wadahnya dan menata ulang dirinya saat lebar itu sempit.
- `localStorage` menyimpan satu item, `hash-generator:preferences`: algoritma yang diaktifkan, huruf besar,
  Base64, dan akhir baris. Teks, nama file, nilai hash, dan kunci tidak pernah disimpan.
- Alamat halaman menunjukkan tab mana yang terbuka: `?tab=algorithms` adalah panduan dan `&algorithm=sha256`
  adalah halaman satu algoritma, sehingga sebuah halaman panduan dapat ditautkan. Elemen ini menulis kedua
  parameter tersebut dengan `history.replaceState` dan membiarkan parameter lain apa adanya.
- Apa yang dilakukan pengguna dikirim keluar sebagai event `hash-generator` yang bubbling dan composed.
  `detail`-nya berisi jenis dan angka, tidak pernah teks, nama file, nilai hash, atau kunci:

  | `detail.type` | Dikirim                                                                                                                                                              | Field lain                                                                                                                                                              |
  | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `hash`        | saat nilai ditampilkan — untuk teks setelah teks itu tidak berubah selama 1.5 detik, untuk file seketika; tidak pernah dua kali berturut-turut untuk input yang sama | `method` (`text` `file`), `count` — jumlah nilai yang ditampilkan, `hmac` (`true` `false`), dan untuk file `size` (`under_1mb` `under_100mb` `under_1gb` `1gb_or_more`) |
  | `copy`        | saat sebuah nilai disalin                                                                                                                                            | `algorithm` (id seperti `sha256`, atau `all`)                                                                                                                           |
  | `verify`      | saat nilai yang ditempel selesai dibandingkan                                                                                                                        | `result` (`match` `mismatch` `not_computed` `no_hmac` `unknown_length` `unreadable`), dan `algorithm` jika hasilnya `match`                                             |
  | `algorithm`   | saat sebuah algoritma diaktifkan atau dinonaktifkan                                                                                                                  | `algorithm`, `action` (`on` `off`), `count` — jumlah algoritma yang aktif sesudahnya                                                                                    |
  | `option`      | saat sebuah opsi diubah                                                                                                                                              | `option` (`uppercase` `base64` `crlf`), `checked` (`true` `false`)                                                                                                      |
  | `cancel`      | saat penghitungan dihentikan                                                                                                                                         | `method` (`text` `file`)                                                                                                                                                |
  | `tab`         | saat sebuah tab dipilih                                                                                                                                              | `tab` (`hash` `algorithms`)                                                                                                                                             |
  | `explain`     | saat halaman sebuah algoritma dibuka                                                                                                                                 | `algorithm`, `placement` (`picker` `row` `list`)                                                                                                                        |

  `EVENT` dan tipe `HashEvent` diekspor.

Build buatan sendiri dapat menambahkan dua bagian ke alat ini. `buttonRowItem()` mengembalikan komponen Svelte
yang digambar di ujung baris di bawah kotak teks, dan `footer()` komponen yang digambar di bagian paling bawah;
masing-masing menerima bahasa yang sedang ditampilkan (`{ language }`) dan berada di dalam shadow root alat ini,
dengan warna-warnanya:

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

`src/app/index.ts` tidak mendaftarkan apa pun, sehingga subkelas dapat memakai nama `hash-generator`. Kode
sumber ditulis dengan alias path yang ditetapkan di `vite.config.ts` (`$domain`, `$data`, `$presentation`,
`$ui`); build yang mengompilasinya memerlukan alias yang sama.

## Struktur

```
src/
├── domain/         algoritma dan fakta-faktanya, cara teks menjadi byte, cara nilai ditulis, pembacaan nilai yang ditempel (tanpa input atau output)
├── data/           penghitungan hash — hash-wasm dan algoritma yang ditulis di sini — Web Worker, localStorage, clipboard, alamat dan bahasa halaman
├── presentation/   apa yang digambar antarmuka: nilai dan keadaannya, tab, event, bahasa
├── ui/             antarmuka (Svelte), teksnya dalam 22 bahasa (words/), panduan algoritma dalam 22 bahasa (explain/), diagram
└── app/            elemen <hash-generator> — index.ts adalah API publik dan tidak mendaftarkan apa pun, main.ts adalah titik masuk bundle
tests/              Vitest — nilai uji untuk setiap algoritma, input yang diberikan sepotong demi sepotong, teks dan notasi, nilai yang ditempel, teks antarmuka dan panduan
scripts/            pemeriksaan bahwa setiap import mengarah ke dalam: ui → presentation → domain ← data
licenses/           pemberitahuan lisensi algoritma di dalam hash-wasm serta lisensi ikon di bagian atas (CC BY-SA 4.0)
docs/               file-file README ini
index.html          halaman demo
```

Hanya `data` yang mengimpor hash-wasm, dan hanya `ui` serta `app` yang mengimpor Svelte; `npm run check`
memastikannya. Teks antarmuka dan panduan tiap bahasa memiliki kunci dan placeholder yang sama dengan bahasa
Inggris; pemeriksa tipe dan pengujian juga memastikan hal itu.

## Batasan

- Hash kata sandi — bcrypt, scrypt, Argon2, PBKDF2 — tidak ada di sini. Hash semacam itu memerlukan salt dan
  faktor biaya, dan merupakan urusan alat lain.
- Satu file pada satu waktu. Folder tidak dibaca.
- Teks selalu di-hash sebagai UTF-8 dan semua jeda barisnya ditulis dengan satu cara. Untuk menghitung hash byte
  lain — UTF-16, akhir baris campuran — simpan byte itu sebagai file, lalu hitung hash file tersebut.
- Kunci HMAC berupa teks. Kunci yang diberikan sebagai byte heksadesimal tidak dapat dimasukkan.
- SHAKE128 dan SHAKE256 menghasilkan 256 dan 512 bit; BLAKE2b, BLAKE2s, dan BLAKE3 menghasilkan 512, 256, dan
  256 bit. Panjang output lain, serta mode berkunci BLAKE2 dan BLAKE3, tidak disediakan.
- CRC-16 dan CRC-64 memiliki banyak varian; yang ada di sini hanya keempat CRC-16 di atas dan CRC-64/XZ.
- Semakin banyak algoritma yang diaktifkan, semakin lama file besar diproses: setiap potongan file melewati tiap
  algoritma itu secara bergiliran.

## Lisensi

MIT — lihat [LICENSE](../LICENSE). Lisensi hash-wasm, algoritma di dalamnya, dan Svelte ada di
`THIRD_PARTY_LICENSES.txt`, yang ditulis oleh proses build; pemberitahuan lisensi algoritma-algoritma itu juga
ada di [`licenses/hash-wasm-algorithms.txt`](../licenses/hash-wasm-algorithms.txt).
Ikon di bagian atas: CC BY-SA 4.0 — lihat [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
