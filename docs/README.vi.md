<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Biểu tượng ứng dụng"></p>

<h1 align="center">Công cụ tạo mã hash cho web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <img alt="WebAssembly" src="https://img.shields.io/badge/WebAssembly-hash--wasm-654FF0?logo=webassembly&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/vi/services/hash-generator/">Trang web</a> · <a href="https://hobbyworker.me/vi/projects/hash-generator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Liên hệ</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <b>Tiếng Việt</b> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Một web component tính mã băm của văn bản hoặc tệp bằng nhiều thuật toán cùng lúc — ban đầu là MD5, SHA-1,
SHA-256 và SHA-512, và bất kỳ thuật toán nào trong số 40 thuật toán khi được bật — rồi so sánh chúng với giá trị
được dán từ trang tải xuống. Tệp chỉ được đọc một lần, từng phần một, trong Web Worker, nên tệp nặng vài
gigabyte vẫn xử lý được và trang vẫn phản hồi bình thường. Mọi thứ diễn ra trong trình duyệt: văn bản, tệp, mã
băm và khóa không bao giờ được gửi đi đâu.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Công cụ tạo mã hash với 'The quick brown fox jumps over the lazy dog' đã được nhập vào: các giá trị MD5, SHA-1, SHA-256 và SHA-512, mỗi giá trị kèm một nút sao chép, và một giá trị được dán vào được xác định là khớp với SHA-256">
  </picture>
</p>

| Nhóm                                   | Thuật toán                                                                                                                                                                                                                                                                                                      |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hàm băm mật mã                         | MD2 · MD4 · MD5 · SHA-1 · SHA-224 · SHA-256 · SHA-384 · SHA-512 · SHA-512/224 · SHA-512/256 · SHA3-224 · SHA3-256 · SHA3-384 · SHA3-512 · SHAKE128 · SHAKE256 · Keccak-224 · Keccak-256 · Keccak-384 · Keccak-512 · BLAKE2b-512 · BLAKE2s-256 · BLAKE3 · RIPEMD-160 · RIPEMD-256 · RIPEMD-320 · Whirlpool · SM3 |
| Checksum                               | CRC-16/ARC · CRC-16/CCITT-FALSE · CRC-16/MODBUS · CRC-16/XMODEM · CRC-32 · CRC-32C · CRC-64/XZ · Adler-32                                                                                                                                                                                                       |
| Hàm băm nhanh (không dùng cho bảo mật) | xxHash32 · xxHash64 · XXH3-64 · XXH3-128                                                                                                                                                                                                                                                                        |

- **So sánh** — dán giá trị ghi trên trang tải xuống, công cụ sẽ cho biết giá trị đó khớp với thuật toán nào,
  hoặc không khớp với thuật toán nào cả. Công cụ đọc được giá trị đứng riêng (chữ hoa hay chữ thường đều được),
  giá trị có nhãn (`sha256:…`, `SHA256 (file.iso) = …`), một dòng đầu ra của `sha256sum` hoặc `md5sum`, giá trị
  Subresource Integrity (`sha384-…`), Base64, và đầu ra của `certutil` và `Get-FileHash` trên Windows.
- **HMAC** — khi đã nhập khóa, các hàm băm mật mã cho ra giá trị HMAC thay cho mã băm thông thường. Checksum,
  hàm băm nhanh và SHAKE không có HMAC. Khóa không bao giờ được lưu.
- **Cách viết** — thập lục phân chữ thường, chữ hoa, hoặc Base64.
- **Giải thích thuật toán** — tab thứ hai giải thích từng thuật toán: các thông tin cơ bản, sơ đồ cấu trúc, cách
  tính theo từng bước, độ an toàn, nơi nó được dùng và các thuật toán cùng họ.

<p align="center"><img src="../.github/guide.png" width="720" alt="Tab Giải thích thuật toán đang mở ở SHA-256: danh sách thuật toán ở bên trái, còn bên phải là bảng thông tin cơ bản — cấu trúc Merkle–Damgård, khối 512 bit, 64 vòng — nằm trên sơ đồ các khối đi qua hàm nén"></p>

Phần lớn thuật toán đến từ [hash-wasm](https://github.com/Daninet/hash-wasm), ở dạng WebAssembly. Những thuật
toán mà hash-wasm không có — MD2, SHA-512/224, SHA-512/256, SHAKE128, SHAKE256, RIPEMD-256, RIPEMD-320 và bốn
biến thể CRC-16 — được viết tại đây bằng TypeScript. Mọi thuật toán đều được kiểm thử với các giá trị kiểm thử
đã được công bố.

Công cụ hỗ trợ 22 ngôn ngữ — tiếng Anh, tiếng Hàn, tiếng Nhật, tiếng Trung (Giản thể và Phồn thể), tiếng Đức,
tiếng Tây Ban Nha (Tây Ban Nha và Mỹ Latinh), tiếng Pháp, tiếng Ý, tiếng Bồ Đào Nha (Bồ Đào Nha và Brazil),
tiếng Hà Lan, tiếng Thụy Điển, tiếng Ba Lan, tiếng Nga, tiếng Thổ Nhĩ Kỳ, tiếng Ả Rập, tiếng Hindi, tiếng Thái,
tiếng Indonesia và tiếng Việt — và hiển thị theo ngôn ngữ của trang chứa nó. Với các ngôn ngữ khác, công cụ hiển
thị bằng tiếng Anh. Màu sắc theo thiết lập sáng hoặc tối của thiết bị, hoặc theo thiết lập của chính trang khi
trang truyền thiết lập đó cho công cụ.

Mã nguồn trong kho này được cấp phép MIT. Biểu tượng ở đầu trang chỉ để minh họa: biểu tượng này không thuộc phạm vi
giấy phép MIT mà được cấp phép CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), và không có
trong các bản build từ kho này.

## Dùng thử

Công cụ tạo mã hash chạy trên [hobbyworker.me](https://hobbyworker.me/vi/services/hash-generator/), với đủ 22
ngôn ngữ.

## Yêu cầu

- Trình duyệt phiên bản mới: Chrome hoặc Edge 111 trở lên, Safari 16.4 trở lên, Firefox 114 trở lên.
- Không kết nối tới đâu cả: công cụ không gửi yêu cầu nào ngoài việc tải các tệp của chính nó. Content Security
  Policy phải cho phép các tệp đó và WebAssembly (`script-src 'self' 'wasm-unsafe-eval'`), worker
  (`worker-src 'self'`, hoặc `script-src` nếu không đặt `worker-src`) và các style mà phần tử đặt vào shadow
  root của chính nó (`style-src 'unsafe-inline'`).

## Build

```sh
npm install
npm run dev     # trang demo ở cổng 5186, có nút chuyển ngôn ngữ, chủ đề và chiều rộng
npm test        # kiểm thử đơn vị (Vitest)
npm run build   # dist/hash-generator.js, các chunk của nó và THIRD_PARTY_LICENSES.txt
```

Việc build và kiểm thử đã được kiểm tra với Node.js 24.

`dist/hash-generator.js` là một ES module có kèm Svelte và đăng ký `<hash-generator>` khi được tải. Bên cạnh nó
là các chunk, được tải khi cần: worker tính mã băm (`hash-generator-worker-….js`, bên trong có hash-wasm), chuỗi
giao diện của từng ngôn ngữ ngoài tiếng Anh (`hash-generator-ko-….js`) và phần giải thích thuật toán của từng
ngôn ngữ (`hash-generator-explain-ko-….js`). Hãy để tất cả trong cùng một thư mục, và phát hành
`THIRD_PARTY_LICENSES.txt` cùng với chúng.

## Cách dùng

1. Nhập hoặc dán văn bản, các giá trị sẽ hiện ra ngay khi bạn nhập. Hoặc thả một tệp vào ô văn bản, dán tệp, hay
   nhấn **Chọn tệp**: ô văn bản chuyển thành thẻ của tệp đó, và **Bỏ tệp** đưa ô văn bản trở lại. Với tệp lớn,
   công cụ cho biết việc tính toán đã đến đâu, kèm nút **Hủy**.
   Văn bản dài hơn 50.000 ký tự thì quá dài để hiển thị: ô văn bản chuyển thành thẻ ghi kích thước của nó, các giá trị
   vẫn được tính trên toàn bộ văn bản, và **Xóa văn bản** đưa ô văn bản trống trở lại.
2. **Chọn thuật toán** mở danh sách đủ 40 thuật toán, chia theo ba nhóm ở trên; mỗi thuật toán có một nút mở
   trang của nó trong phần giải thích. Dòng cuối của danh sách giá trị, **Bật thuật toán khác**, cũng mở danh
   sách này. Các thuật toán đang bật được ghi nhớ trên thiết bị.
3. Mỗi giá trị có một nút sao chép, và **Sao chép tất cả** sao chép mọi giá trị đang hiển thị, mỗi giá trị một
   dòng (`SHA-256: …`). **Chữ hoa** và **Base64** thay đổi cách viết các giá trị.
4. Văn bản được băm dưới dạng UTF-8, đúng nguyên văn — kể cả khoảng trắng ở hai đầu và dòng trống cuối cùng. Dấu
   xuống dòng được băm là LF; khi bật **Xuống dòng kiểu Windows (CRLF)**, chúng được băm là CR LF, để khớp với
   giá trị tạo từ một tệp văn bản trên Windows.
5. **Khóa HMAC** mở một ô để nhập khóa. Khi ô này có khóa, các giá trị là giá trị HMAC; thuật toán không có HMAC
   sẽ ghi **Không có HMAC**. Khóa là văn bản, được dùng dưới dạng các byte UTF-8 của nó.
6. **Giá trị cần so sánh** nhận giá trị được dán ở bất kỳ dạng nào nêu trên. Kết quả là **Khớp** kèm tên thuật
   toán — dòng của thuật toán đó trong danh sách giá trị cũng được đánh dấu — hoặc **Không khớp**. Khi giá trị
   trông giống giá trị của một thuật toán đang tắt, công cụ cho biết đó là thuật toán nào, kèm một nút để bật
   nó.
7. MD2, MD4, MD5 và SHA-1 được gắn nhãn **Dễ bị tấn công va chạm**: chúng vẫn cho biết tệp có bị hỏng hay không,
   nhưng không cho biết có ai cố ý sửa tệp hay không.
8. **Giải thích thuật toán**, tab thứ hai, liệt kê các thuật toán và giải thích thuật toán được chọn trong danh
   sách. Ở tab thứ nhất, tên thuật toán của mỗi giá trị mở trang của thuật toán đó.

## Dùng trong trang web

```html
<script type="module" src="hash-generator.js"></script>
<hash-generator></hash-generator>
```

Phần tử không có thuộc tính riêng nào.

- Ngôn ngữ là `lang` của phần tử hoặc của phần tử tổ tiên gần nhất — thường là `<html lang>` — và thay đổi theo
  nó. Chỉ khi không phần tử nào khai báo ngôn ngữ thì ngôn ngữ của trình duyệt mới được dùng. Các ngôn ngữ là
  `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Tây Ban Nha) `es-419` (Mỹ Latinh) `fr` `pt` (Bồ Đào Nha) `pt-br`
  (Brazil) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; các thẻ ngôn ngữ như `zh-TW` hay `pt-BR` được
  ánh xạ sang ngôn ngữ tương ứng.
- Sáng hay tối là do `color-scheme` của CSS quyết định, mặc định theo thiết lập của thiết bị. Để theo chế độ tối
  của trang, hãy đặt `color-scheme` cho phần tử: `hash-generator { color-scheme: inherit; }` lấy giá trị của
  trang, hoặc `hash-generator { color-scheme: dark; }` trong lúc trang đang ở chế độ tối. Các trình duyệt không
  có `light-dark()` (Chrome và Edge trước 123, Firefox trước 120, Safari trước 17.5) hiển thị màu sáng.
- Phần tử lấp đầy chiều rộng mà phần tử chứa nó cấp cho và tự sắp xếp lại khi chiều rộng đó hẹp.
- `localStorage` lưu một mục duy nhất, `hash-generator:preferences`: các thuật toán đang bật, chữ hoa, Base64 và
  kiểu xuống dòng. Văn bản, tên tệp, mã băm và khóa không bao giờ được lưu.
- Địa chỉ trang cho biết tab nào đang mở: `?tab=algorithms` là phần giải thích và `&algorithm=sha256` là trang
  của một thuật toán, nhờ đó có thể liên kết tới một trang của phần giải thích. Phần tử ghi hai tham số này bằng
  `history.replaceState` và giữ nguyên mọi tham số khác.
- Thao tác của người dùng được phát ra dưới dạng sự kiện `hash-generator` có bubbling và composed. `detail` của
  nó chứa loại và con số, không bao giờ chứa văn bản, tên tệp, mã băm hay khóa:

  | `detail.type` | Được gửi                                                                                                                                                                | Các trường khác                                                                                                                                                       |
  | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `hash`        | khi các giá trị được hiển thị — với văn bản là sau khi văn bản giữ nguyên trong 1.5 giây, với tệp là ngay lập tức; không bao giờ hai lần liên tiếp cho cùng một đầu vào | `method` (`text` `file`), `count` — số giá trị được hiển thị, `hmac` (`true` `false`), và với tệp thì có `size` (`under_1mb` `under_100mb` `under_1gb` `1gb_or_more`) |
  | `copy`        | khi một giá trị được sao chép                                                                                                                                           | `algorithm` (một id như `sha256`, hoặc `all`)                                                                                                                         |
  | `verify`      | khi giá trị dán vào đã được so sánh                                                                                                                                     | `result` (`match` `mismatch` `not_computed` `no_hmac` `unknown_length` `unreadable`), và nếu là `match` thì có `algorithm`                                            |
  | `algorithm`   | khi một thuật toán được bật hoặc tắt                                                                                                                                    | `algorithm`, `action` (`on` `off`), `count` — số thuật toán đang bật sau đó                                                                                           |
  | `option`      | khi một tùy chọn được thay đổi                                                                                                                                          | `option` (`uppercase` `base64` `crlf`), `checked` (`true` `false`)                                                                                                    |
  | `cancel`      | khi việc tính toán bị dừng                                                                                                                                              | `method` (`text` `file`)                                                                                                                                              |
  | `tab`         | khi một tab được chọn                                                                                                                                                   | `tab` (`hash` `algorithms`)                                                                                                                                           |
  | `explain`     | khi trang của một thuật toán được mở                                                                                                                                    | `algorithm`, `placement` (`picker` `row` `list`)                                                                                                                      |

  `EVENT` và kiểu `HashEvent` được export.

Một bản build riêng có thể thêm hai phần vào công cụ. `buttonRowItem()` trả về một component Svelte được vẽ ở
cuối hàng bên dưới ô văn bản, còn `footer()` trả về một component được vẽ ở dưới cùng; mỗi component nhận ngôn
ngữ đang hiển thị (`{ language }`) và nằm bên trong shadow root của công cụ, dùng màu của công cụ:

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

`src/app/index.ts` không đăng ký gì, nên lớp con có thể lấy tên `hash-generator`. Mã nguồn được viết với các
alias đường dẫn đặt trong `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`); bản build biên dịch mã
nguồn này cũng cần các alias đó.

## Cấu trúc

```
src/
├── domain/         các thuật toán và thông tin cơ bản của chúng, cách văn bản thành byte, cách viết giá trị, đọc giá trị được dán (không có nhập xuất)
├── data/           tính mã băm — hash-wasm và các thuật toán viết tại đây — Web Worker, localStorage, clipboard, địa chỉ và ngôn ngữ của trang
├── presentation/   những gì giao diện vẽ: các giá trị và trạng thái của chúng, các tab, các sự kiện, ngôn ngữ
├── ui/             giao diện (Svelte), chuỗi giao diện bằng 22 ngôn ngữ (words/), phần giải thích thuật toán bằng 22 ngôn ngữ (explain/), các sơ đồ
└── app/            phần tử <hash-generator> — index.ts là API công khai và không đăng ký gì, main.ts là điểm vào của bundle
tests/              Vitest — giá trị kiểm thử cho mọi thuật toán, đầu vào được đưa vào từng phần, văn bản và cách viết, giá trị được dán, chuỗi giao diện và phần giải thích
scripts/            kiểm tra rằng mọi import đều hướng vào trong: ui → presentation → domain ← data
licenses/           thông báo giấy phép của các thuật toán bên trong hash-wasm và giấy phép của biểu tượng ở đầu trang (CC BY-SA 4.0)
docs/               các README này
index.html          trang demo
```

Chỉ `data` import hash-wasm, và chỉ `ui` và `app` import Svelte; `npm run check` đảm bảo điều đó. Chuỗi giao
diện và phần giải thích của mọi ngôn ngữ có cùng khóa và placeholder với tiếng Anh; trình kiểm tra kiểu và các
bài kiểm thử cũng đảm bảo điều này.

## Hạn chế

- Hàm băm mật khẩu — bcrypt, scrypt, Argon2, PBKDF2 — không có ở đây. Chúng cần salt và tham số chi phí, và là
  việc của một công cụ khác.
- Mỗi lần chỉ một tệp. Không đọc thư mục.
- Văn bản luôn được băm dưới dạng UTF-8 và mọi dấu xuống dòng đều được viết theo một kiểu. Để băm các byte khác
  — UTF-16, kiểu xuống dòng lẫn lộn — hãy lưu chúng thành tệp rồi băm tệp đó.
- Khóa HMAC là văn bản. Không thể nhập khóa ở dạng các byte thập lục phân.
- SHAKE128 và SHAKE256 cho ra 256 và 512 bit; BLAKE2b, BLAKE2s và BLAKE3 cho ra 512, 256 và 256 bit. Các độ dài
  đầu ra khác, cũng như chế độ có khóa của BLAKE2 và BLAKE3, không được hỗ trợ.
- CRC-16 và CRC-64 có nhiều biến thể; ở đây chỉ có bốn biến thể CRC-16 nêu trên và CRC-64/XZ.
- Càng bật nhiều thuật toán, tệp lớn càng mất nhiều thời gian: từng phần của tệp lần lượt đi qua mỗi thuật toán
  đó.

## Giấy phép

MIT — xem [LICENSE](../LICENSE). Giấy phép của hash-wasm, của các thuật toán bên trong nó và của Svelte nằm
trong `THIRD_PARTY_LICENSES.txt`, do quá trình build ghi ra; thông báo giấy phép của các thuật toán cũng có
trong [`licenses/hash-wasm-algorithms.txt`](../licenses/hash-wasm-algorithms.txt).
Biểu tượng ở đầu trang: CC BY-SA 4.0 — xem [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
