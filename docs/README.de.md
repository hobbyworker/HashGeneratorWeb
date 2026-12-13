<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="App-Symbol"></p>

<h1 align="center">Hash-Generator für das Web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <img alt="WebAssembly" src="https://img.shields.io/badge/WebAssembly-hash--wasm-654FF0?logo=webassembly&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/de/services/hash-generator/">Website</a> · <a href="https://hobbyworker.me/de/projects/hash-generator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Kontakt</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <b>Deutsch</b> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Eine Webkomponente, die die Hashwerte eines Texts oder einer Datei mit vielen Algorithmen auf einmal berechnet –
zunächst mit MD5, SHA-1, SHA-256 und SHA-512, nach dem Einschalten mit jedem der 40 – und sie mit einem Wert
vergleicht, der von einer Download-Seite eingefügt wurde. Eine Datei wird in einem Web Worker nur einmal und
Stück für Stück gelesen, sodass auch eine Datei von mehreren Gigabyte funktioniert und die Seite bedienbar
bleibt. Alles geschieht im Browser: Der Text, die Datei, die Werte und der Schlüssel werden nie irgendwohin
gesendet.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Hash-Generator mit der Eingabe „The quick brown fox jumps over the lazy dog“: die Werte für MD5, SHA-1, SHA-256 und SHA-512, jeweils mit einer Schaltfläche zum Kopieren, und ein eingefügter Wert, der mit SHA-256 übereinstimmt">
  </picture>
</p>

| Gruppe                                         | Algorithmen                                                                                                                                                                                                                                                                                                     |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kryptografische Hashfunktionen                 | MD2 · MD4 · MD5 · SHA-1 · SHA-224 · SHA-256 · SHA-384 · SHA-512 · SHA-512/224 · SHA-512/256 · SHA3-224 · SHA3-256 · SHA3-384 · SHA3-512 · SHAKE128 · SHAKE256 · Keccak-224 · Keccak-256 · Keccak-384 · Keccak-512 · BLAKE2b-512 · BLAKE2s-256 · BLAKE3 · RIPEMD-160 · RIPEMD-256 · RIPEMD-320 · Whirlpool · SM3 |
| Prüfsummen                                     | CRC-16/ARC · CRC-16/CCITT-FALSE · CRC-16/MODBUS · CRC-16/XMODEM · CRC-32 · CRC-32C · CRC-64/XZ · Adler-32                                                                                                                                                                                                       |
| Schnelle Hashfunktionen (nicht für Sicherheit) | xxHash32 · xxHash64 · XXH3-64 · XXH3-128                                                                                                                                                                                                                                                                        |

- **Vergleichen** – Fügt man den Wert ein, den eine Download-Seite angibt, sagt das Tool, mit welchem
  Algorithmus er übereinstimmt – oder dass er mit keinem übereinstimmt. Gelesen werden ein bloßer Wert in Groß-
  oder Kleinschreibung, ein Wert mit Bezeichnung (`sha256:…`, `SHA256 (file.iso) = …`), eine Zeile von
  `sha256sum` oder `md5sum`, ein Wert für Subresource Integrity (`sha384-…`), Base64 sowie die Ausgabe von
  `certutil` und `Get-FileHash` unter Windows.
- **HMAC** – Ist ein Schlüssel eingegeben, liefern die kryptografischen Hashfunktionen stattdessen HMAC-Werte.
  Die Prüfsummen, die schnellen Hashfunktionen und SHAKE haben kein HMAC. Der Schlüssel wird nie gespeichert.
- **Schreibweise** – hexadezimal in Kleinbuchstaben, in Großbuchstaben oder Base64.
- **Algorithmen erklärt** – Ein zweiter Tab erklärt jeden Algorithmus: seine Eckdaten, ein Diagramm seiner
  Struktur, die Berechnung Schritt für Schritt, wie sicher er ist, wo er verwendet wird und womit er verwandt
  ist.

<p align="center"><img src="../.github/guide.png" width="720" alt="Der Tab „Algorithmen erklärt“, geöffnet bei SHA-256: links die Liste der Algorithmen, rechts eine Tabelle mit Eckdaten – Struktur Merkle–Damgård, Blöcke von 512 Bit, 64 Runden – über einem Diagramm, in dem Blöcke die Kompressionsfunktion durchlaufen"></p>

Die meisten Algorithmen stammen aus [hash-wasm](https://github.com/Daninet/hash-wasm) und laufen in WebAssembly.
Was dort fehlt – MD2, SHA-512/224, SHA-512/256, SHAKE128, SHAKE256, RIPEMD-256, RIPEMD-320 und die vier
CRC-16-Varianten –, ist hier in TypeScript geschrieben. Jeder Algorithmus wird mit veröffentlichten Testvektoren
geprüft.

Das Tool ist in 22 Sprachen verfügbar – Englisch, Koreanisch, Japanisch, Chinesisch (vereinfacht und
traditionell), Deutsch, Spanisch (Spanien und Lateinamerika), Französisch, Italienisch, Portugiesisch (Portugal
und Brasilien), Niederländisch, Schwedisch, Polnisch, Russisch, Türkisch, Arabisch, Hindi, Thai, Indonesisch und
Vietnamesisch – und richtet sich nach der Sprache der Seite, in der es steht. Bei anderen Sprachen erscheint es
auf Englisch. Seine Farben folgen der Hell- oder Dunkel-Einstellung des Geräts – oder der Einstellung der Seite,
wenn die Seite sie weitergibt.

Der Quellcode in diesem Repository steht unter der MIT-Lizenz. Das Symbol ganz oben dient nur der Anschauung: Es
fällt nicht unter die MIT-Lizenz, sondern unter CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)),
und Builds aus diesem Repository enthalten es nicht.

## Ausprobieren

Der Hash-Generator läuft auf [hobbyworker.me](https://hobbyworker.me/de/services/hash-generator/), in allen 22
Sprachen.

## Voraussetzungen

- Ein aktueller Browser: Chrome oder Edge ab Version 111, Safari ab 16.4, Firefox ab 114.
- Es gibt keine Verbindungen nach außen: Das Tool stellt keine Anfragen, außer um seine eigenen Dateien zu
  laden. Eine Content Security Policy muss diese Dateien und WebAssembly erlauben
  (`script-src 'self' 'wasm-unsafe-eval'`), außerdem den Worker (`worker-src 'self'`, oder `script-src`, wo
  `worker-src` nicht gesetzt ist) und die Styles, die das Element in seinen eigenen Shadow Root legt
  (`style-src 'unsafe-inline'`).

## Bauen

```sh
npm install
npm run dev     # die Demoseite auf Port 5186, mit Umschaltern für Sprache, Theme und Breite
npm test        # Unit-Tests (Vitest)
npm run build   # dist/hash-generator.js, seine Chunks und THIRD_PARTY_LICENSES.txt
```

Bauen und Testen wurden mit Node.js 24 geprüft.

`dist/hash-generator.js` ist ein ES-Modul, das Svelte enthält und beim Laden `<hash-generator>` registriert.
Daneben liegen seine Chunks, die bei Bedarf geladen werden: der Worker, der die Hashwerte berechnet
(`hash-generator-worker-….js`, mit hash-wasm darin), die Texte jeder Sprache außer Englisch
(`hash-generator-ko-….js`) und die Algorithmen-Erklärungen jeder Sprache (`hash-generator-explain-ko-….js`).
Alle gehören in denselben Ordner, und `THIRD_PARTY_LICENSES.txt` wird mit ihnen ausgeliefert.

## Verwendung

1. Text eingeben oder einfügen – die Werte erscheinen schon beim Tippen. Oder eine Datei auf das Textfeld
   ziehen, eine Datei einfügen oder auf **Datei auswählen** drücken: Das Textfeld wird zur Karte der Datei, und
   **Datei entfernen** bringt es zurück. Bei einer großen Datei ist zu sehen, wie weit die Berechnung ist; dazu
   gibt es **Abbrechen**.
   Ein Text mit mehr als 50.000 Zeichen ist zu lang zum Anzeigen: Das Textfeld wird zu einer Karte mit seiner Größe,
   die Werte werden trotzdem aus dem ganzen Text berechnet, und **Text löschen** bringt das leere Textfeld zurück.
2. **Algorithmen auswählen** öffnet die Liste aller 40, in den drei Gruppen von oben; jeder Algorithmus hat eine
   Schaltfläche, die seine Seite in den Erklärungen öffnet. Die letzte Zeile der Werte,
   **Andere Algorithmen einschalten**, öffnet dieselbe Liste. Die eingeschalteten Algorithmen bleiben auf dem
   Gerät gespeichert.
3. Jeder Wert hat eine Schaltfläche zum Kopieren, und **Alles kopieren** kopiert alle angezeigten Werte, einen
   pro Zeile (`SHA-256: …`). **Großbuchstaben** und **Base64** ändern die Schreibweise der Werte.
4. Ein Text wird als UTF-8 gehasht, genau so, wie er geschrieben ist – einschließlich Leerzeichen am Anfang und
   am Ende und einer leeren letzten Zeile. Seine Zeilenumbrüche werden als LF gehasht;
   **Windows-Zeilenumbrüche (CRLF)** hasht sie als CR LF, passend zu einem Wert, der unter Windows aus einer
   Textdatei berechnet wurde.
5. **HMAC-Schlüssel** öffnet ein Feld für einen Schlüssel. Solange dort einer steht, sind die Werte HMAC-Werte;
   bei einem Algorithmus ohne HMAC steht **Kein HMAC**. Der Schlüssel ist Text und wird als UTF-8-Bytes
   verwendet.
6. **Vergleichswert** nimmt einen Wert entgegen, der in einer der oben genannten Formen eingefügt wird. Die
   Antwort lautet **Übereinstimmung** mit dem Namen des Algorithmus – auch dessen Zeile unter den Werten wird
   markiert – oder **Keine Übereinstimmung**. Sieht der Wert aus wie der eines ausgeschalteten Algorithmus,
   nennt das Tool diesen und zeigt eine Schaltfläche, die ihn einschaltet.
7. MD2, MD4, MD5 und SHA-1 sind als **Anfällig für Kollisionen** markiert: Sie zeigen weiterhin, ob eine Datei
   beschädigt wurde, aber nicht, ob jemand sie absichtlich verändert hat.
8. **Algorithmen erklärt**, der zweite Tab, listet die Algorithmen auf und erklärt den in der Liste
   ausgewählten. Im ersten Tab öffnet der Name des Algorithmus an einem Wert die zugehörige Seite.

## Einbinden in eine Seite

```html
<script type="module" src="hash-generator.js"></script>
<hash-generator></hash-generator>
```

Das Element hat keine eigenen Attribute.

- Die Sprache ist das `lang` des Elements oder des nächsten Vorfahren – meist `<html lang>` – und ändert sich
  mit ihm. Nur wenn kein Element eine Sprache angibt, wird die Sprache des Browsers verwendet. Die Sprachen sind
  `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Spanien) `es-419` (Lateinamerika) `fr` `pt` (Portugal) `pt-br`
  (Brasilien) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; Tags wie `zh-TW` oder `pt-BR` werden
  zugeordnet.
- Hell oder dunkel ergibt sich aus der CSS-Eigenschaft `color-scheme`, standardmäßig aus der Einstellung des
  Geräts. Soll das Element dem Dunkelmodus der Seite folgen, braucht es einen eigenen Wert:
  `hash-generator { color-scheme: inherit; }` übernimmt den der Seite, oder
  `hash-generator { color-scheme: dark; }`, solange die Seite dunkel ist. Browser ohne `light-dark()` (Chrome
  und Edge vor 123, Firefox vor 120, Safari vor 17.5) zeigen die hellen Farben.
- Das Element füllt die Breite, die sein Container ihm gibt, und ordnet sich neu an, wenn sie schmal ist.
- `localStorage` enthält einen einzigen Eintrag, `hash-generator:preferences`: die eingeschalteten Algorithmen,
  Großbuchstaben, Base64 und den Zeilenumbruch. Der Text, der Dateiname, die Werte und der Schlüssel werden nie
  gespeichert.
- Die Adresse der Seite gibt an, welcher Tab offen ist: `?tab=algorithms` steht für die Erklärungen und
  `&algorithm=sha256` für die Seite eines Algorithmus, sodass sich eine Seite der Erklärungen verlinken lässt.
  Das Element schreibt die beiden Parameter mit `history.replaceState` und lässt alle anderen Parameter, wie sie
  sind.
- Was Nutzerinnen und Nutzer tun, geht als `hash-generator`-Event nach außen, das bubbelt und composed ist. Sein
  `detail` enthält Arten und Zahlen, nie den Text, einen Dateinamen, einen Wert oder den Schlüssel:

  | `detail.type` | Gesendet                                                                                                                                                                | Weitere Felder                                                                                                                                                 |
  | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `hash`        | wenn Werte angezeigt werden – bei einem Text, sobald er 1,5 Sekunden unverändert geblieben ist, bei einer Datei sofort; nie zweimal hintereinander für dieselbe Eingabe | `method` (`text` `file`), `count` – angezeigte Werte, `hmac` (`true` `false`) und bei einer Datei `size` (`under_1mb` `under_100mb` `under_1gb` `1gb_or_more`) |
  | `copy`        | wenn ein Wert kopiert wird                                                                                                                                              | `algorithm` (eine ID wie `sha256` oder `all`)                                                                                                                  |
  | `verify`      | wenn ein eingefügter Wert verglichen wurde                                                                                                                              | `result` (`match` `mismatch` `not_computed` `no_hmac` `unknown_length` `unreadable`) und bei `match` der `algorithm`                                           |
  | `algorithm`   | wenn ein Algorithmus ein- oder ausgeschaltet wird                                                                                                                       | `algorithm`, `action` (`on` `off`), `count` – danach eingeschaltete Algorithmen                                                                                |
  | `option`      | wenn eine Option geändert wird                                                                                                                                          | `option` (`uppercase` `base64` `crlf`), `checked` (`true` `false`)                                                                                             |
  | `cancel`      | wenn eine Berechnung abgebrochen wird                                                                                                                                   | `method` (`text` `file`)                                                                                                                                       |
  | `tab`         | wenn ein Tab gewählt wird                                                                                                                                               | `tab` (`hash` `algorithms`)                                                                                                                                    |
  | `explain`     | wenn die Seite eines Algorithmus geöffnet wird                                                                                                                          | `algorithm`, `placement` (`picker` `row` `list`)                                                                                                               |

  `EVENT` und der Typ `HashEvent` werden exportiert.

Ein eigener Build kann dem Tool zwei Teile hinzufügen. `buttonRowItem()` liefert eine Svelte-Komponente, die am
Ende der Zeile unter dem Textfeld gezeichnet wird, und `footer()` eine, die ganz unten gezeichnet wird; beide
bekommen die gerade angezeigte Sprache (`{ language }`) und liegen im Shadow Root des Tools, in dessen Farben:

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

`src/app/index.ts` registriert nichts, sodass die Unterklasse den Namen `hash-generator` übernehmen kann. Der
Quelltext verwendet die Pfad-Aliase, die in `vite.config.ts` gesetzt sind (`$domain`, `$data`, `$presentation`,
`$ui`); ein Build, der ihn kompiliert, braucht dieselben.

## Aufbau

```
src/
├── domain/         die Algorithmen und ihre Eckdaten, wie aus Text Bytes werden, wie ein Wert geschrieben wird, das Lesen eines eingefügten Werts (keine Ein- oder Ausgabe)
├── data/           das Hashen – hash-wasm und die hier geschriebenen Algorithmen –, der Web Worker, localStorage, die Zwischenablage, Adresse und Sprache der Seite
├── presentation/   was die Oberfläche zeichnet: die Werte und ihre Zustände, die Tabs, die Events, die Sprache
├── ui/             die Oberfläche (Svelte), ihre Texte in 22 Sprachen (words/), die Algorithmen-Erklärungen in 22 Sprachen (explain/), die Diagramme
└── app/            das Element <hash-generator> – index.ts ist die öffentliche API und registriert nichts, main.ts ist der Einstiegspunkt des Bundles
tests/              Vitest – Testvektoren für jeden Algorithmus, stückweise übergebene Eingabe, Text und Schreibweise, eingefügte Werte, die Texte und die Erklärungen
scripts/            die Prüfung, dass jeder Import nach innen zeigt: ui → presentation → domain ← data
licenses/           die Lizenzhinweise der Algorithmen in hash-wasm und die Lizenz des Symbols ganz oben (CC BY-SA 4.0)
docs/               diese READMEs
index.html          die Demoseite
```

Nur `data` importiert hash-wasm, und nur `ui` und `app` importieren Svelte; `npm run check` stellt das sicher.
Die Texte und die Erklärungen jeder Sprache haben dieselben Schlüssel und Platzhalter wie die englischen; auch
das stellen die Typprüfung und die Tests sicher.

## Einschränkungen

- Passwort-Hashfunktionen – bcrypt, scrypt, Argon2, PBKDF2 – sind nicht dabei. Sie brauchen ein Salt und einen
  Kostenfaktor und gehören in ein anderes Tool.
- Jeweils nur eine Datei. Ein Ordner wird nicht gelesen.
- Ein Text wird immer als UTF-8 gehasht, und seine Zeilenumbrüche werden alle auf dieselbe Weise geschrieben. Um
  andere Bytes zu hashen – UTF-16, gemischte Zeilenumbrüche –, speichert man sie als Datei und hasht die Datei.
- Der HMAC-Schlüssel ist Text. Ein Schlüssel in Form hexadezimaler Bytes lässt sich nicht eingeben.
- SHAKE128 und SHAKE256 liefern 256 und 512 Bit; BLAKE2b, BLAKE2s und BLAKE3 liefern 512, 256 und 256 Bit.
  Andere Ausgabelängen und die Modi mit Schlüssel von BLAKE2 und BLAKE3 werden nicht angeboten.
- Von CRC-16 und CRC-64 gibt es viele Varianten; hier sind nur die vier CRC-16-Varianten von oben und CRC-64/XZ
  enthalten.
- Je mehr Algorithmen eingeschaltet sind, desto länger dauert eine große Datei: Jedes Stück der Datei durchläuft
  sie alle nacheinander.

## Lizenz

MIT – siehe [LICENSE](../LICENSE). Die Lizenzen von hash-wasm, der darin enthaltenen Algorithmen und von Svelte
stehen in `THIRD_PARTY_LICENSES.txt`, das der Build schreibt; die Hinweise zu den Algorithmen stehen außerdem in
[`licenses/hash-wasm-algorithms.txt`](../licenses/hash-wasm-algorithms.txt).
Das Symbol ganz oben: CC BY-SA 4.0 – siehe [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
