<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="App-symbool"></p>

<h1 align="center">Hashgenerator voor het web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <img alt="WebAssembly" src="https://img.shields.io/badge/WebAssembly-hash--wasm-654FF0?logo=webassembly&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/nl/services/hash-generator/">Website</a> · <a href="https://hobbyworker.me/nl/projects/hash-generator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contact</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <b>Nederlands</b> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Een webcomponent die de hashwaarden van een tekst of een bestand met veel algoritmes tegelijk berekent – om te
beginnen met MD5, SHA-1, SHA-256 en SHA-512, en met elk van de 40 zodra het is aangezet – en ze vergelijkt met
een waarde die vanaf een downloadpagina is geplakt. Een bestand wordt in een Web Worker één keer gelezen, stuk
voor stuk, zodat ook een bestand van enkele gigabytes werkt en de pagina blijft reageren. Alles gebeurt in de
browser: de tekst, het bestand, de waarden en de sleutel worden nooit ergens naartoe gestuurd.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Hashgenerator met ‘The quick brown fox jumps over the lazy dog’ ingetypt: de waarden van MD5, SHA-1, SHA-256 en SHA-512, elk met een kopieerknop, en een geplakte waarde die blijkt overeen te komen met SHA-256">
  </picture>
</p>

| Groep                                 | Algoritmes                                                                                                                                                                                                                                                                                                      |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cryptografische hashes                | MD2 · MD4 · MD5 · SHA-1 · SHA-224 · SHA-256 · SHA-384 · SHA-512 · SHA-512/224 · SHA-512/256 · SHA3-224 · SHA3-256 · SHA3-384 · SHA3-512 · SHAKE128 · SHAKE256 · Keccak-224 · Keccak-256 · Keccak-384 · Keccak-512 · BLAKE2b-512 · BLAKE2s-256 · BLAKE3 · RIPEMD-160 · RIPEMD-256 · RIPEMD-320 · Whirlpool · SM3 |
| Controlesommen                        | CRC-16/ARC · CRC-16/CCITT-FALSE · CRC-16/MODBUS · CRC-16/XMODEM · CRC-32 · CRC-32C · CRC-64/XZ · Adler-32                                                                                                                                                                                                       |
| Snelle hashes (niet voor beveiliging) | xxHash32 · xxHash64 · XXH3-64 · XXH3-128                                                                                                                                                                                                                                                                        |

- **Vergelijken** – plak de waarde die op een downloadpagina staat, en de tool zegt met welk algoritme die
  overeenkomt, of dat die met geen enkel algoritme overeenkomt. De tool leest een losse waarde in hoofdletters
  of kleine letters, een waarde met een label (`sha256:…`, `SHA256 (file.iso) = …`), een regel van `sha256sum`
  of `md5sum`, een Subresource Integrity-waarde (`sha384-…`), Base64, en de uitvoer van `certutil` en
  `Get-FileHash` van Windows.
- **HMAC** – is er een sleutel ingevoerd, dan geven de cryptografische hashes in plaats daarvan HMAC-waarden. De
  controlesommen, de snelle hashes en SHAKE hebben geen HMAC. De sleutel wordt nooit bewaard.
- **Notatie** – hexadecimaal in kleine letters, in hoofdletters, of Base64.
- **Uitleg algoritmes** – een tweede tabblad legt elk algoritme uit: de kenmerken, een diagram van de structuur,
  de berekening stap voor stap, hoe veilig het is, waar het wordt gebruikt en waaraan het verwant is.

<p align="center"><img src="../.github/guide.png" width="720" alt="Het tabblad ‘Uitleg algoritmes’, geopend op SHA-256: links de lijst met algoritmes, en rechts een tabel met kenmerken – structuur Merkle–Damgård, blokken van 512 bits, 64 rondes – boven een diagram van blokken die door de compressiefunctie gaan"></p>

De meeste algoritmes komen uit [hash-wasm](https://github.com/Daninet/hash-wasm), in WebAssembly. Wat daarin
ontbreekt – MD2, SHA-512/224, SHA-512/256, SHAKE128, SHAKE256, RIPEMD-256, RIPEMD-320 en de vier
CRC-16-varianten – is hier in TypeScript geschreven. Elk algoritme wordt getest met gepubliceerde testvectoren.

De tool is beschikbaar in 22 talen – Engels, Koreaans, Japans, Chinees (vereenvoudigd en traditioneel), Duits,
Spaans (Spanje en Latijns-Amerika), Frans, Italiaans, Portugees (Portugal en Brazilië), Nederlands, Zweeds,
Pools, Russisch, Turks, Arabisch, Hindi, Thai, Indonesisch en Vietnamees – en volgt de taal van de pagina waarin
hij staat. Voor andere talen wordt Engels gebruikt. De kleuren volgen de instelling van het apparaat voor licht
of donker, of die van de pagina zelf wanneer de pagina die doorgeeft.

De broncode in deze repository valt onder de MIT-licentie. Het pictogram bovenaan staat er ter illustratie: het valt
niet onder de MIT-licentie maar onder CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), en
het zit niet in builds uit deze repository.

## Uitproberen

Hashgenerator draait op [hobbyworker.me](https://hobbyworker.me/nl/services/hash-generator/), in alle 22 talen.

## Vereisten

- Een recente browser: Chrome of Edge 111 of nieuwer, Safari 16.4 of nieuwer, Firefox 114 of nieuwer.
- Er wordt nergens verbinding mee gemaakt: de tool doet geen verzoeken, behalve om de eigen bestanden te laden.
  Een Content Security Policy moet die bestanden en WebAssembly toestaan
  (`script-src 'self' 'wasm-unsafe-eval'`), en ook de worker (`worker-src 'self'`, of `script-src` waar
  `worker-src` niet is ingesteld) en de stijlen die het element in zijn eigen shadow root zet
  (`style-src 'unsafe-inline'`).

## Bouwen

```sh
npm install
npm run dev     # de demopagina op poort 5186, met schakelaars voor taal, thema en breedte
npm test        # unittests (Vitest)
npm run build   # dist/hash-generator.js, de bijbehorende chunks en THIRD_PARTY_LICENSES.txt
```

Bouwen en testen zijn gecontroleerd met Node.js 24.

`dist/hash-generator.js` is een ES-module die Svelte bevat en bij het laden `<hash-generator>` registreert.
Ernaast staan de bijbehorende chunks, die worden geladen wanneer ze nodig zijn: de worker die de hashes berekent
(`hash-generator-worker-….js`, met hash-wasm erin), de teksten van elke taal behalve Engels
(`hash-generator-ko-….js`) en de uitleg van de algoritmes in elke taal (`hash-generator-explain-ko-….js`). Houd
ze bij elkaar in één map en lever `THIRD_PARTY_LICENSES.txt` mee.

## Gebruik

1. Typ of plak een tekst, en de waarden verschijnen terwijl je typt. Of sleep een bestand naar het tekstvak,
   plak er een, of druk op **Kies een bestand**: het tekstvak verandert in de kaart van het bestand, en
   **Verwijder het bestand** brengt het tekstvak terug. Bij een groot bestand zie je hoe ver de berekening is,
   met daarbij **Annuleer**.
   Een tekst van meer dan 50.000 tekens is te lang om te tonen: het tekstvak wordt een kaart met de grootte ervan, de
   waarden worden toch over de hele tekst berekend, en **Wis de tekst** brengt het lege tekstvak terug.
2. **Kies algoritmes** opent de lijst van alle 40, in de drie groepen hierboven; elk algoritme heeft een knop
   die de bijbehorende pagina in de uitleg opent. De laatste regel van de waarden,
   **Andere algoritmes aanzetten**, opent dezelfde lijst. De aangezette algoritmes worden op het apparaat
   onthouden.
3. Elke waarde heeft een kopieerknop, en **Kopieer alles** kopieert alle getoonde waarden, één per regel
   (`SHA-256: …`). **Hoofdletters** en **Base64** veranderen hoe de waarden worden geschreven.
4. Een tekst wordt gehasht als UTF-8, precies zoals hij er staat – inclusief spaties aan het begin en het eind
   en een lege laatste regel. De regeleinden worden gehasht als LF; **Windows-regeleinden (CRLF)** hasht ze als
   CR LF, zodat de waarde overeenkomt met een waarde die op Windows van een tekstbestand is berekend.
5. **HMAC-sleutel** opent een veld voor een sleutel. Zolang daar een sleutel in staat, zijn de waarden
   HMAC-waarden; bij een algoritme zonder HMAC staat **Geen HMAC**. De sleutel is tekst en wordt als UTF-8-bytes
   gebruikt.
6. **Waarde om te vergelijken** neemt een waarde aan die in een van de bovenstaande vormen is geplakt. Het
   antwoord is **Komt overeen** met de naam van het algoritme – ook de regel daarvan tussen de waarden wordt
   gemarkeerd – of **Komt niet overeen**. Lijkt de waarde op die van een algoritme dat uitstaat, dan zegt de
   tool welk algoritme dat is, met een knop die het aanzet.
7. MD2, MD4, MD5 en SHA-1 zijn gemarkeerd met **Kwetsbaar voor botsingen**: ze laten nog wel zien of een bestand
   beschadigd is, maar niet of iemand het met opzet heeft veranderd.
8. **Uitleg algoritmes**, het tweede tabblad, toont de lijst met algoritmes en legt het daarin gekozen
   algoritme uit. Op het eerste tabblad opent de naam van het algoritme bij een waarde de bijbehorende pagina.

## Gebruik in een pagina

```html
<script type="module" src="hash-generator.js"></script>
<hash-generator></hash-generator>
```

Het element heeft geen eigen attributen.

- De taal is de `lang` van het element of van de dichtstbijzijnde voorouder – meestal `<html lang>` – en
  verandert mee. Alleen als geen enkel element een taal opgeeft, wordt de taal van de browser gebruikt. De talen
  zijn `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Spanje) `es-419` (Latijns-Amerika) `fr` `pt` (Portugal)
  `pt-br` (Brazilië) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; tags zoals `zh-TW` of `pt-BR`
  worden omgezet.
- Licht of donker komt van de CSS-eigenschap `color-scheme`, standaard de instelling van het apparaat. Om de
  donkere modus van de pagina te volgen, geef je het element een eigen waarde:
  `hash-generator { color-scheme: inherit; }` neemt die van de pagina over, of
  `hash-generator { color-scheme: dark; }` zolang de pagina donker is. Browsers zonder `light-dark()` (Chrome en
  Edge vóór 123, Firefox vóór 120, Safari vóór 17.5) tonen de lichte kleuren.
- Het element vult de breedte die zijn container biedt en herschikt zichzelf wanneer die smal is.
- `localStorage` bewaart één item, `hash-generator:preferences`: de aangezette algoritmes, hoofdletters, Base64
  en het regeleinde. De tekst, de bestandsnaam, de waarden en de sleutel worden nooit bewaard.
- Het adres van de pagina zegt welk tabblad open is: `?tab=algorithms` is de uitleg en `&algorithm=sha256` de
  pagina van één algoritme, zodat er naar een pagina van de uitleg kan worden gelinkt. Het element schrijft de
  twee parameters met `history.replaceState` en laat alle andere parameters zoals ze zijn.
- Wat de gebruiker doet, gaat naar buiten als een `hash-generator`-event dat bubbelt en composed is. De `detail`
  daarvan bevat soorten en getallen, nooit de tekst, een bestandsnaam, een waarde of de sleutel:

  | `detail.type` | Verzonden                                                                                                                                                                 | Andere velden                                                                                                                                                  |
  | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `hash`        | wanneer er waarden worden getoond – bij een tekst zodra die 1,5 seconde hetzelfde is gebleven, bij een bestand meteen; nooit twee keer achter elkaar voor dezelfde invoer | `method` (`text` `file`), `count` – getoonde waarden, `hmac` (`true` `false`), en bij een bestand `size` (`under_1mb` `under_100mb` `under_1gb` `1gb_or_more`) |
  | `copy`        | wanneer een waarde wordt gekopieerd                                                                                                                                       | `algorithm` (een id zoals `sha256`, of `all`)                                                                                                                  |
  | `verify`      | wanneer een geplakte waarde is vergeleken                                                                                                                                 | `result` (`match` `mismatch` `not_computed` `no_hmac` `unknown_length` `unreadable`), en bij `match` het `algorithm`                                           |
  | `algorithm`   | wanneer een algoritme wordt aan- of uitgezet                                                                                                                              | `algorithm`, `action` (`on` `off`), `count` – daarna ingeschakelde algoritmes                                                                                  |
  | `option`      | wanneer een optie wordt gewijzigd                                                                                                                                         | `option` (`uppercase` `base64` `crlf`), `checked` (`true` `false`)                                                                                             |
  | `cancel`      | wanneer een berekening wordt gestopt                                                                                                                                      | `method` (`text` `file`)                                                                                                                                       |
  | `tab`         | wanneer een tabblad wordt gekozen                                                                                                                                         | `tab` (`hash` `algorithms`)                                                                                                                                    |
  | `explain`     | wanneer de pagina van een algoritme wordt geopend                                                                                                                         | `algorithm`, `placement` (`picker` `row` `list`)                                                                                                               |

  `EVENT` en het type `HashEvent` worden geëxporteerd.

Een eigen build kan twee onderdelen aan de tool toevoegen. `buttonRowItem()` geeft een Svelte-component die aan
het eind van de rij onder het tekstvak wordt getekend, en `footer()` een component die helemaal onderaan wordt
getekend; elk krijgt de getoonde taal mee (`{ language }`) en staat binnen de shadow root van de tool, in de
kleuren ervan:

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

`src/app/index.ts` registreert niets, zodat de subklasse de naam `hash-generator` kan aannemen. De broncode
gebruikt de padaliassen die in `vite.config.ts` zijn ingesteld (`$domain`, `$data`, `$presentation`, `$ui`); een
build die de broncode compileert, heeft dezelfde aliassen nodig.

## Structuur

```
src/
├── domain/         de algoritmes en hun kenmerken, hoe een tekst bytes wordt, hoe een waarde wordt geschreven, het lezen van een geplakte waarde (geen invoer of uitvoer)
├── data/           het hashen – hash-wasm en de hier geschreven algoritmes –, de Web Worker, localStorage, het klembord, het adres en de taal van de pagina
├── presentation/   wat de interface tekent: de waarden en hun toestanden, de tabbladen, de events, de taal
├── ui/             de interface (Svelte), de teksten ervan in 22 talen (words/), de uitleg van de algoritmes in 22 talen (explain/), de diagrammen
└── app/            het element <hash-generator> – index.ts is de publieke API en registreert niets, main.ts is het startpunt van de bundel
tests/              Vitest – testvectoren voor elk algoritme, invoer die in stukken wordt aangeleverd, tekst en notatie, geplakte waarden, de teksten en de uitleg
scripts/            de controle dat elke import naar binnen wijst: ui → presentation → domain ← data
licenses/           de licentievermeldingen van de algoritmes in hash-wasm en de licentie van het pictogram bovenaan (CC BY-SA 4.0)
docs/               deze README's
index.html          de demopagina
```

Alleen `data` importeert hash-wasm, en alleen `ui` en `app` importeren Svelte; `npm run check` controleert dat.
De teksten en de uitleg van elke taal hebben dezelfde sleutels en placeholders als het Engels; ook dat
controleren de typechecker en de tests.

## Beperkingen

- Wachtwoordhashes – bcrypt, scrypt, Argon2, PBKDF2 – zitten er niet in. Die werken met een salt en een
  kostenfactor, en horen in een andere tool thuis.
- Eén bestand tegelijk. Een map wordt niet gelezen.
- Een tekst wordt altijd als UTF-8 gehasht en de regeleinden worden allemaal op één manier geschreven. Om andere
  bytes te hashen – UTF-16, gemengde regeleinden – sla je ze op als bestand en hash je dat bestand.
- De HMAC-sleutel is tekst. Een sleutel in de vorm van hexadecimale bytes kan niet worden ingevoerd.
- SHAKE128 en SHAKE256 geven 256 en 512 bits; BLAKE2b, BLAKE2s en BLAKE3 geven 512, 256 en 256 bits. Andere
  uitvoerlengtes, en de modi met sleutel van BLAKE2 en BLAKE3, worden niet aangeboden.
- CRC-16 en CRC-64 hebben veel varianten; alleen de vier CRC-16-varianten hierboven en CRC-64/XZ zitten erin.
- Hoe meer algoritmes er aanstaan, hoe langer een groot bestand duurt: elk stuk van het bestand gaat om de beurt
  door elk van die algoritmes.

## Licentie

MIT – zie [LICENSE](../LICENSE). De licenties van hash-wasm, van de algoritmes daarin en van Svelte staan in
`THIRD_PARTY_LICENSES.txt`, dat door de build wordt geschreven; de vermeldingen van de algoritmes staan ook in
[`licenses/hash-wasm-algorithms.txt`](../licenses/hash-wasm-algorithms.txt).
Het pictogram bovenaan: CC BY-SA 4.0 – zie [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
