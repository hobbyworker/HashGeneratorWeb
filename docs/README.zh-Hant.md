<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="App 圖像"></p>

<h1 align="center">網頁版雜湊值計算工具</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <img alt="WebAssembly" src="https://img.shields.io/badge/WebAssembly-hash--wasm-654FF0?logo=webassembly&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/zh-hant/services/hash-generator/">網站</a> · <a href="https://hobbyworker.me/zh-hant/projects/hash-generator/">部落格</a> · <a href="mailto:support@hobbyworker.me">聯絡</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <b>繁體中文</b></p>

這是一個Web Component，能用多種演算法同時計算文字或檔案的雜湊值（預設是MD5、SHA-1、SHA-256和SHA-512，
全部40種之中的任何一種都可以開啟），並與從下載頁面貼上的值比對。檔案在Web Worker中分段讀取，而且只讀一次，
因此數GB的檔案也能處理，頁面也不會卡住。一切都在瀏覽器內完成：文字、檔案、雜湊值和金鑰都不會傳送到任何地方。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="輸入了「The quick brown fox jumps over the lazy dog」的雜湊值計算工具：MD5、SHA-1、SHA-256和SHA-512的值各附有複製按鈕，貼上的值則顯示與SHA-256相符">
  </picture>
</p>

| 類別                       | 演算法                                                                                                                                                                                                                                                                                                          |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 密碼學雜湊                 | MD2 · MD4 · MD5 · SHA-1 · SHA-224 · SHA-256 · SHA-384 · SHA-512 · SHA-512/224 · SHA-512/256 · SHA3-224 · SHA3-256 · SHA3-384 · SHA3-512 · SHAKE128 · SHAKE256 · Keccak-224 · Keccak-256 · Keccak-384 · Keccak-512 · BLAKE2b-512 · BLAKE2s-256 · BLAKE3 · RIPEMD-160 · RIPEMD-256 · RIPEMD-320 · Whirlpool · SM3 |
| 檢查碼                     | CRC-16/ARC · CRC-16/CCITT-FALSE · CRC-16/MODBUS · CRC-16/XMODEM · CRC-32 · CRC-32C · CRC-64/XZ · Adler-32                                                                                                                                                                                                       |
| 快速雜湊（不適合安全用途） | xxHash32 · xxHash64 · XXH3-64 · XXH3-128                                                                                                                                                                                                                                                                        |

- **比對**：貼上下載頁面列出的值，本工具會指出它與哪一種演算法的值相符，或是與任何一種都不相符。
  可讀取的格式包括：大小寫皆可的純雜湊值、帶標籤的值（`sha256:…`、`SHA256 (file.iso) = …`）、
  `sha256sum`或`md5sum`的一行輸出、Subresource Integrity值（`sha384-…`）、Base64，
  以及Windows的`certutil`和`Get-FileHash`的輸出。
- **HMAC**：輸入金鑰後，密碼學雜湊會改為輸出HMAC值。檢查碼、快速雜湊和SHAKE沒有HMAC。金鑰不會被儲存。
- **表示法**：小寫十六進位、大寫，或Base64。
- **演算法說明**：第二個頁籤會說明每一種演算法，包括基本資料、結構圖、逐步的計算過程、安全性、用途，
  以及同系列的演算法。

<p align="center"><img src="../.github/guide.png" width="720" alt="開啟SHA-256的演算法說明頁籤：左側是演算法清單，右側是基本資料表（Merkle–Damgård結構、512位元區塊、64回合），下方是各區塊通過壓縮函數的示意圖"></p>

大部分演算法來自以WebAssembly實作的[hash-wasm](https://github.com/Daninet/hash-wasm)。它沒有的演算法（MD2、
SHA-512/224、SHA-512/256、SHAKE128、SHAKE256、RIPEMD-256、RIPEMD-320和四種CRC-16）則在這裡以TypeScript撰寫。
每一種演算法都以公開的測試向量測試過。

本工具提供22種語言：英文、韓文、日文、中文（簡體和繁體）、德文、西班牙文（西班牙和拉丁美洲）、法文、義大利文、
葡萄牙文（葡萄牙和巴西）、荷蘭文、瑞典文、波蘭文、俄文、土耳其文、阿拉伯文、印地文、泰文、印尼文和越南文，
並會跟隨所在頁面的語言。其他語言則以英文顯示。配色會跟隨裝置的淺色或深色設定；如果頁面把自己的設定傳下來，
則跟隨頁面的設定。

本儲存庫的原始碼採用 MIT 授權條款。最上方的圖像僅供展示，它不採用 MIT 授權條款，而是採用 CC BY-SA 4.0 授權條款（[`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)），以本儲存庫建置出的檔案也不包含它。

## 試用

雜湊值計算工具可在[hobbyworker.me](https://hobbyworker.me/zh-hant/services/hash-generator/)上使用，
22種語言都有提供。

## 需求

- 新版瀏覽器：Chrome或Edge 111以上、Safari 16.4以上、Firefox 114以上。
- 不會連線到任何地方：除了載入自己的檔案之外，本工具不會發出任何請求。
  Content Security Policy必須允許這些檔案和WebAssembly（`script-src 'self' 'wasm-unsafe-eval'`）、
  worker（`worker-src 'self'`；未設定`worker-src`時則是`script-src`），
  以及元素放進自己shadow root的樣式（`style-src 'unsafe-inline'`）。

## 建置

```sh
npm install
npm run dev     # 示範頁面，連接埠5186，可切換語言、主題和寬度
npm test        # 單元測試（Vitest）
npm run build   # dist/hash-generator.js、它的chunk，以及THIRD_PARTY_LICENSES.txt
```

建置和測試已在Node.js 24上確認過。

`dist/hash-generator.js`是內含Svelte的ES模組，載入時會註冊`<hash-generator>`。
旁邊是它的chunk，需要時才會載入：負責計算雜湊的worker（`hash-generator-worker-….js`，
內含hash-wasm）、英文以外各語言的介面文字（`hash-generator-ko-….js`），
以及各語言的演算法說明（`hash-generator-explain-ko-….js`）。請將它們放在同一個資料夾，
並一併附上`THIRD_PARTY_LICENSES.txt`。

## 使用方式

1. 輸入或貼上文字，雜湊值會隨著輸入即時顯示。也可以把檔案拖放到文字方塊、貼上檔案，或按「**選擇檔案**」：
   文字方塊會變成該檔案的卡片，按「**移除檔案**」則會變回文字方塊。處理大型檔案時會顯示計算進度，
   並提供「**取消**」。
   超過5萬個字元的文字太長，不會顯示：文字方塊會變成標示其大小的卡片，值仍以整段文字計算，
   按「**清除文字**」則會變回空的文字方塊。
2. 「**選擇演算法**」會開啟全部40種演算法的清單，依上方的三個類別排列；每種演算法都有一個按鈕，
   可開啟它在演算法說明中的頁面。雜湊值清單的最後一行「**開啟其他演算法**」也會開啟同一份清單。
   已開啟的演算法會記在裝置上。
3. 每個值都有複製按鈕；「**全部複製**」會複製所有顯示中的值，每行一個（`SHA-256: …`）。
   「**大寫**」和「**Base64**」可改變值的表示法。
4. 文字會以UTF-8計算，內容完全照原樣，前後的空白和最後的空行也包含在內。換行字元以LF計算；
   開啟「**Windows換行字元（CRLF）**」則以CR LF計算，以便與Windows上由文字檔算出的值對照。
5. 「**HMAC金鑰**」會展開金鑰欄位。欄位中有金鑰時，顯示的都是HMAC值；沒有HMAC的演算法會顯示「**無HMAC**」。
   金鑰是文字，實際使用的是它的UTF-8位元組。
6. 「**要比對的值**」可貼上前述任何一種格式的值。
   結果會是「**相符**」加上演算法名稱（雜湊值清單中對應的那一行也會標示出來），或是「**不相符**」。
   如果這個值看起來屬於某種尚未開啟的演算法，本工具會指出是哪一種，並提供開啟它的按鈕。
7. MD2、MD4、MD5和SHA-1會標示「**易受碰撞攻擊**」：它們仍可用來檢查檔案是否損毀，
   但無法辨別檔案是否被人故意竄改。
8. 第二個頁籤「**演算法說明**」列出演算法，並說明從清單中所選的演算法。在第一個頁籤點選某個值的演算法名稱，
   就會開啟該演算法的頁面。

## 在頁面中使用

```html
<script type="module" src="hash-generator.js"></script>
<hash-generator></hash-generator>
```

此元素沒有自己專屬的屬性。

- 語言取自元素的`lang`，沒有的話則取自最近的祖先元素（通常是`<html lang>`），並隨之改變。
  只有在沒有任何元素宣告語言時，才會使用瀏覽器的語言。支援的語言有`en` `ko` `ja` `zh-hans` `zh-hant` `id`
  `es`（西班牙）`es-419`（拉丁美洲）`fr` `pt`（葡萄牙）`pt-br`（巴西）`vi` `de` `it` `pl` `ru` `th` `ar` `nl`
  `sv` `tr` `hi`；`zh-TW`或`pt-BR`這類標籤會對應到相符的語言。
- 淺色或深色由CSS的`color-scheme`決定，預設跟隨裝置的設定。要跟隨頁面的深色模式，
  請為元素指定`color-scheme`：`hash-generator { color-scheme: inherit; }`會沿用頁面的設定，
  也可以在頁面為深色時套用`hash-generator { color-scheme: dark; }`。
  不支援`light-dark()`的瀏覽器（Chrome和Edge 123之前、Firefox 120之前、Safari 17.5之前的版本）會以淺色顯示。
- 元素會填滿容器給它的寬度，寬度較窄時會重新排列版面。
- `localStorage`只保存一個項目`hash-generator:preferences`：已開啟的演算法、大寫、Base64和換行字元。
  文字、檔案名稱、雜湊值和金鑰都不會保存。
- 頁面的網址會標明目前開啟的頁籤：`?tab=algorithms`是演算法說明，`&algorithm=sha256`是某一種演算法的頁面，
  因此可以直接連結到說明中的某一頁。元素以`history.replaceState`寫入這兩個參數，其他參數則維持原狀。
- 使用者的操作會以`hash-generator`事件送出，此事件會冒泡，而且是composed。它的`detail`只包含種類和數字，
  絕不包含文字、檔案名稱、雜湊值或金鑰：

  | `detail.type` | 送出時機                                                                            | 其他欄位                                                                                                                                                |
  | ------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `hash`        | 顯示雜湊值時：文字在維持不變1.5秒後送出，檔案則立即送出；同一份輸入不會連續送出兩次 | `method`（`text` `file`）、`count`（顯示的雜湊值數量）、`hmac`（`true` `false`），檔案另有`size`（`under_1mb` `under_100mb` `under_1gb` `1gb_or_more`） |
  | `copy`        | 複製雜湊值時                                                                        | `algorithm`（`sha256`這類id，或`all`）                                                                                                                  |
  | `verify`      | 貼上的值比對完成時                                                                  | `result`（`match` `mismatch` `not_computed` `no_hmac` `unknown_length` `unreadable`），結果為`match`時另有`algorithm`                                   |
  | `algorithm`   | 開啟或關閉演算法時                                                                  | `algorithm`、`action`（`on` `off`）、`count`（之後開啟的演算法數量）                                                                                    |
  | `option`      | 變更選項時                                                                          | `option`（`uppercase` `base64` `crlf`）、`checked`（`true` `false`）                                                                                    |
  | `cancel`      | 停止計算時                                                                          | `method`（`text` `file`）                                                                                                                               |
  | `tab`         | 選擇頁籤時                                                                          | `tab`（`hash` `algorithms`）                                                                                                                            |
  | `explain`     | 開啟某種演算法的頁面時                                                              | `algorithm`、`placement`（`picker` `row` `list`）                                                                                                       |

  `EVENT`和`HashEvent`型別都有匯出。

自行建置的版本可以為本工具加上兩個部分。`buttonRowItem()`回傳的Svelte元件會繪製在文字方塊下方那一列的末端，
`footer()`回傳的元件則繪製在最底部；兩者都會收到目前顯示的語言（`{ language }`），並位於本工具的shadow root內，
套用本工具的配色：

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

`src/app/index.ts`不會註冊任何東西，因此子類別可以使用`hash-generator`這個名稱。
原始碼使用了`vite.config.ts`中設定的路徑別名（`$domain`、`$data`、`$presentation`、`$ui`）；
要編譯這份原始碼的建置也需要相同的別名。

## 結構

```
src/
├── domain/         演算法及其基本資料、文字如何轉成位元組、值的表示法、解讀貼上的值（不涉及輸入輸出）
├── data/           雜湊計算（hash-wasm和在這裡撰寫的演算法）、Web Worker、localStorage、剪貼簿、頁面的網址和語言
├── presentation/   介面要繪製的內容：雜湊值及其狀態、頁籤、事件、語言
├── ui/             介面（Svelte）、22種語言的介面文字（words/）、22種語言的演算法說明（explain/）、結構圖
└── app/            <hash-generator>元素：index.ts是公開API，不註冊任何東西；main.ts是bundle的進入點
tests/              Vitest：所有演算法的測試向量、分段送入的輸入、文字與表示法、貼上的值、介面文字與說明
scripts/            檢查所有import都指向內層：ui → presentation → domain ← data
licenses/           hash-wasm內含演算法的授權聲明，以及最上方圖像的授權條款（CC BY-SA 4.0）
docs/               這些README
index.html          示範頁面
```

只有`data`會匯入hash-wasm，只有`ui`和`app`會匯入Svelte；`npm run check`會確認這一點。每種語言的介面文字和說明，
鍵和預留位置都與英文相同；型別檢查和測試也會確認這一點。

## 限制

- 不包含密碼雜湊（bcrypt、scrypt、Argon2、PBKDF2）。它們需要鹽值（salt）和成本參數，屬於另一種工具。
- 一次只能處理一個檔案，不會讀取資料夾。
- 文字一律以UTF-8計算，換行字元也一律寫成同一種。要計算其他位元組內容（UTF-16、混用的換行字元）的雜湊值，
  請先存成檔案，再計算該檔案。
- HMAC金鑰是文字，無法輸入以十六進位位元組表示的金鑰。
- SHAKE128和SHAKE256分別輸出256和512位元；BLAKE2b、BLAKE2s和BLAKE3分別輸出512、256和256位元。
  不提供其他輸出長度，也不提供BLAKE2和BLAKE3的金鑰模式。
- CRC-16和CRC-64有許多變體；這裡只有上述四種CRC-16和CRC-64/XZ。
- 開啟的演算法越多，大型檔案花的時間就越長：檔案的每一段都要依序送入每一種演算法。

## 授權條款

MIT，詳見[LICENSE](../LICENSE)。hash-wasm、它內含的演算法以及Svelte的授權條款，
都收錄在建置時產生的`THIRD_PARTY_LICENSES.txt`；
各演算法的授權聲明也收錄在[`licenses/hash-wasm-algorithms.txt`](../licenses/hash-wasm-algorithms.txt)。
最上方的圖像採用 CC BY-SA 4.0 — 請參閱 [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt)。
