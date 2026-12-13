<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ikona aplikacji"></p>

<h1 align="center">Generator hash dla stron internetowych</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <img alt="WebAssembly" src="https://img.shields.io/badge/WebAssembly-hash--wasm-654FF0?logo=webassembly&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/pl/services/hash-generator/">Strona internetowa</a> · <a href="https://hobbyworker.me/pl/projects/hash-generator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Kontakt</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <b>Polski</b> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Komponent webowy, który oblicza wartości skrótu tekstu lub pliku wieloma algorytmami naraz — na początek MD5,
SHA-1, SHA-256 i SHA-512, a po włączeniu także dowolnym z 40 — i porównuje je z wartością wklejoną ze strony
pobierania. Plik jest odczytywany raz, porcjami, w Web Workerze, więc można użyć nawet pliku o rozmiarze kilku
gigabajtów, a strona nie przestaje reagować. Wszystko odbywa się w przeglądarce: tekst, plik, wartości i klucz
nigdy nie są nigdzie wysyłane.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Generator hash z wpisanym tekstem 'The quick brown fox jumps over the lazy dog': wartości MD5, SHA-1, SHA-256 i SHA-512, każda z przyciskiem kopiowania, oraz wklejona wartość, która okazała się zgodna z SHA-256">
  </picture>
</p>

| Grupa                                        | Algorytmy                                                                                                                                                                                                                                                                                                       |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kryptograficzne funkcje skrótu               | MD2 · MD4 · MD5 · SHA-1 · SHA-224 · SHA-256 · SHA-384 · SHA-512 · SHA-512/224 · SHA-512/256 · SHA3-224 · SHA3-256 · SHA3-384 · SHA3-512 · SHAKE128 · SHAKE256 · Keccak-224 · Keccak-256 · Keccak-384 · Keccak-512 · BLAKE2b-512 · BLAKE2s-256 · BLAKE3 · RIPEMD-160 · RIPEMD-256 · RIPEMD-320 · Whirlpool · SM3 |
| Sumy kontrolne                               | CRC-16/ARC · CRC-16/CCITT-FALSE · CRC-16/MODBUS · CRC-16/XMODEM · CRC-32 · CRC-32C · CRC-64/XZ · Adler-32                                                                                                                                                                                                       |
| Szybkie funkcje skrótu (nie do zabezpieczeń) | xxHash32 · xxHash64 · XXH3-64 · XXH3-128                                                                                                                                                                                                                                                                        |

- **Porównywanie** — wklej wartość podaną na stronie pobierania, a narzędzie wskaże algorytm, z którym się ona
  zgadza, albo poinformuje, że nie zgadza się z żadnym. Odczytuje samą wartość zapisaną wielkimi lub małymi
  literami, wartość z etykietą (`sha256:…`, `SHA256 (file.iso) = …`), wiersz z `sha256sum` lub `md5sum`, wartość
  Subresource Integrity (`sha384-…`), Base64 oraz wynik poleceń `certutil` i `Get-FileHash` systemu Windows.
- **HMAC** — po wpisaniu klucza kryptograficzne funkcje skrótu dają zamiast tego wartości HMAC. Sumy kontrolne,
  szybkie funkcje skrótu i SHAKE nie mają HMAC. Klucz nigdy nie jest zapisywany.
- **Zapis** — szesnastkowy małymi literami, wielkimi literami albo Base64.
- **Przewodnik po algorytmach** — druga zakładka objaśnia każdy algorytm: fakty o nim, schemat jego budowy,
  przebieg obliczeń krok po kroku, poziom bezpieczeństwa, zastosowania i algorytmy pokrewne.

<p align="center"><img src="../.github/guide.png" width="720" alt="Zakładka „Przewodnik po algorytmach” otwarta na SHA-256: po lewej lista algorytmów, a po prawej tabela faktów — budowa Merkle–Damgård, bloki 512-bitowe, 64 rundy — nad schematem bloków przechodzących przez funkcję kompresji"></p>

Większość algorytmów pochodzi z [hash-wasm](https://github.com/Daninet/hash-wasm), w WebAssembly. Te, których
tam nie ma — MD2, SHA-512/224, SHA-512/256, SHAKE128, SHAKE256, RIPEMD-256, RIPEMD-320 i cztery warianty
CRC-16 — są napisane tutaj w TypeScripcie. Każdy algorytm jest testowany na opublikowanych wektorach testowych.

Narzędzie jest dostępne w 22 językach — angielskim, koreańskim, japońskim, chińskim (uproszczonym i
tradycyjnym), niemieckim, hiszpańskim (Hiszpania i Ameryka Łacińska), francuskim, włoskim, portugalskim
(Portugalia i Brazylia), niderlandzkim, szwedzkim, polskim, rosyjskim, tureckim, arabskim, hindi, tajskim,
indonezyjskim i wietnamskim — i używa języka strony, na której się znajduje. W pozostałych językach wyświetla
się po angielsku. Kolory odpowiadają jasnemu lub ciemnemu ustawieniu urządzenia albo ustawieniu samej strony,
jeśli strona je przekaże.

Kod źródłowy w tym repozytorium jest objęty licencją MIT. Ikona na górze jest pokazana wyłącznie poglądowo: nie
obejmuje jej licencja MIT, lecz CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), i nie ma
jej w kompilacjach zbudowanych z tego repozytorium.

## Wypróbuj

Generator hash działa na [hobbyworker.me](https://hobbyworker.me/pl/services/hash-generator/), we wszystkich 22
językach.

## Wymagania

- Aktualna przeglądarka: Chrome lub Edge 111 albo nowsze, Safari 16.4 albo nowsze, Firefox 114 albo nowszy.
- Narzędzie z niczym się nie łączy: poza wczytaniem własnych plików nie wysyła żadnych żądań. Content Security
  Policy musi zezwalać na te pliki i WebAssembly (`script-src 'self' 'wasm-unsafe-eval'`), na workera
  (`worker-src 'self'` albo `script-src`, jeśli nie ustawiono `worker-src`) oraz na style, które element
  umieszcza we własnym shadow root (`style-src 'unsafe-inline'`).

## Budowanie

```sh
npm install
npm run dev     # strona demonstracyjna na porcie 5186, z przełącznikami języka, motywu i szerokości
npm test        # testy jednostkowe (Vitest)
npm run build   # dist/hash-generator.js, jego chunki i THIRD_PARTY_LICENSES.txt
```

Budowanie i testy sprawdzono z Node.js 24.

`dist/hash-generator.js` to moduł ES, który zawiera Svelte i po wczytaniu rejestruje `<hash-generator>`. Obok
niego leżą jego chunki, wczytywane w razie potrzeby: worker obliczający skróty (`hash-generator-worker-….js`, z
hash-wasm w środku), teksty każdego języka poza angielskim (`hash-generator-ko-….js`) oraz przewodnik po
algorytmach w każdym języku (`hash-generator-explain-ko-….js`). Trzymaj je w jednym folderze i dołączaj do nich
plik `THIRD_PARTY_LICENSES.txt`.

## Sposób użycia

1. Wpisz lub wklej tekst, a wartości pojawiają się w trakcie pisania. Możesz też upuścić plik na pole tekstowe,
   wkleić go albo nacisnąć **Wybierz plik**: pole tekstowe zamienia się w kartę pliku, a **Usuń plik** je
   przywraca. Przy dużym pliku widać, jak daleko zaszły obliczenia, i jest dostępny przycisk **Anuluj**.
   Tekst dłuższy niż 50 000 znaków jest zbyt długi, by go wyświetlić: pole tekstowe zamienia się w kartę z jego
   rozmiarem, wartości i tak są liczone z całego tekstu, a **Wyczyść tekst** przywraca puste pole.
2. **Wybierz algorytmy** otwiera listę wszystkich 40, w trzech grupach wymienionych wyżej; przy każdym jest
   przycisk otwierający jego stronę w przewodniku. Ostatni wiersz listy wartości, **Włącz inne algorytmy**,
   otwiera tę samą listę. Włączone algorytmy są zapamiętywane na urządzeniu.
3. Każda wartość ma przycisk kopiowania, a **Kopiuj wszystko** kopiuje wszystkie widoczne wartości, po jednej w
   wierszu (`SHA-256: …`). **Wielkie litery** i **Base64** zmieniają sposób zapisu wartości.
4. Skrót tekstu jest obliczany w kodowaniu UTF-8, dokładnie w takiej postaci, w jakiej tekst został wpisany —
   łącznie ze spacjami na początku i na końcu oraz pustym ostatnim wierszem. Końce wierszy są liczone jako LF;
   po włączeniu opcji **Końce wierszy Windows (CRLF)** są liczone jako CR LF, tak aby wynik zgadzał się z
   wartością uzyskaną z pliku tekstowego w systemie Windows.
5. **Klucz HMAC** otwiera pole na klucz. Dopóki jest w nim klucz, wartości są wartościami HMAC; algorytm, który
   nie ma HMAC, pokazuje **Brak HMAC**. Klucz jest tekstem, a używane są jego bajty UTF-8.
6. **Wartość do porównania** przyjmuje wartość wklejoną w dowolnej z postaci wymienionych wyżej. Odpowiedź to
   **Zgodność** i nazwa algorytmu — jego wiersz na liście wartości też zostaje oznaczony — albo
   **Brak zgodności**. Gdy wartość wygląda na wartość algorytmu, który jest wyłączony, narzędzie podaje, o który
   chodzi, i pokazuje przycisk, który go włącza.
7. MD2, MD4, MD5 i SHA-1 mają oznaczenie **Podatny na kolizje**: nadal pokazują, czy plik został uszkodzony, ale
   nie to, czy ktoś celowo go zmienił.
8. **Przewodnik po algorytmach**, druga zakładka, zawiera listę algorytmów i objaśnienie algorytmu wybranego
   z listy. Nazwa algorytmu przy wartości na pierwszej zakładce otwiera jego stronę.

## Użycie na stronie

```html
<script type="module" src="hash-generator.js"></script>
<hash-generator></hash-generator>
```

Element nie ma własnych atrybutów.

- Język to `lang` elementu albo najbliższego przodka — zwykle `<html lang>` — i zmienia się razem z nim. Języka
  przeglądarki używa się tylko wtedy, gdy żaden element go nie deklaruje. Języki to `en` `ko` `ja` `zh-hans`
  `zh-hant` `id` `es` (Hiszpania) `es-419` (Ameryka Łacińska) `fr` `pt` (Portugalia) `pt-br` (Brazylia) `vi`
  `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; znaczniki takie jak `zh-TW` czy `pt-BR` są odwzorowywane na
  odpowiedni język.
- Tryb jasny lub ciemny wynika z właściwości CSS `color-scheme`, domyślnie z ustawienia urządzenia. Aby element
  podążał za trybem ciemnym strony, nadaj mu własną wartość: `hash-generator { color-scheme: inherit; }`
  przejmuje ustawienie strony, albo `hash-generator { color-scheme: dark; }` na czas, gdy strona jest ciemna.
  Przeglądarki bez `light-dark()` (Chrome i Edge przed wersją 123, Firefox przed 120, Safari przed 17.5)
  pokazują jasne kolory.
- Element wypełnia szerokość, którą daje mu kontener, i zmienia swój układ, gdy jest ona mała.
- W `localStorage` przechowywany jest jeden wpis, `hash-generator:preferences`: włączone algorytmy, wielkie
  litery, Base64 i koniec wiersza. Tekst, nazwa pliku, wartości i klucz nigdy nie są przechowywane.
- Adres strony wskazuje, która zakładka jest otwarta: `?tab=algorithms` to przewodnik, a `&algorithm=sha256` —
  strona jednego algorytmu, więc można podać link do strony przewodnika. Element zapisuje te dwa parametry za
  pomocą `history.replaceState`, a wszystkie pozostałe zostawia bez zmian.
- To, co robi użytkownik, wychodzi na zewnątrz jako zdarzenie `hash-generator`, które bąbelkuje i jest composed.
  Jego `detail` zawiera rodzaje i liczby, nigdy tekst, nazwę pliku, wartość ani klucz:

  | `detail.type` | Wysyłane                                                                                                                                                     | Pozostałe pola                                                                                                                                                    |
  | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `hash`        | gdy pokazywane są wartości — dla tekstu, gdy nie zmienia się przez 1,5 sekundy, dla pliku od razu; nigdy dwa razy z rzędu dla tych samych danych wejściowych | `method` (`text` `file`), `count` — liczba pokazanych wartości, `hmac` (`true` `false`), a dla pliku `size` (`under_1mb` `under_100mb` `under_1gb` `1gb_or_more`) |
  | `copy`        | gdy kopiowana jest wartość                                                                                                                                   | `algorithm` (identyfikator, na przykład `sha256`, albo `all`)                                                                                                     |
  | `verify`      | gdy wklejona wartość została porównana                                                                                                                       | `result` (`match` `mismatch` `not_computed` `no_hmac` `unknown_length` `unreadable`), a przy `match` także `algorithm`                                            |
  | `algorithm`   | gdy algorytm jest włączany lub wyłączany                                                                                                                     | `algorithm`, `action` (`on` `off`), `count` — liczba algorytmów włączonych potem                                                                                  |
  | `option`      | gdy zmieniana jest opcja                                                                                                                                     | `option` (`uppercase` `base64` `crlf`), `checked` (`true` `false`)                                                                                                |
  | `cancel`      | gdy obliczenia są zatrzymywane                                                                                                                               | `method` (`text` `file`)                                                                                                                                          |
  | `tab`         | gdy wybierana jest zakładka                                                                                                                                  | `tab` (`hash` `algorithms`)                                                                                                                                       |
  | `explain`     | gdy otwierana jest strona algorytmu                                                                                                                          | `algorithm`, `placement` (`picker` `row` `list`)                                                                                                                  |

  `EVENT` i typ `HashEvent` są eksportowane.

Własny build może dodać do narzędzia dwie części. `buttonRowItem()` zwraca komponent Svelte rysowany na końcu
wiersza pod polem tekstowym, a `footer()` — rysowany na samym dole; każdy otrzymuje aktualnie wyświetlany język
(`{ language }`) i znajduje się wewnątrz shadow root narzędzia, w jego kolorach:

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

`src/app/index.ts` niczego nie rejestruje, więc podklasa może przyjąć nazwę `hash-generator`. Kod źródłowy
korzysta z aliasów ścieżek ustawionych w `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`); build,
który go kompiluje, potrzebuje takich samych.

## Struktura

```
src/
├── domain/         algorytmy i fakty o nich, zamiana tekstu na bajty, zapis wartości, odczyt wklejonej wartości (bez operacji wejścia-wyjścia)
├── data/           obliczanie skrótów — hash-wasm i algorytmy napisane tutaj — Web Worker, localStorage, schowek, adres i język strony
├── presentation/   to, co rysuje interfejs: wartości i ich stany, zakładki, zdarzenia, język
├── ui/             interfejs (Svelte), jego teksty w 22 językach (words/), przewodnik po algorytmach w 22 językach (explain/), schematy
└── app/            element <hash-generator> — index.ts to publiczne API i niczego nie rejestruje, main.ts to punkt wejścia bundla
tests/              Vitest — wektory testowe każdego algorytmu, dane wejściowe podawane porcjami, tekst i zapis, wklejone wartości, teksty i przewodnik
scripts/            sprawdzenie, czy każdy import wskazuje do wewnątrz: ui → presentation → domain ← data
licenses/           noty licencyjne algorytmów zawartych w hash-wasm oraz licencja ikony na górze (CC BY-SA 4.0)
docs/               te pliki README
index.html          strona demonstracyjna
```

Tylko `data` importuje hash-wasm, a tylko `ui` i `app` importują Svelte; pilnuje tego `npm run check`. Teksty i
przewodnik w każdym języku mają te same klucze i symbole zastępcze co angielskie; tego też pilnują kontrola
typów i testy.

## Ograniczenia

- Funkcji skrótu do haseł — bcrypt, scrypt, Argon2, PBKDF2 — tutaj nie ma. Przyjmują sól i koszt — to już inne
  narzędzie.
- Jeden plik naraz. Folder nie jest odczytywany.
- Skrót tekstu jest zawsze obliczany w kodowaniu UTF-8, a wszystkie końce wierszy są zapisywane w jeden sposób.
  Aby obliczyć skrót innych bajtów — UTF-16, mieszanych końców wierszy — zapisz je jako plik i oblicz skrót
  pliku.
- Klucz HMAC jest tekstem. Nie da się wprowadzić klucza podanego jako bajty w zapisie szesnastkowym.
- SHAKE128 i SHAKE256 dają 256 i 512 bitów; BLAKE2b, BLAKE2s i BLAKE3 dają 512, 256 i 256 bitów. Inne długości
  wyniku oraz tryby z kluczem w BLAKE2 i BLAKE3 nie są dostępne.
- CRC-16 i CRC-64 mają wiele wariantów; tutaj są tylko cztery wymienione wyżej warianty CRC-16 oraz CRC-64/XZ.
- Im więcej algorytmów jest włączonych, tym dłużej trwa obliczanie dla dużego pliku: każda porcja pliku
  przechodzi po kolei przez każdy z nich.

## Licencja

MIT — zobacz [LICENSE](../LICENSE). Licencje hash-wasm, zawartych w nim algorytmów i Svelte znajdują się w pliku
`THIRD_PARTY_LICENSES.txt`, tworzonym podczas budowania; noty licencyjne algorytmów są też w
[`licenses/hash-wasm-algorithms.txt`](../licenses/hash-wasm-algorithms.txt).
Ikona na górze: CC BY-SA 4.0 — zobacz [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
