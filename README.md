<p align="center"><img src=".github/icon.png" width="128" height="128" alt="App icon"></p>

<h1 align="center">Hash generator for the web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <img alt="WebAssembly" src="https://img.shields.io/badge/WebAssembly-hash--wasm-654FF0?logo=webassembly&logoColor=white">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/en/services/hash-generator/">Website</a> · <a href="https://hobbyworker.me/en/projects/hash-generator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contact</a></p>

<p align="center"><b>English</b> · <a href="docs/README.ko.md">한국어</a> · <a href="docs/README.ar.md">العربية</a> · <a href="docs/README.de.md">Deutsch</a> · <a href="docs/README.es.md">Español (España)</a> · <a href="docs/README.es-419.md">Español (Latinoamérica)</a> · <a href="docs/README.fr.md">Français</a> · <a href="docs/README.hi.md">हिन्दी</a> · <a href="docs/README.id.md">Bahasa Indonesia</a> · <a href="docs/README.it.md">Italiano</a> · <a href="docs/README.ja.md">日本語</a> · <a href="docs/README.nl.md">Nederlands</a> · <a href="docs/README.pl.md">Polski</a> · <a href="docs/README.pt-BR.md">Português (Brasil)</a> · <a href="docs/README.pt-PT.md">Português (Portugal)</a> · <a href="docs/README.ru.md">Русский</a> · <a href="docs/README.sv.md">Svenska</a> · <a href="docs/README.th.md">ไทย</a> · <a href="docs/README.tr.md">Türkçe</a> · <a href="docs/README.vi.md">Tiếng Việt</a> · <a href="docs/README.zh-Hans.md">简体中文</a> · <a href="docs/README.zh-Hant.md">繁體中文</a></p>

A web component that calculates the hash values of a text or a file with many algorithms at once — MD5, SHA-1,
SHA-256 and SHA-512 to begin with, and any of 40 once turned on — and compares them with a value pasted from a
download page. A file is read once, a piece at a time, in a Web Worker, so a file of several gigabytes works
and the page stays responsive. Everything happens in the browser: the text, the file, the values and the key
are never sent anywhere.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/screenshot-dark.png">
    <img src=".github/screenshot.png" width="720" alt="Hash Generator with 'The quick brown fox jumps over the lazy dog' typed in: the MD5, SHA-1, SHA-256 and SHA-512 values, each with a copy button, and a pasted value found to match SHA-256">
  </picture>
</p>

| Group                          | Algorithms                                                                                                                                                                                                                                                                                                      |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cryptographic hashes           | MD2 · MD4 · MD5 · SHA-1 · SHA-224 · SHA-256 · SHA-384 · SHA-512 · SHA-512/224 · SHA-512/256 · SHA3-224 · SHA3-256 · SHA3-384 · SHA3-512 · SHAKE128 · SHAKE256 · Keccak-224 · Keccak-256 · Keccak-384 · Keccak-512 · BLAKE2b-512 · BLAKE2s-256 · BLAKE3 · RIPEMD-160 · RIPEMD-256 · RIPEMD-320 · Whirlpool · SM3 |
| Checksums                      | CRC-16/ARC · CRC-16/CCITT-FALSE · CRC-16/MODBUS · CRC-16/XMODEM · CRC-32 · CRC-32C · CRC-64/XZ · Adler-32                                                                                                                                                                                                       |
| Fast hashes (not for security) | xxHash32 · xxHash64 · XXH3-64 · XXH3-128                                                                                                                                                                                                                                                                        |

- **Compare** — paste the value a download page prints and the tool says which algorithm it matches, or that
  it matches none. It reads a bare value in upper or lower case, a labelled one (`sha256:…`, `SHA256 (file.iso) = …`),
  a line of `sha256sum` or `md5sum`, a Subresource Integrity value (`sha384-…`), Base64, and the output of
  Windows' `certutil` and `Get-FileHash`.
- **HMAC** — with a key typed in, the cryptographic hashes give HMAC values instead. The checksums, the fast
  hashes and SHAKE have no HMAC. The key is never saved.
- **Notation** — lowercase hexadecimal, or uppercase, or Base64.
- **Algorithm guide** — a second tab explains every algorithm: its facts, a diagram of its structure, how it is
  calculated step by step, how safe it is, where it is used and what it is related to.

<p align="center"><img src=".github/guide.png" width="720" alt="The Algorithm guide tab open on SHA-256: the list of algorithms on the left, and on the right a table of facts — Merkle–Damgård structure, 512-bit blocks, 64 rounds — above a diagram of blocks going through the compression function"></p>

Most of the algorithms come from [hash-wasm](https://github.com/Daninet/hash-wasm), in WebAssembly. Those it
does not have — MD2, SHA-512/224, SHA-512/256, SHAKE128, SHAKE256, RIPEMD-256, RIPEMD-320 and the four CRC-16s
— are written here in TypeScript. Every algorithm is tested against published test values.

The tool is available in 22 languages — English, Korean, Japanese, Chinese (Simplified and Traditional),
German, Spanish (Spain and Latin America), French, Italian, Portuguese (Portugal and Brazil), Dutch, Swedish,
Polish, Russian, Turkish, Arabic, Hindi, Thai, Indonesian and Vietnamese — and follows the language of the
page it sits in. Other languages get English. Its colours follow the device's light or dark setting, or the
page's own when the page passes it on.

The source in this repository is MIT licensed. The icon at the top is shown for reference: it is not covered by the
MIT license but by CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](licenses/CC-BY-SA-4.0.txt)), and builds from this
repository don't include it.

## Try it

Hash Generator runs on [hobbyworker.me](https://hobbyworker.me/en/services/hash-generator/), in all 22
languages.

## Requirements

- A current browser: Chrome or Edge 111 or later, Safari 16.4 or later, Firefox 114 or later.
- Nothing is contacted: the tool makes no requests besides loading its own files. A Content Security Policy has
  to allow those files and WebAssembly (`script-src 'self' 'wasm-unsafe-eval'`), the worker (`worker-src 'self'`,
  or `script-src` where `worker-src` is not set) and the styles the element puts in its own shadow root
  (`style-src 'unsafe-inline'`).

## Building

```sh
npm install
npm run dev     # the demo page on port 5186, with language, theme and width switches
npm test        # unit tests (Vitest)
npm run build   # dist/hash-generator.js, its chunks and THIRD_PARTY_LICENSES.txt
```

Building and testing have been checked with Node.js 24.

`dist/hash-generator.js` is an ES module that includes Svelte and registers `<hash-generator>` when it loads.
Beside it are its chunks, loaded when needed: the worker that hashes (`hash-generator-worker-….js`, with
hash-wasm inside), the words of each language but English (`hash-generator-ko-….js`) and each language's
algorithm guide (`hash-generator-explain-ko-….js`). Keep them in one folder, and ship
`THIRD_PARTY_LICENSES.txt` with them.

## Using it

1. Type or paste a text, and the values appear as you type. Or drop a file on the text box, paste one, or
   press **Choose a file**: the text box turns into the file's card, and **Remove the file** brings it back.
   A large file shows how far the calculation has come, with **Cancel**.
   A text of more than 50,000 characters is too long to show: the text box turns into a card with its size, the whole
   text is hashed all the same, and **Clear the text** brings the empty box back.
2. **Choose algorithms** opens the list of all 40, in the three groups above; each has a button that opens its
   page in the guide. The last line of the values, **Turn on other algorithms**, opens the same list. The
   algorithms turned on are remembered on the device.
3. Each value has a copy button, and **Copy all** copies every value shown, one to a line (`SHA-256: …`).
   **Uppercase** and **Base64** change how the values are written.
4. A text is hashed as UTF-8, exactly as written — spaces at either end and an empty last line included. Its
   line breaks are hashed as LF; **Windows line endings (CRLF)** hashes them as CR LF, to match a value made
   from a text file on Windows.
5. **HMAC key** opens a field for a key. While it holds one, the values are HMAC values; an algorithm that has
   no HMAC says **No HMAC**. The key is text, used as its UTF-8 bytes.
6. **Value to compare** takes a value pasted in any of the forms above. The answer is **Match** with the
   algorithm's name — its line among the values is marked too — or **No match**. When the value looks like
   that of an algorithm that is off, the tool says which, with a button that turns it on.
7. MD2, MD4, MD5 and SHA-1 are marked **Weak against collisions**: they still show whether a file was damaged,
   but not whether someone changed it on purpose.
8. **Algorithm guide**, the second tab, lists the algorithms and explains the one chosen from the list. A
   value's algorithm name on the first tab opens its page.

## Using it in a page

```html
<script type="module" src="hash-generator.js"></script>
<hash-generator></hash-generator>
```

The element takes no attributes of its own.

- The language is the element's `lang` or the nearest ancestor's — usually `<html lang>` — and changes with it.
  Only when no element declares one is the browser's language used. The languages are `en` `ko` `ja` `zh-hans`
  `zh-hant` `id` `es` (Spain) `es-419` (Latin America) `fr` `pt` (Portugal) `pt-br` (Brazil) `vi` `de` `it` `pl`
  `ru` `th` `ar` `nl` `sv` `tr` `hi`; tags such as `zh-TW` or `pt-BR` are mapped.
- Light or dark comes from CSS `color-scheme`, the device's setting by default. To follow the page's dark
  mode, give the element one: `hash-generator { color-scheme: inherit; }` takes the page's, or
  `hash-generator { color-scheme: dark; }` while the page is dark. Browsers without `light-dark()` (Chrome and
  Edge before 123, Firefox before 120, Safari before 17.5) show the light colours.
- The element fills the width its container gives it and rearranges itself when that is narrow.
- `localStorage` keeps one item, `hash-generator:preferences`: the algorithms turned on, uppercase, Base64 and
  the line ending. The text, the file's name, the values and the key are never kept.
- The page's address says which tab is open: `?tab=algorithms` is the guide and `&algorithm=sha256` one
  algorithm's page, so a page of the guide can be linked to. The element writes the two parameters with
  `history.replaceState` and leaves every other parameter as it is.
- What the reader does goes out as a bubbling, composed `hash-generator` event. Its `detail` holds kinds and
  numbers, never the text, a file's name, a value or the key:

  | `detail.type` | Sent                                                                                                                                        | Other fields                                                                                                                                           |
  | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
  | `hash`        | when values are shown — for a text once it has stayed the same for 1.5 seconds, for a file at once; never twice in a row for the same input | `method` (`text` `file`), `count` — values shown, `hmac` (`true` `false`), and for a file `size` (`under_1mb` `under_100mb` `under_1gb` `1gb_or_more`) |
  | `copy`        | when a value is copied                                                                                                                      | `algorithm` (an id such as `sha256`, or `all`)                                                                                                         |
  | `verify`      | when a pasted value has been compared                                                                                                       | `result` (`match` `mismatch` `not_computed` `no_hmac` `unknown_length` `unreadable`), and with `match` the `algorithm`                                 |
  | `algorithm`   | when an algorithm is turned on or off                                                                                                       | `algorithm`, `action` (`on` `off`), `count` — algorithms on afterwards                                                                                 |
  | `option`      | when an option is changed                                                                                                                   | `option` (`uppercase` `base64` `crlf`), `checked` (`true` `false`)                                                                                     |
  | `cancel`      | when a calculation is stopped                                                                                                               | `method` (`text` `file`)                                                                                                                               |
  | `tab`         | when a tab is chosen                                                                                                                        | `tab` (`hash` `algorithms`)                                                                                                                            |
  | `explain`     | when an algorithm's page is opened                                                                                                          | `algorithm`, `placement` (`picker` `row` `list`)                                                                                                       |

  `EVENT` and the `HashEvent` type are exported.

A build of its own can add two parts to the tool. `buttonRowItem()` gives a Svelte component drawn at the end
of the row under the text box, and `footer()` one drawn at the bottom; each is given the language being shown
(`{ language }`) and sits inside the tool's shadow root, in its colours:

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

`src/app/index.ts` registers nothing, so the subclass can take the `hash-generator` name. The source is written
with the path aliases set in `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`); a build that
compiles it needs the same ones.

## Structure

```
src/
├── domain/         the algorithms and their facts, how a text becomes bytes, how a value is written, reading a pasted value (no input or output)
├── data/           hashing — hash-wasm and the algorithms written here — the Web Worker, localStorage, the clipboard, the page's address and language
├── presentation/   what the interface draws: the values and their states, the tabs, the events, the language
├── ui/             the interface (Svelte), its words in 22 languages (words/), the algorithm guide in 22 languages (explain/), the diagrams
└── app/            the <hash-generator> element — index.ts is the public API and registers nothing, main.ts is the bundle's entry point
tests/              Vitest — test values for every algorithm, input given in pieces, text and notation, pasted values, the words and the guide
scripts/            the check that every import points inward: ui → presentation → domain ← data
licenses/           the notices of the algorithms inside hash-wasm, and the license of the icon at the top (CC BY-SA 4.0)
docs/               these READMEs
index.html          the demo page
```

Only `data` imports hash-wasm, and only `ui` and `app` import Svelte; `npm run check` makes sure of it. Every
language's words and guide have the same keys and placeholders as English; the type checker and the tests
make sure of that too.

## Limitations

- Password hashes — bcrypt, scrypt, Argon2, PBKDF2 — are not here. They take a salt and a cost, and are a
  different tool.
- One file at a time. A folder is not read.
- A text is always hashed as UTF-8 and its line breaks are all written one way. To hash other bytes — UTF-16,
  mixed line endings — save them as a file and hash the file.
- The HMAC key is text. A key given as hexadecimal bytes cannot be entered.
- SHAKE128 and SHAKE256 give 256 and 512 bits; BLAKE2b, BLAKE2s and BLAKE3 give 512, 256 and 256 bits. Other
  output lengths, and the keyed modes of BLAKE2 and BLAKE3, are not offered.
- CRC-16 and CRC-64 have many variants; only the four CRC-16s above and CRC-64/XZ are here.
- The more algorithms are turned on, the longer a large file takes: every piece of the file goes through each
  of them in turn.

## License

MIT — see [LICENSE](LICENSE). The licenses of hash-wasm, of the algorithms inside it and of Svelte are in
`THIRD_PARTY_LICENSES.txt`, written by the build; the algorithms' notices are also in
[`licenses/hash-wasm-algorithms.txt`](licenses/hash-wasm-algorithms.txt).
The icon at the top: CC BY-SA 4.0 — see [licenses/CC-BY-SA-4.0.txt](licenses/CC-BY-SA-4.0.txt).
