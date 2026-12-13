<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="앱 아이콘"></p>

<h1 align="center">웹에서 쓰는 해시 생성기</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <img alt="WebAssembly" src="https://img.shields.io/badge/WebAssembly-hash--wasm-654FF0?logo=webassembly&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/ko/services/hash-generator/">웹사이트</a> · <a href="https://hobbyworker.me/ko/projects/hash-generator/">블로그</a> · <a href="mailto:support@hobbyworker.me">문의</a></p>

<p align="center"><a href="../README.md">English</a> · <b>한국어</b> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

글이나 파일의 해시 값을 여러 알고리즘으로 한꺼번에 계산하고 — 처음에는 MD5 · SHA-1 · SHA-256 · SHA-512, 켜면 40개 가운데
무엇이든 — 다운로드 페이지에서 붙여 넣은 값과 비교해 주는 웹 컴포넌트입니다. 파일은 Web Worker 에서 조각씩 한 번만 읽으므로
몇 GB 짜리 파일도 되고, 그동안 페이지가 멈추지 않습니다. 모든 일이 브라우저 안에서 끝납니다 — 글 · 파일 · 해시 값 · 키는 어디로도
보내지 않습니다.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="'The quick brown fox jumps over the lazy dog' 를 입력한 해시 생성기 — 복사 단추가 달린 MD5 · SHA-1 · SHA-256 · SHA-512 값, 그리고 붙여 넣은 값이 SHA-256 과 일치한다는 표시">
  </picture>
</p>

| 묶음                    | 알고리즘                                                                                                                                                                                                                                                                                                        |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 암호학적 해시           | MD2 · MD4 · MD5 · SHA-1 · SHA-224 · SHA-256 · SHA-384 · SHA-512 · SHA-512/224 · SHA-512/256 · SHA3-224 · SHA3-256 · SHA3-384 · SHA3-512 · SHAKE128 · SHAKE256 · Keccak-224 · Keccak-256 · Keccak-384 · Keccak-512 · BLAKE2b-512 · BLAKE2s-256 · BLAKE3 · RIPEMD-160 · RIPEMD-256 · RIPEMD-320 · Whirlpool · SM3 |
| 체크섬                  | CRC-16/ARC · CRC-16/CCITT-FALSE · CRC-16/MODBUS · CRC-16/XMODEM · CRC-32 · CRC-32C · CRC-64/XZ · Adler-32                                                                                                                                                                                                       |
| 빠른 해시 (암호용 아님) | xxHash32 · xxHash64 · XXH3-64 · XXH3-128                                                                                                                                                                                                                                                                        |

- **비교** — 다운로드 페이지에 적힌 값을 붙여 넣으면 어느 알고리즘의 값과 일치하는지, 또는 어느 것과도 일치하지 않는지 알려
  줍니다. 대소문자를 가리지 않는 값 그대로, 이름이 붙은 값(`sha256:…`, `SHA256 (file.iso) = …`), `sha256sum` · `md5sum` 의 한 줄,
  Subresource Integrity 값(`sha384-…`), Base64, 그리고 Windows 의 `certutil` · `Get-FileHash` 출력을 읽습니다.
- **HMAC** — 키를 입력하면 암호학적 해시가 HMAC 값을 냅니다. 체크섬 · 빠른 해시 · SHAKE 에는 HMAC 이 없습니다. 키는 저장하지
  않습니다.
- **표기** — 소문자 16진수, 대문자, 또는 Base64.
- **알고리즘 설명** — 둘째 탭이 모든 알고리즘을 설명합니다. 사실 표, 구조 그림, 계산 단계, 안전성, 쓰이는 곳, 같은 계열.

<p align="center"><img src="../.github/guide.png" width="720" alt="SHA-256 을 연 알고리즘 설명 탭 — 왼쪽에 알고리즘 목록, 오른쪽에 사실 표(Merkle–Damgård 구조, 512비트 블록, 64라운드)와 그 아래 블록이 압축 함수를 차례로 지나는 그림"></p>

알고리즘의 대부분은 WebAssembly 로 된 [hash-wasm](https://github.com/Daninet/hash-wasm) 의 것입니다. 거기에 없는 것 — MD2,
SHA-512/224, SHA-512/256, SHAKE128, SHAKE256, RIPEMD-256, RIPEMD-320, CRC-16 네 가지 — 은 여기서 TypeScript 로 짰습니다. 모든
알고리즘을 공개된 시험 값으로 테스트합니다.

도구는 22개 언어로 쓸 수 있습니다 — 영어, 한국어, 일본어, 중국어(간체 · 번체), 독일어, 스페인어(스페인 · 중남미), 프랑스어,
이탈리아어, 포르투갈어(포르투갈 · 브라질), 네덜란드어, 스웨덴어, 폴란드어, 러시아어, 터키어, 아랍어, 힌디어, 태국어,
인도네시아어, 베트남어. 놓인 페이지의 언어를 따르고, 그 밖의 언어에서는 영어로 나옵니다. 색은 기기의 라이트 · 다크 설정을
따르고, 페이지가 넘겨주면 페이지의 것을 따릅니다.

이 저장소의 소스는 MIT 라이선스입니다. 맨 위의 아이콘은 보여 주려고 둔 것으로 MIT 가 아니라 CC BY-SA 4.0 이고
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), 이 저장소의 빌드에는 들어가지 않습니다.

## 써 보기

해시 생성기는 [hobbyworker.me](https://hobbyworker.me/ko/services/hash-generator/) 에서 22개 언어로 쓸 수 있습니다.

## 요구 사항

- 최신 브라우저 — Chrome · Edge 111 이상, Safari 16.4 이상, Firefox 114 이상
- 아무 곳에도 접속하지 않습니다. 도구는 자기 파일을 불러오는 것 말고는 요청을 보내지 않습니다. Content Security Policy 는 그
  파일들과 WebAssembly(`script-src 'self' 'wasm-unsafe-eval'`), 워커(`worker-src 'self'`, `worker-src` 를 두지 않았으면
  `script-src`), 그리고 요소가 자기 섀도 루트에 넣는 스타일(`style-src 'unsafe-inline'`)을 허용해야 합니다.

## 빌드

```sh
npm install
npm run dev     # 데모 페이지(포트 5186) — 언어 · 테마 · 너비 전환
npm test        # 단위 테스트 (Vitest)
npm run build   # dist/hash-generator.js, 그 조각들, THIRD_PARTY_LICENSES.txt
```

Node.js 24 에서 빌드와 테스트를 확인했습니다.

`dist/hash-generator.js` 는 Svelte 를 담은 ES 모듈이고, 불러오면 `<hash-generator>` 를 등록합니다. 그 옆에 필요할 때 불러오는
조각들이 있습니다 — 해시를 계산하는 워커(`hash-generator-worker-….js`, hash-wasm 이 들어 있음), 영어가 아닌 언어마다의
문구(`hash-generator-ko-….js`), 언어마다의 알고리즘 설명(`hash-generator-explain-ko-….js`). 모두 한 폴더에 두고, 배포할 때는
`THIRD_PARTY_LICENSES.txt` 를 함께 둡니다.

## 쓰는 법

1. 글을 입력하거나 붙여 넣으면 입력하는 대로 값이 나옵니다. 파일은 글 칸에 끌어 놓거나, 붙여 넣거나, **파일 고르기** 로
   고릅니다. 그러면 글 칸이 그 파일의 카드로 바뀌고, **파일 빼기** 를 누르면 글 칸이 돌아옵니다. 큰 파일은 계산이 어디까지
   왔는지 보여 주고 **취소** 를 둡니다.
   5만 자가 넘는 글은 길어서 펼쳐 보이지 않습니다. 글 칸이 글의 크기를 적은 카드로 바뀌고, 해시는 글 전체로 계산하며,
   **글 지우기** 를 누르면 빈 글 칸이 돌아옵니다.
2. **알고리즘 고르기** 는 40개 전부의 목록을 위의 세 묶음으로 엽니다. 알고리즘마다 설명 탭의 그 쪽을 여는 단추가 있습니다.
   값 목록의 마지막 줄 **다른 알고리즘 켜기** 도 같은 목록을 엽니다. 켠 알고리즘은 기기에 기억됩니다.
3. 값마다 복사 단추가 있고, **모두 복사** 는 보이는 값을 한 줄에 하나씩(`SHA-256: …`) 복사합니다. **대문자** 와 **Base64** 는
   값의 표기를 바꿉니다.
4. 글은 적힌 그대로 UTF-8 로 계산합니다 — 앞뒤 공백과 빈 마지막 줄도 그대로입니다. 줄바꿈은 LF 로 계산하고,
   **Windows 줄바꿈(CRLF)** 을 켜면 CR LF 로 계산합니다. Windows 에서 만든 글 파일의 값과 맞출 때 씁니다.
5. **HMAC 키** 를 펼치면 키 칸이 나옵니다. 키가 있는 동안 값은 HMAC 값이고, HMAC 이 없는 알고리즘은 **HMAC 없음** 이라고
   알립니다. 키는 글이며, UTF-8 바이트로 바꿔 씁니다.
6. **비교할 값** 에는 위에 적은 어느 꼴의 값이든 붙여 넣습니다. 답은 알고리즘 이름과 함께 **일치합니다** — 값 목록의 그 줄에도
   표시됩니다 — 또는 **일치하지 않습니다** 입니다. 꺼져 있는 알고리즘의 값으로 보이면 어느 알고리즘인지 알리고, 그것을 켜는
   단추를 둡니다.
7. MD2 · MD4 · MD5 · SHA-1 에는 **충돌 공격에 약함** 이 붙습니다. 파일이 손상되었는지는 여전히 알 수 있지만, 누가 일부러 바꾸었는지는
   알 수 없습니다.
8. 둘째 탭 **알고리즘 설명** 은 알고리즘 목록과, 거기서 고른 알고리즘의 설명을 보여 줍니다. 첫째 탭에서 값의 알고리즘
   이름을 누르면 그 알고리즘의 쪽이 열립니다.

## 페이지에 넣기

```html
<script type="module" src="hash-generator.js"></script>
<hash-generator></hash-generator>
```

요소에는 자기만의 속성이 없습니다.

- 언어는 요소의 `lang`, 없으면 가장 가까운 조상의 `lang` — 보통 `<html lang>` — 이고, 그것이 바뀌면 따라 바뀝니다. 어느 요소도
  언어를 밝히지 않았을 때만 브라우저의 언어를 씁니다. 언어는 `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es`(스페인)
  `es-419`(중남미) `fr` `pt`(포르투갈) `pt-br`(브라질) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi` 이고, `zh-TW` · `pt-BR`
  같은 태그는 알맞은 것으로 맞춥니다.
- 라이트 · 다크는 CSS `color-scheme` 에서 오고, 기본은 기기의 설정입니다. 페이지의 다크 모드를 따르게 하려면 요소에
  `color-scheme` 을 줍니다 — `hash-generator { color-scheme: inherit; }` 는 페이지의 것을 받고, 페이지가 어두운 동안에는
  `hash-generator { color-scheme: dark; }` 도 됩니다. `light-dark()` 가 없는 브라우저(Chrome · Edge 123 미만, Firefox 120 미만,
  Safari 17.5 미만)는 밝은 색으로 나옵니다.
- 요소는 담긴 곳이 주는 너비를 채우고, 좁으면 배치를 바꿉니다.
- `localStorage` 에는 `hash-generator:preferences` 하나만 남습니다 — 켠 알고리즘, 대문자, Base64, 줄바꿈. 글 · 파일 이름 · 해시
  값 · 키는 남기지 않습니다.
- 어느 탭이 열렸는지는 페이지 주소에 있습니다. `?tab=algorithms` 는 설명 탭이고 `&algorithm=sha256` 은 한 알고리즘의 쪽이라, 설명
  탭의 쪽으로 바로 링크할 수 있습니다. 요소는 이 두 파라미터를 `history.replaceState` 로 쓰고, 다른 파라미터는 그대로 둡니다.
- 사용자가 한 일은 버블링하는 composed 이벤트 `hash-generator` 로 나갑니다. `detail` 에는 종류와 숫자만 있고, 글 · 파일 이름 ·
  해시 값 · 키는 들어가지 않습니다.

  | `detail.type` | 보내는 때                                                                                             | 다른 필드                                                                                                                                        |
  | ------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
  | `hash`        | 값이 나왔을 때 — 글은 1.5초 동안 그대로일 때, 파일은 바로. 같은 입력을 연달아 두 번 보내지는 않습니다 | `method` (`text` `file`), `count` — 나온 값의 수, `hmac` (`true` `false`), 파일이면 `size` (`under_1mb` `under_100mb` `under_1gb` `1gb_or_more`) |
  | `copy`        | 값을 복사했을 때                                                                                      | `algorithm` (`sha256` 같은 id, 또는 `all`)                                                                                                       |
  | `verify`      | 붙여 넣은 값을 비교했을 때                                                                            | `result` (`match` `mismatch` `not_computed` `no_hmac` `unknown_length` `unreadable`), `match` 이면 `algorithm`                                   |
  | `algorithm`   | 알고리즘을 켜거나 껐을 때                                                                             | `algorithm`, `action` (`on` `off`), `count` — 그 뒤에 켜져 있는 알고리즘 수                                                                      |
  | `option`      | 옵션을 바꾸었을 때                                                                                    | `option` (`uppercase` `base64` `crlf`), `checked` (`true` `false`)                                                                               |
  | `cancel`      | 계산을 멈추었을 때                                                                                    | `method` (`text` `file`)                                                                                                                         |
  | `tab`         | 탭을 골랐을 때                                                                                        | `tab` (`hash` `algorithms`)                                                                                                                      |
  | `explain`     | 알고리즘의 쪽을 열었을 때                                                                             | `algorithm`, `placement` (`picker` `row` `list`)                                                                                                 |

  `EVENT` 와 `HashEvent` 타입을 내보냅니다.

자기 빌드를 만들면 도구에 두 부분을 더할 수 있습니다. `buttonRowItem()` 은 글 칸 아래 줄의 끝에 그릴 Svelte 컴포넌트를,
`footer()` 는 맨 아래에 그릴 컴포넌트를 돌려줍니다. 둘 다 지금 보이는 언어(`{ language }`)를 받고, 도구의 섀도 루트 안에서
도구의 색으로 그려집니다.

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

`src/app/index.ts` 는 아무것도 등록하지 않으므로, 하위 클래스가 `hash-generator` 라는 이름을 가질 수 있습니다. 소스는
`vite.config.ts` 에 둔 경로 별칭(`$domain`, `$data`, `$presentation`, `$ui`)으로 쓰여 있어, 이를 컴파일하는 빌드에도 같은 별칭이
있어야 합니다.

## 구조

```
src/
├── domain/         알고리즘과 그 사실 · 글을 바이트로 바꾸는 규칙 · 값의 표기 · 붙여 넣은 값 읽기 (입출력 없음)
├── data/           해시 계산 — hash-wasm 과 여기서 짠 알고리즘 — · Web Worker · localStorage · 클립보드 · 페이지의 주소와 언어
├── presentation/   화면이 그리는 것 — 값과 그 상태 · 탭 · 이벤트 · 언어
├── ui/             화면 (Svelte) · 22개 언어의 문구 (words/) · 22개 언어의 알고리즘 설명 (explain/) · 구조 그림
└── app/            <hash-generator> 요소 — index.ts 는 공개 API 이고 아무것도 등록하지 않음, main.ts 는 번들의 진입점
tests/              Vitest — 모든 알고리즘의 시험 값 · 조각으로 나눠 넣은 입력 · 글과 표기 · 붙여 넣은 값 · 문구와 설명
scripts/            모든 import 가 안쪽을 향하는지 검사 — ui → presentation → domain ← data
licenses/           hash-wasm 안의 알고리즘별 고지와 맨 위 아이콘의 라이선스 (CC BY-SA 4.0)
docs/               이 README 들
index.html          데모 페이지
```

hash-wasm 은 `data` 만, Svelte 는 `ui` 와 `app` 만 import 합니다. `npm run check` 가 이를 지킵니다. 모든 언어의 문구와 설명은
영어와 키 · 자리표시자가 같아야 하고, 타입 검사와 테스트가 이것도 지킵니다.

## 한계

- 비밀번호 해시 — bcrypt, scrypt, Argon2, PBKDF2 — 는 없습니다. 솔트와 비용을 받는, 다른 도구의 일입니다.
- 파일은 한 번에 하나입니다. 폴더는 읽지 않습니다.
- 글은 언제나 UTF-8 로 계산하고, 줄바꿈은 모두 한 가지로 씁니다. 다른 바이트 — UTF-16, 섞인 줄바꿈 — 를 계산하려면 파일로
  저장해 그 파일을 계산합니다.
- HMAC 키는 글입니다. 16진수 바이트로 된 키는 넣을 수 없습니다.
- SHAKE128 과 SHAKE256 은 256비트와 512비트를, BLAKE2b · BLAKE2s · BLAKE3 는 512 · 256 · 256비트를 냅니다. 다른 출력 길이와
  BLAKE2 · BLAKE3 의 키 모드는 없습니다.
- CRC-16 과 CRC-64 에는 변종이 많습니다. 여기에는 위의 CRC-16 네 가지와 CRC-64/XZ 만 있습니다.
- 알고리즘을 많이 켤수록 큰 파일이 오래 걸립니다. 파일의 조각마다 켠 알고리즘을 차례로 모두 거치기 때문입니다.

## 라이선스

MIT — [LICENSE](../LICENSE) 를 보세요. hash-wasm, 그 안의 알고리즘들, Svelte 의 라이선스는 빌드가 만드는
`THIRD_PARTY_LICENSES.txt` 에 있고, 알고리즘별 고지는
[`licenses/hash-wasm-algorithms.txt`](../licenses/hash-wasm-algorithms.txt) 에도 있습니다.
맨 위의 아이콘은 CC BY-SA 4.0 — [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt) 를 보세요.
