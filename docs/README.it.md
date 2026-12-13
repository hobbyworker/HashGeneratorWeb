<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Icona dell’app"></p>

<h1 align="center">Generatore di hash per il web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <img alt="WebAssembly" src="https://img.shields.io/badge/WebAssembly-hash--wasm-654FF0?logo=webassembly&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/it/services/hash-generator/">Sito web</a> · <a href="https://hobbyworker.me/it/projects/hash-generator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contatti</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <b>Italiano</b> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Un componente web che calcola i valori hash di un testo o di un file con molti algoritmi contemporaneamente —
all'inizio MD5, SHA-1, SHA-256 e SHA-512, e uno qualsiasi dei 40 una volta attivato — e li confronta con un
valore incollato da una pagina di download. Un file viene letto una sola volta, un pezzo alla volta, in un Web
Worker: così funziona anche con un file di diversi gigabyte e la pagina resta reattiva. Tutto avviene nel
browser: il testo, il file, i valori e la chiave non vengono mai inviati da nessuna parte.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Generatore di hash con il testo «The quick brown fox jumps over the lazy dog» inserito: i valori MD5, SHA-1, SHA-256 e SHA-512, ciascuno con un pulsante di copia, e un valore incollato che risulta corrispondere a SHA-256">
  </picture>
</p>

| Gruppo                             | Algoritmi                                                                                                                                                                                                                                                                                                       |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hash crittografici                 | MD2 · MD4 · MD5 · SHA-1 · SHA-224 · SHA-256 · SHA-384 · SHA-512 · SHA-512/224 · SHA-512/256 · SHA3-224 · SHA3-256 · SHA3-384 · SHA3-512 · SHAKE128 · SHAKE256 · Keccak-224 · Keccak-256 · Keccak-384 · Keccak-512 · BLAKE2b-512 · BLAKE2s-256 · BLAKE3 · RIPEMD-160 · RIPEMD-256 · RIPEMD-320 · Whirlpool · SM3 |
| Checksum                           | CRC-16/ARC · CRC-16/CCITT-FALSE · CRC-16/MODBUS · CRC-16/XMODEM · CRC-32 · CRC-32C · CRC-64/XZ · Adler-32                                                                                                                                                                                                       |
| Hash veloci (non per la sicurezza) | xxHash32 · xxHash64 · XXH3-64 · XXH3-128                                                                                                                                                                                                                                                                        |

- **Confronto**: incolla il valore riportato in una pagina di download e lo strumento indica a quale algoritmo
  corrisponde, oppure che non corrisponde a nessuno. Legge un valore semplice (in minuscolo o in maiuscolo), uno
  con etichetta (`sha256:…`, `SHA256 (file.iso) = …`), una riga di `sha256sum` o di `md5sum`, un valore
  Subresource Integrity (`sha384-…`), Base64 e l'output di `certutil` e di `Get-FileHash` di Windows.
- **HMAC**: se si inserisce una chiave, gli hash crittografici danno invece valori HMAC. I checksum, gli hash
  veloci e SHAKE non hanno HMAC. La chiave non viene mai salvata.
- **Notazione**: esadecimale minuscolo, oppure maiuscolo, oppure Base64.
- **Guida agli algoritmi**: una seconda scheda presenta, per ogni algoritmo, le caratteristiche, uno schema
  della struttura, come si calcola passo per passo, quanto è sicuro, dove si usa e con quali altri è
  imparentato.

<p align="center"><img src="../.github/guide.png" width="720" alt="La scheda «Guida agli algoritmi» aperta su SHA-256: a sinistra l'elenco degli algoritmi e a destra una tabella delle caratteristiche — struttura Merkle–Damgård, blocchi da 512 bit, 64 round — sopra uno schema dei blocchi che attraversano la funzione di compressione"></p>

La maggior parte degli algoritmi proviene da [hash-wasm](https://github.com/Daninet/hash-wasm), in WebAssembly.
Quelli che non ha — MD2, SHA-512/224, SHA-512/256, SHAKE128, SHAKE256, RIPEMD-256, RIPEMD-320 e i quattro CRC-16
— sono scritti qui in TypeScript. Ogni algoritmo è verificato con i vettori di test pubblicati.

Lo strumento è disponibile in 22 lingue — inglese, coreano, giapponese, cinese (semplificato e tradizionale),
tedesco, spagnolo (Spagna e America Latina), francese, italiano, portoghese (Portogallo e Brasile), olandese,
svedese, polacco, russo, turco, arabo, hindi, thailandese, indonesiano e vietnamita — e segue la lingua della
pagina in cui si trova. Per le altre lingue usa l'inglese. I suoi colori seguono l'impostazione chiara o scura
del dispositivo, oppure quella della pagina quando la pagina gliela passa.

Il codice sorgente di questo repository è distribuito con licenza MIT. L’icona in alto è mostrata solo a titolo
illustrativo: non è coperta dalla licenza MIT ma dalla licenza CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), e non è inclusa nelle build ottenute da questo
repository.

## Provalo

Il Generatore di hash è online su [hobbyworker.me](https://hobbyworker.me/it/services/hash-generator/), in tutte
le 22 lingue.

## Requisiti

- Un browser aggiornato: Chrome o Edge 111 o successivi, Safari 16.4 o successivi, Firefox 114 o successivi.
- Nessun server viene contattato: lo strumento non fa richieste oltre al caricamento dei propri file. Una
  Content Security Policy deve consentire quei file e WebAssembly (`script-src 'self' 'wasm-unsafe-eval'`), il
  worker (`worker-src 'self'`, oppure `script-src` dove `worker-src` non è impostato) e gli stili che l'elemento
  inserisce nel proprio shadow root (`style-src 'unsafe-inline'`).

## Compilazione

```sh
npm install
npm run dev     # la pagina demo sulla porta 5186, con i selettori di lingua, tema e larghezza
npm test        # test unitari (Vitest)
npm run build   # dist/hash-generator.js, i suoi chunk e THIRD_PARTY_LICENSES.txt
```

La compilazione e i test sono stati verificati con Node.js 24.

`dist/hash-generator.js` è un modulo ES che include Svelte e registra `<hash-generator>` al caricamento. Accanto
ci sono i suoi chunk, caricati quando servono: il worker che calcola gli hash (`hash-generator-worker-….js`, con
hash-wasm al suo interno), i testi di ogni lingua tranne l'inglese (`hash-generator-ko-….js`) e la guida agli
algoritmi di ogni lingua (`hash-generator-explain-ko-….js`). Tienili nella stessa cartella e distribuisci
insieme a loro `THIRD_PARTY_LICENSES.txt`.

## Uso

1. Scrivi o incolla un testo e i valori compaiono mentre scrivi. Oppure trascina un file sulla casella di testo,
   incollane uno o premi **Scegli un file**: la casella di testo diventa il riquadro del file, e
   **Rimuovi il file** la fa tornare. Per un file grande viene mostrato l'avanzamento del calcolo, con
   **Annulla**.
   Un testo di oltre 50.000 caratteri è troppo lungo per essere mostrato: la casella di testo diventa un riquadro con
   la sua dimensione, i valori vengono comunque calcolati su tutto il testo e **Cancella il testo** riporta la casella
   vuota.
2. **Scegli gli algoritmi** apre l'elenco di tutti e 40, nei tre gruppi indicati sopra; ognuno ha un pulsante
   che apre la sua pagina nella guida. L'ultima riga dei valori, **Attiva altri algoritmi**, apre lo stesso
   elenco. Gli algoritmi attivati vengono ricordati sul dispositivo.
3. Ogni valore ha un pulsante di copia, e **Copia tutto** copia tutti i valori mostrati, uno per riga
   (`SHA-256: …`). **Maiuscole** e **Base64** cambiano il modo in cui i valori sono scritti.
4. L'hash di un testo si calcola sulla sua codifica UTF-8, esattamente com'è scritto, compresi gli spazi
   all'inizio e alla fine e un'ultima riga vuota. Gli a capo vengono trattati come LF; con
   **Fine riga di Windows (CRLF)** vengono trattati come CR LF, per ottenere lo stesso valore di un file di
   testo creato su Windows.
5. **Chiave HMAC** apre un campo per una chiave. Finché ne contiene una, i valori sono valori HMAC; un algoritmo
   che non ha HMAC mostra **Senza HMAC**. La chiave è un testo, codificato in UTF-8.
6. **Valore da confrontare** accetta un valore incollato in una qualsiasi delle forme indicate sopra. La
   risposta è **Corrisponde** con il nome dell'algoritmo (viene evidenziata anche la sua riga tra i valori)
   oppure **Non corrisponde**. Quando il valore sembra quello di un algoritmo disattivato, lo strumento indica
   quale, con un pulsante che lo attiva.
7. MD2, MD4, MD5 e SHA-1 sono contrassegnati con **Vulnerabile alle collisioni**: servono ancora a capire se un
   file è danneggiato, ma non se qualcuno l'ha modificato di proposito.
8. **Guida agli algoritmi**, la seconda scheda, elenca gli algoritmi e spiega quello scelto dall'elenco.
   Nella prima scheda, il nome dell'algoritmo di un valore apre la sua pagina.

## Uso in una pagina

```html
<script type="module" src="hash-generator.js"></script>
<hash-generator></hash-generator>
```

L'elemento non ha attributi propri.

- La lingua è quella dell'attributo `lang` dell'elemento o dell'antenato più vicino — di solito `<html lang>` —
  e cambia insieme a esso. La lingua del browser viene usata solo quando nessun elemento ne dichiara una. Le
  lingue sono `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Spagna) `es-419` (America Latina) `fr` `pt`
  (Portogallo) `pt-br` (Brasile) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; tag come `zh-TW` o
  `pt-BR` vengono ricondotti a una di queste.
- La modalità chiara o scura dipende dalla proprietà CSS `color-scheme`, che per impostazione predefinita segue
  il dispositivo. Per seguire la modalità scura della pagina, impostala sull'elemento:
  `hash-generator { color-scheme: inherit; }` prende quella della pagina, oppure
  `hash-generator { color-scheme: dark; }` finché la pagina è scura. I browser senza `light-dark()` (Chrome ed
  Edge prima della versione 123, Firefox prima della 120, Safari prima della 17.5) mostrano i colori chiari.
- L'elemento occupa la larghezza che gli dà il contenitore e si ridispone quando è stretta.
- `localStorage` conserva una sola voce, `hash-generator:preferences`: gli algoritmi attivati, le maiuscole,
  Base64 e il fine riga. Il testo, il nome del file, i valori e la chiave non vengono mai conservati.
- L'indirizzo della pagina dice quale scheda è aperta: `?tab=algorithms` è la guida e `&algorithm=sha256` la
  pagina di un algoritmo, così si può creare un link a una pagina della guida. L'elemento scrive i due parametri
  con `history.replaceState` e lascia invariati tutti gli altri.
- Ciò che fa l'utente viene emesso come evento `hash-generator`, che risale il DOM (bubbling) e attraversa lo
  shadow root (composed). Il suo `detail` contiene tipi e numeri, mai il testo, il nome di un file, un valore o
  la chiave:

  | `detail.type` | Inviato                                                                                                                                                          | Altri campi                                                                                                                                                            |
  | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `hash`        | quando vengono mostrati i valori — per un testo, dopo che è rimasto invariato per 1,5 secondi; per un file, subito; mai due volte di seguito per lo stesso input | `method` (`text` `file`), `count` — il numero di valori mostrati, `hmac` (`true` `false`) e, per un file, `size` (`under_1mb` `under_100mb` `under_1gb` `1gb_or_more`) |
  | `copy`        | quando viene copiato un valore                                                                                                                                   | `algorithm` (un id come `sha256`, oppure `all`)                                                                                                                        |
  | `verify`      | quando un valore incollato è stato confrontato                                                                                                                   | `result` (`match` `mismatch` `not_computed` `no_hmac` `unknown_length` `unreadable`) e, con `match`, `algorithm`                                                       |
  | `algorithm`   | quando un algoritmo viene attivato o disattivato                                                                                                                 | `algorithm`, `action` (`on` `off`), `count` — il numero di algoritmi attivi dopo la modifica                                                                           |
  | `option`      | quando viene modificata un'opzione                                                                                                                               | `option` (`uppercase` `base64` `crlf`), `checked` (`true` `false`)                                                                                                     |
  | `cancel`      | quando un calcolo viene interrotto                                                                                                                               | `method` (`text` `file`)                                                                                                                                               |
  | `tab`         | quando viene scelta una scheda                                                                                                                                   | `tab` (`hash` `algorithms`)                                                                                                                                            |
  | `explain`     | quando viene aperta la pagina di un algoritmo                                                                                                                    | `algorithm`, `placement` (`picker` `row` `list`)                                                                                                                       |

  `EVENT` e il tipo `HashEvent` sono esportati.

Chi compila una propria variante può aggiungere due parti allo strumento. `buttonRowItem()` restituisce un
componente Svelte disegnato alla fine della riga sotto la casella di testo, e `footer()` uno disegnato in fondo;
ciascuno riceve la lingua mostrata (`{ language }`) e si trova dentro lo shadow root dello strumento, con i suoi
colori:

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

`src/app/index.ts` non registra nulla, quindi la sottoclasse può prendere il nome `hash-generator`. Il codice
sorgente usa gli alias di percorso definiti in `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`);
chi lo compila ha bisogno degli stessi alias.

## Struttura

```
src/
├── domain/         gli algoritmi e le loro caratteristiche, come un testo diventa byte, come si scrive un valore, la lettura di un valore incollato (nessun input/output)
├── data/           il calcolo degli hash (hash-wasm e gli algoritmi scritti qui), il Web Worker, localStorage, gli appunti, l'indirizzo e la lingua della pagina
├── presentation/   ciò che l'interfaccia disegna: i valori e i loro stati, le schede, gli eventi, la lingua
├── ui/             l'interfaccia (Svelte), i suoi testi in 22 lingue (words/), la guida agli algoritmi in 22 lingue (explain/), gli schemi
└── app/            l'elemento <hash-generator> — index.ts è l'API pubblica e non registra nulla, main.ts è il punto di ingresso del bundle
tests/              Vitest — vettori di test per ogni algoritmo, input fornito a pezzi, testo e notazione, valori incollati, i testi e la guida
scripts/            il controllo che ogni import punti verso l'interno: ui → presentation → domain ← data
licenses/           le note di licenza degli algoritmi contenuti in hash-wasm e la licenza dell’icona in alto (CC BY-SA 4.0)
docs/               questi README
index.html          la pagina demo
```

Solo `data` importa hash-wasm, e solo `ui` e `app` importano Svelte; `npm run check` lo verifica. I testi e la
guida di ogni lingua hanno le stesse chiavi e gli stessi segnaposto dell'inglese; lo verificano anche il
controllo dei tipi e i test.

## Limiti

- Gli hash per password — bcrypt, scrypt, Argon2, PBKDF2 — non ci sono. Richiedono un salt e un costo: sono
  materia per un altro strumento.
- Un file alla volta. Le cartelle non vengono lette.
- L'hash di un testo si calcola sempre sulla sua codifica UTF-8 e i suoi a capo sono scritti tutti allo stesso
  modo. Per calcolare l'hash di altri byte (UTF-16, fine riga misti), salvali in un file e calcola l'hash del
  file.
- La chiave HMAC è un testo. Non si può inserire una chiave espressa in byte esadecimali.
- SHAKE128 e SHAKE256 danno 256 e 512 bit; BLAKE2b, BLAKE2s e BLAKE3 danno 512, 256 e 256 bit. Altre lunghezze
  di output, e le modalità con chiave di BLAKE2 e BLAKE3, non sono disponibili.
- CRC-16 e CRC-64 hanno molte varianti; qui ci sono solo i quattro CRC-16 indicati sopra e CRC-64/XZ.
- Più algoritmi sono attivati, più tempo richiede un file grande: ogni pezzo del file passa per ciascuno di
  essi, uno dopo l'altro.

## Licenza

MIT — vedi [LICENSE](../LICENSE). Le licenze di hash-wasm, degli algoritmi al suo interno e di Svelte si trovano
in `THIRD_PARTY_LICENSES.txt`, scritto durante la compilazione; le note di licenza degli algoritmi sono anche in
[`licenses/hash-wasm-algorithms.txt`](../licenses/hash-wasm-algorithms.txt).
L’icona in alto: CC BY-SA 4.0 – vedi [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
