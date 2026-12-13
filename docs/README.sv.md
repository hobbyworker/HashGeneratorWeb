<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Appsymbol"></p>

<h1 align="center">Hashgenerator för webben</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <img alt="WebAssembly" src="https://img.shields.io/badge/WebAssembly-hash--wasm-654FF0?logo=webassembly&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/sv/services/hash-generator/">Webbplats</a> · <a href="https://hobbyworker.me/sv/projects/hash-generator/">Blogg</a> · <a href="mailto:support@hobbyworker.me">Kontakt</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <b>Svenska</b> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

En webbkomponent som beräknar hashvärdena för en text eller en fil med många algoritmer på en gång – MD5, SHA-1,
SHA-256 och SHA-512 till att börja med, och vilken som helst av 40 när den har slagits på – och jämför dem med
ett värde som klistrats in från en nedladdningssida. En fil läses en enda gång, en del i taget, i en Web Worker,
så även en fil på flera gigabyte fungerar och sidan fortsätter att svara. Allt sker i webbläsaren: texten,
filen, värdena och nyckeln skickas aldrig någonstans.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Hashgenerator med 'The quick brown fox jumps over the lazy dog' inskrivet: värdena för MD5, SHA-1, SHA-256 och SHA-512, vart och ett med en kopieringsknapp, och ett inklistrat värde som visar sig stämma med SHA-256">
  </picture>
</p>

| Grupp                                     | Algoritmer                                                                                                                                                                                                                                                                                                      |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kryptografiska hashfunktioner             | MD2 · MD4 · MD5 · SHA-1 · SHA-224 · SHA-256 · SHA-384 · SHA-512 · SHA-512/224 · SHA-512/256 · SHA3-224 · SHA3-256 · SHA3-384 · SHA3-512 · SHAKE128 · SHAKE256 · Keccak-224 · Keccak-256 · Keccak-384 · Keccak-512 · BLAKE2b-512 · BLAKE2s-256 · BLAKE3 · RIPEMD-160 · RIPEMD-256 · RIPEMD-320 · Whirlpool · SM3 |
| Kontrollsummor                            | CRC-16/ARC · CRC-16/CCITT-FALSE · CRC-16/MODBUS · CRC-16/XMODEM · CRC-32 · CRC-32C · CRC-64/XZ · Adler-32                                                                                                                                                                                                       |
| Snabba hashfunktioner (inte för säkerhet) | xxHash32 · xxHash64 · XXH3-64 · XXH3-128                                                                                                                                                                                                                                                                        |

- **Jämförelse** – klistra in det värde som en nedladdningssida anger, så säger verktyget vilken algoritm det
  stämmer med, eller att det inte stämmer med någon. Det läser ett rent värde med versaler eller gemener, ett
  värde med etikett (`sha256:…`, `SHA256 (file.iso) = …`), en rad från `sha256sum` eller `md5sum`, ett
  Subresource Integrity-värde (`sha384-…`), Base64 samt utdata från `certutil` och `Get-FileHash` i Windows.
- **HMAC** – när en nyckel har skrivits in ger de kryptografiska hashfunktionerna HMAC-värden i stället.
  Kontrollsummorna, de snabba hashfunktionerna och SHAKE har ingen HMAC. Nyckeln sparas aldrig.
- **Notation** – hexadecimalt med gemener eller versaler, eller Base64.
- **Algoritmguide** – en andra flik förklarar varje algoritm: fakta om den, ett diagram över dess struktur, hur
  den beräknas steg för steg, hur säker den är, var den används och vilka den är besläktad med.

<p align="center"><img src="../.github/guide.png" width="720" alt="Fliken Algoritmguide öppen på SHA-256: listan över algoritmer till vänster och till höger en tabell med fakta – strukturen Merkle–Damgård, block om 512 bitar, 64 rundor – ovanför ett diagram över block som går genom kompressionsfunktionen"></p>

De flesta algoritmerna kommer från [hash-wasm](https://github.com/Daninet/hash-wasm), i WebAssembly. De som
saknas där – MD2, SHA-512/224, SHA-512/256, SHAKE128, SHAKE256, RIPEMD-256, RIPEMD-320 och de fyra
CRC-16-varianterna – är skrivna här i TypeScript. Varje algoritm testas mot publicerade testvektorer.

Verktyget finns på 22 språk – engelska, koreanska, japanska, kinesiska (förenklad och traditionell), tyska,
spanska (Spanien och Latinamerika), franska, italienska, portugisiska (Portugal och Brasilien), nederländska,
svenska, polska, ryska, turkiska, arabiska, hindi, thai, indonesiska och vietnamesiska – och följer språket på
den sida där det ligger. För andra språk visas engelska. Färgerna följer enhetens ljusa eller mörka inställning,
eller sidans egen när sidan skickar den vidare.

Källkoden i det här arkivet är MIT-licensierad. Ikonen högst upp visas som referens: den omfattas inte av
MIT-licensen utan av CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), och byggen från det
här arkivet innehåller den inte.

## Prova

Hashgenerator finns på [hobbyworker.me](https://hobbyworker.me/sv/services/hash-generator/), på alla 22 språk.

## Krav

- En aktuell webbläsare: Chrome eller Edge 111 eller senare, Safari 16.4 eller senare, Firefox 114 eller senare.
- Verktyget kontaktar ingenting: det gör inga anrop utöver att läsa in sina egna filer. En Content Security
  Policy måste tillåta de filerna och WebAssembly (`script-src 'self' 'wasm-unsafe-eval'`), workern
  (`worker-src 'self'`, eller `script-src` där `worker-src` inte har angetts) och de stilar som elementet lägger
  i sin egen shadow root (`style-src 'unsafe-inline'`).

## Bygga

```sh
npm install
npm run dev     # demosidan på port 5186, med växlare för språk, tema och bredd
npm test        # enhetstester (Vitest)
npm run build   # dist/hash-generator.js, dess chunkar och THIRD_PARTY_LICENSES.txt
```

Bygge och tester har kontrollerats med Node.js 24.

`dist/hash-generator.js` är en ES-modul som innehåller Svelte och registrerar `<hash-generator>` när den läses
in. Bredvid den ligger dess chunkar, som läses in vid behov: workern som beräknar hashvärdena
(`hash-generator-worker-….js`, med hash-wasm inuti), texterna för varje språk utom engelska
(`hash-generator-ko-….js`) och varje språks algoritmguide (`hash-generator-explain-ko-….js`). Håll dem i en och
samma mapp, och skicka med `THIRD_PARTY_LICENSES.txt`.

## Användning

1. Skriv eller klistra in en text, så visas värdena medan du skriver. Eller släpp en fil på textrutan, klistra
   in en fil eller tryck på **Välj en fil**: textrutan förvandlas till filens kort, och **Ta bort filen** tar
   tillbaka textrutan. För en stor fil visas hur långt beräkningen har kommit, tillsammans med **Avbryt**.
   En text på mer än 50 000 tecken är för lång för att visas: textrutan förvandlas till ett kort med dess storlek,
   värdena beräknas ändå på hela texten, och **Rensa texten** tar tillbaka den tomma textrutan.
2. **Välj algoritmer** öppnar listan över alla 40, i de tre grupperna ovan; var och en har en knapp som öppnar
   dess sida i guiden. Den sista raden bland värdena, **Slå på andra algoritmer**, öppnar samma lista. Enheten
   kommer ihåg vilka algoritmer som är påslagna.
3. Varje värde har en kopieringsknapp, och **Kopiera alla** kopierar alla värden som visas, ett per rad
   (`SHA-256: …`). **Versaler** och **Base64** ändrar hur värdena skrivs.
4. En text hashas som UTF-8, precis som den är skriven – inklusive blanksteg i början och slutet och en tom
   sista rad. Radbrytningarna hashas som LF; **Windows-radbrytningar (CRLF)** hashar dem som CR LF, så att
   värdet stämmer med ett som tagits fram ur en textfil i Windows.
5. **HMAC-nyckel** öppnar ett fält för en nyckel. Så länge fältet innehåller en nyckel är värdena HMAC-värden;
   en algoritm utan HMAC visar **Ingen HMAC**. Nyckeln är text och används som sina UTF-8-byte.
6. **Värde att jämföra** tar emot ett värde som klistras in i någon av formerna ovan. Svaret är **Stämmer**
   följt av algoritmens namn – även dess rad bland värdena markeras – eller **Stämmer inte**. När värdet ser ut
   att höra till en algoritm som inte är påslagen säger verktyget vilken, med en knapp som slår på den.
7. MD2, MD4, MD5 och SHA-1 är märkta **Sårbar för kollisioner**: de visar fortfarande om en fil har skadats, men
   inte om någon har ändrat den med avsikt.
8. **Algoritmguide**, den andra fliken, listar algoritmerna och förklarar den som valts i listan.
   Algoritmnamnet vid ett värde på den första fliken öppnar algoritmens sida.

## Användning på en sida

```html
<script type="module" src="hash-generator.js"></script>
<hash-generator></hash-generator>
```

Elementet har inga egna attribut.

- Språket är elementets `lang` eller den närmaste förfaderns – oftast `<html lang>` – och följer med när det
  ändras. Bara när inget element anger något språk används webbläsarens språk. Språken är `en` `ko` `ja`
  `zh-hans` `zh-hant` `id` `es` (Spanien) `es-419` (Latinamerika) `fr` `pt` (Portugal) `pt-br` (Brasilien) `vi`
  `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; taggar som `zh-TW` eller `pt-BR` mappas till rätt språk.
- Ljust eller mörkt kommer från CSS-egenskapen `color-scheme`, som standard enhetens inställning. Om elementet
  ska följa sidans mörka läge ger du det ett eget värde: `hash-generator { color-scheme: inherit; }` tar över
  sidans, eller `hash-generator { color-scheme: dark; }` medan sidan är mörk. Webbläsare utan `light-dark()`
  (Chrome och Edge före 123, Firefox före 120, Safari före 17.5) visar de ljusa färgerna.
- Elementet fyller den bredd som dess behållare ger det och ordnar om sig när den är smal.
- `localStorage` innehåller en enda post, `hash-generator:preferences`: de påslagna algoritmerna, versaler,
  Base64 och radbrytningen. Texten, filens namn, värdena och nyckeln sparas aldrig.
- Sidans adress anger vilken flik som är öppen: `?tab=algorithms` är guiden och `&algorithm=sha256` en enskild
  algoritms sida, så det går att länka till en sida i guiden. Elementet skriver de två parametrarna med
  `history.replaceState` och låter alla andra parametrar vara.
- Det användaren gör skickas ut som händelsen `hash-generator`, som bubblar och är composed. Dess `detail`
  innehåller typer och tal, aldrig texten, ett filnamn, ett värde eller nyckeln:

  | `detail.type` | Skickas                                                                                                                                 | Övriga fält                                                                                                                                                     |
  | ------------- | --------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `hash`        | när värden visas – för en text när den har varit oförändrad i 1,5 sekunder, för en fil direkt; aldrig två gånger i rad för samma indata | `method` (`text` `file`), `count` – antalet visade värden, `hmac` (`true` `false`), och för en fil `size` (`under_1mb` `under_100mb` `under_1gb` `1gb_or_more`) |
  | `copy`        | när ett värde kopieras                                                                                                                  | `algorithm` (ett id som `sha256`, eller `all`)                                                                                                                  |
  | `verify`      | när ett inklistrat värde har jämförts                                                                                                   | `result` (`match` `mismatch` `not_computed` `no_hmac` `unknown_length` `unreadable`), och vid `match` även `algorithm`                                          |
  | `algorithm`   | när en algoritm slås på eller av                                                                                                        | `algorithm`, `action` (`on` `off`), `count` – antalet påslagna algoritmer efteråt                                                                               |
  | `option`      | när ett alternativ ändras                                                                                                               | `option` (`uppercase` `base64` `crlf`), `checked` (`true` `false`)                                                                                              |
  | `cancel`      | när en beräkning avbryts                                                                                                                | `method` (`text` `file`)                                                                                                                                        |
  | `tab`         | när en flik väljs                                                                                                                       | `tab` (`hash` `algorithms`)                                                                                                                                     |
  | `explain`     | när en algoritms sida öppnas                                                                                                            | `algorithm`, `placement` (`picker` `row` `list`)                                                                                                                |

  `EVENT` och typen `HashEvent` exporteras.

Ett eget bygge kan lägga till två delar i verktyget. `buttonRowItem()` ger en Svelte-komponent som ritas i
slutet av raden under textrutan, och `footer()` en som ritas längst ned; var och en får det språk som visas
(`{ language }`) och ligger inuti verktygets shadow root, i dess färger:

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

`src/app/index.ts` registrerar ingenting, så underklassen kan ta namnet `hash-generator`. Källkoden är skriven
med de sökvägsalias som ställs in i `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`); ett bygge som
kompilerar den behöver samma alias.

## Struktur

```
src/
├── domain/         algoritmerna och fakta om dem, hur en text blir byte, hur ett värde skrivs, läsning av ett inklistrat värde (ingen in- eller utmatning)
├── data/           hashning – hash-wasm och algoritmerna som är skrivna här – Web Worker, localStorage, urklipp, sidans adress och språk
├── presentation/   det som gränssnittet ritar: värdena och deras tillstånd, flikarna, händelserna, språket
├── ui/             gränssnittet (Svelte), dess texter på 22 språk (words/), algoritmguiden på 22 språk (explain/), diagrammen
└── app/            elementet <hash-generator> – index.ts är det publika API:et och registrerar ingenting, main.ts är bundelns ingångspunkt
tests/              Vitest – testvektorer för varje algoritm, indata som ges i delar, text och notation, inklistrade värden, texterna och guiden
scripts/            kontrollen av att varje import pekar inåt: ui → presentation → domain ← data
licenses/           licensmeddelandena för algoritmerna i hash-wasm och licensen för ikonen högst upp (CC BY-SA 4.0)
docs/               dessa README-filer
index.html          demosidan
```

Bara `data` importerar hash-wasm, och bara `ui` och `app` importerar Svelte; det kontrolleras av
`npm run check`. Varje språks texter och guide har samma nycklar och platshållare som de engelska; det
kontrolleras också, av typkontrollen och testerna.

## Begränsningar

- Lösenordshashar – bcrypt, scrypt, Argon2, PBKDF2 – finns inte här. De tar ett salt och en kostnad, och hör
  till ett annat verktyg.
- En fil åt gången. Mappar läses inte.
- En text hashas alltid som UTF-8 och alla dess radbrytningar skrivs på ett och samma sätt. För att hasha andra
  byte – UTF-16, blandade radbrytningar – sparar du dem som en fil och hashar filen.
- HMAC-nyckeln är text. En nyckel i form av hexadecimala byte kan inte anges.
- SHAKE128 och SHAKE256 ger 256 respektive 512 bitar; BLAKE2b, BLAKE2s och BLAKE3 ger 512, 256 respektive 256
  bitar. Andra utdatalängder, och lägena med nyckel i BLAKE2 och BLAKE3, erbjuds inte.
- CRC-16 och CRC-64 finns i många varianter; här finns bara de fyra CRC-16-varianterna ovan och CRC-64/XZ.
- Ju fler algoritmer som är påslagna, desto längre tid tar en stor fil: varje del av filen går genom var och en
  av dem i tur och ordning.

## Licens

MIT – se [LICENSE](../LICENSE). Licenserna för hash-wasm, för algoritmerna i det och för Svelte finns i
`THIRD_PARTY_LICENSES.txt`, som bygget skriver; algoritmernas licensmeddelanden finns också i
[`licenses/hash-wasm-algorithms.txt`](../licenses/hash-wasm-algorithms.txt).
Ikonen högst upp: CC BY-SA 4.0 – se [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
