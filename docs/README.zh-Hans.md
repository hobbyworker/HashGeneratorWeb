<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="应用图标"></p>

<h1 align="center">用于网页的哈希值计算器</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <img alt="WebAssembly" src="https://img.shields.io/badge/WebAssembly-hash--wasm-654FF0?logo=webassembly&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/zh-hans/services/hash-generator/">网站</a> · <a href="https://hobbyworker.me/zh-hans/projects/hash-generator/">博客</a> · <a href="mailto:support@hobbyworker.me">联系我们</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <b>简体中文</b> · <a href="README.zh-Hant.md">繁體中文</a></p>

这是一个Web组件，能用多种算法同时计算文本或文件的哈希值，并与从下载页面粘贴的值进行比对。
默认计算MD5、SHA-1、SHA-256和SHA-512，全部40种算法都可以按需开启。文件在Web Worker中逐段读取，只读一次，
因此几GB的文件也能处理，页面也始终保持响应。一切都在浏览器中完成：文本、文件、哈希值和密钥都不会发送到任何地方。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="输入了“The quick brown fox jumps over the lazy dog”的哈希值计算器：MD5、SHA-1、SHA-256和SHA-512的值各带一个复制按钮，粘贴的值显示为与SHA-256一致">
  </picture>
</p>

| 类别                       | 算法                                                                                                                                                                                                                                                                                                            |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 加密哈希                   | MD2 · MD4 · MD5 · SHA-1 · SHA-224 · SHA-256 · SHA-384 · SHA-512 · SHA-512/224 · SHA-512/256 · SHA3-224 · SHA3-256 · SHA3-384 · SHA3-512 · SHAKE128 · SHAKE256 · Keccak-224 · Keccak-256 · Keccak-384 · Keccak-512 · BLAKE2b-512 · BLAKE2s-256 · BLAKE3 · RIPEMD-160 · RIPEMD-256 · RIPEMD-320 · Whirlpool · SM3 |
| 校验和                     | CRC-16/ARC · CRC-16/CCITT-FALSE · CRC-16/MODBUS · CRC-16/XMODEM · CRC-32 · CRC-32C · CRC-64/XZ · Adler-32                                                                                                                                                                                                       |
| 快速哈希（不适合安全用途） | xxHash32 · xxHash64 · XXH3-64 · XXH3-128                                                                                                                                                                                                                                                                        |

- **比对**：粘贴下载页面上给出的值，工具会指出它与哪种算法的值一致，或者与哪种都不一致。可以识别的形式有：
  单独的值（大小写均可）、带标签的值（`sha256:…`、`SHA256 (file.iso) = …`）、`sha256sum`或`md5sum`输出的一行、
  Subresource Integrity值（`sha384-…`）、Base64，以及Windows的`certutil`和`Get-FileHash`的输出。
- **HMAC**：输入密钥后，加密哈希给出的就是HMAC值。校验和、快速哈希和SHAKE没有HMAC。密钥不会被保存。
- **表示形式**：小写或大写的十六进制，或Base64。
- **算法说明**：第二个标签页讲解每一种算法，包括基本信息、结构图、分步的计算过程、安全性、用途，
  以及同系列的算法。

<p align="center"><img src="../.github/guide.png" width="720" alt="打开了SHA-256的算法说明标签页：左侧是算法列表，右侧是基本信息表（Merkle–Damgård结构、512位分组、64轮），表的下方是各分组依次通过压缩函数的示意图"></p>

大部分算法来自以WebAssembly实现的[hash-wasm](https://github.com/Daninet/hash-wasm)。它没有的算法（MD2、
SHA-512/224、SHA-512/256、SHAKE128、SHAKE256、RIPEMD-256、RIPEMD-320以及四种CRC-16）在这里用TypeScript编写。
每种算法都用公开的测试向量做了测试。

本工具提供22种语言：英语、韩语、日语、中文（简体和繁体）、德语、西班牙语（西班牙和拉丁美洲）、法语、意大利语、
葡萄牙语（葡萄牙和巴西）、荷兰语、瑞典语、波兰语、俄语、土耳其语、阿拉伯语、印地语、泰语、印度尼西亚语和越南语，
并跟随所在页面的语言。其他语言一律显示英语。配色跟随设备的浅色或深色设置；如果页面把自己的设置传给它，
则跟随页面的设置。

本仓库的源代码采用 MIT 许可证。顶部的图标仅供展示，它不采用 MIT 许可证，而是采用 CC BY-SA 4.0 许可证（[`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)），用本仓库构建出的文件中也不包含它。

## 试用

哈希值计算器在[hobbyworker.me](https://hobbyworker.me/zh-hans/services/hash-generator/)上运行，
22种语言均可使用。

## 运行要求

- 较新的浏览器：Chrome或Edge 111及以上版本、Safari 16.4及以上版本、Firefox 114及以上版本。
- 不与任何外部通信：除了加载自身的文件，工具不发出任何请求。
  Content Security Policy需要允许这些文件和WebAssembly（`script-src 'self' 'wasm-unsafe-eval'`）、
  Worker（`worker-src 'self'`；未设置`worker-src`时为`script-src`），
  以及元素放进自身影子根（shadow root）的样式（`style-src 'unsafe-inline'`）。

## 构建

```sh
npm install
npm run dev     # 演示页面，端口5186，可切换语言、主题和宽度
npm test        # 单元测试（Vitest）
npm run build   # dist/hash-generator.js、它的分块（chunk）和THIRD_PARTY_LICENSES.txt
```

构建和测试已在Node.js 24上验证。

`dist/hash-generator.js`是一个包含Svelte的ES模块，加载时会注册`<hash-generator>`。
与它放在一起的是按需加载的分块：计算哈希值的Worker（内含hash-wasm的`hash-generator-worker-….js`）、
英语以外各语言的界面文字（`hash-generator-ko-….js`），
以及各语言的算法说明（`hash-generator-explain-ko-….js`）。请把它们放在同一个文件夹中，
并随附`THIRD_PARTY_LICENSES.txt`一起发布。

## 使用方法

1. 输入或粘贴文本，值会随着输入即时显示。也可以把文件拖放到文本框上、粘贴文件，或点击“**选择文件**”：
   文本框会变成该文件的卡片，点击“**移除文件**”则恢复为文本框。文件较大时会显示计算进度，并提供“**取消**”。
   超过5万个字符的文本太长，不会显示：文本框会变成标明其大小的卡片，值仍按整段文本计算，
   点击“**清除文本**”则恢复为空的文本框。
2. “**选择算法**”打开全部40种算法的列表，按上面的三个类别排列；每种算法都有一个按钮，
   用来打开它在算法说明中的页面。值列表的最后一行“**开启其他算法**”打开的也是这个列表。
   已开启的算法会保存在设备上。
3. 每个值都有复制按钮，“**全部复制**”会复制显示的所有值，每行一个（`SHA-256: …`）。
   “**大写**”和“**Base64**”用来改变值的表示形式。
4. 文本原样按UTF-8计算，首尾的空格和末尾的空行也包括在内。换行符按LF计算；
   开启“**Windows换行符（CRLF）**”后按CR LF计算，用于与在Windows上由文本文件算出的值对照。
5. “**HMAC密钥**”展开后是密钥输入框。其中有密钥时，各个值都是HMAC值；没有HMAC的算法会显示“**无HMAC**”。
   密钥是文本，使用的是它的UTF-8字节。
6. “**要比对的值**”中可以粘贴上述任意一种形式的值。
   结果是“**一致**”并附上算法名称（值列表中对应的那一行也会被标出），或者是“**不一致**”。
   如果这个值看起来属于某个未开启的算法，工具会指出是哪一个，并给出开启它的按钮。
7. MD2、MD4、MD5和SHA-1标有“**易受碰撞攻击**”：它们仍可用来检查文件是否损坏，但无法判断是否有人故意篡改。
8. 第二个标签页“**算法说明**”列出各种算法，并讲解从列表中所选的算法。在第一个标签页中点击某个值的算法名称，
   就会打开该算法的页面。

## 在页面中使用

```html
<script type="module" src="hash-generator.js"></script>
<hash-generator></hash-generator>
```

该元素没有自己特有的属性。

- 语言取自元素的`lang`，没有时取最近的祖先元素的`lang`（通常是`<html lang>`），并随之变化。
  只有在没有任何元素声明语言时，才使用浏览器的语言。支持的语言有`en` `ko` `ja` `zh-hans` `zh-hant` `id`
  `es`（西班牙）`es-419`（拉丁美洲）`fr` `pt`（葡萄牙）`pt-br`（巴西）`vi` `de` `it` `pl` `ru` `th` `ar` `nl`
  `sv` `tr` `hi`；`zh-TW`、`pt-BR`这样的标签会映射到对应的语言。
- 浅色还是深色由CSS的`color-scheme`决定，默认跟随设备的设置。要跟随页面的深色模式，
  请为元素指定`color-scheme`：`hash-generator { color-scheme: inherit; }`会沿用页面的值，
  也可以在页面处于深色时使用`hash-generator { color-scheme: dark; }`。
  不支持`light-dark()`的浏览器（123之前的Chrome和Edge、120之前的Firefox、17.5之前的Safari）显示浅色配色。
- 元素会占满容器给它的宽度，宽度较窄时会重新排列。
- `localStorage`中只保存一项，即`hash-generator:preferences`：已开启的算法、大写、Base64和换行符。
  文本、文件名、哈希值和密钥都不会保存。
- 页面地址表明打开的是哪个标签页：`?tab=algorithms`表示算法说明，`&algorithm=sha256`表示某一种算法的页面，
  因此可以链接到算法说明中的某一页。元素用`history.replaceState`写入这两个参数，其他参数保持原样。
- 用户的操作会作为一个冒泡且composed的`hash-generator`事件发出。它的`detail`中只有类型和数字，
  不会有文本、文件名、哈希值或密钥：

  | `detail.type` | 发送时机                                                                        | 其他字段                                                                                                                                              |
  | ------------- | ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `hash`        | 显示出值时：文本在保持1.5秒不变后发送，文件则立即发送；同一输入不会连续发送两次 | `method`（`text` `file`）、`count`（显示的值的数量）、`hmac`（`true` `false`），文件还有`size`（`under_1mb` `under_100mb` `under_1gb` `1gb_or_more`） |
  | `copy`        | 复制值时                                                                        | `algorithm`（`sha256`这样的id，或`all`）                                                                                                              |
  | `verify`      | 粘贴的值完成比对时                                                              | `result`（`match` `mismatch` `not_computed` `no_hmac` `unknown_length` `unreadable`），为`match`时还有`algorithm`                                     |
  | `algorithm`   | 开启或关闭算法时                                                                | `algorithm`、`action`（`on` `off`）、`count`（之后开启的算法数量）                                                                                    |
  | `option`      | 更改选项时                                                                      | `option`（`uppercase` `base64` `crlf`）、`checked`（`true` `false`）                                                                                  |
  | `cancel`      | 停止计算时                                                                      | `method`（`text` `file`）                                                                                                                             |
  | `tab`         | 选择标签页时                                                                    | `tab`（`hash` `algorithms`）                                                                                                                          |
  | `explain`     | 打开某种算法的页面时                                                            | `algorithm`、`placement`（`picker` `row` `list`）                                                                                                     |

  `EVENT`和`HashEvent`类型均已导出。

自行构建时，可以给工具加上两个部分。`buttonRowItem()`返回一个Svelte组件，绘制在文本框下方那一行的末尾；
`footer()`返回的组件绘制在最底部。两者都会收到当前显示的语言（`{ language }`），并位于工具的影子根之内，
使用工具的配色：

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

`src/app/index.ts`不注册任何元素，因此子类可以使用`hash-generator`这个名称。
源码使用了`vite.config.ts`中设置的路径别名（`$domain`、`$data`、`$presentation`、`$ui`）；
编译这些源码的构建也需要同样的别名。

## 结构

```
src/
├── domain/         算法及其基本信息、文本如何转换为字节、值如何表示、粘贴的值的识别（无输入输出）
├── data/           哈希计算（hash-wasm和在这里编写的算法）、Web Worker、localStorage、剪贴板、页面的地址和语言
├── presentation/   界面要绘制的内容：值及其状态、标签页、事件、语言
├── ui/             界面（Svelte）、22种语言的界面文字（words/）、22种语言的算法说明（explain/）、结构图
└── app/            <hash-generator>元素：index.ts是公开API，不注册任何元素；main.ts是打包入口
tests/              Vitest：每种算法的测试向量、分段给出的输入、文本与表示形式、粘贴的值、界面文字和算法说明
scripts/            检查所有import都指向内层：ui → presentation → domain ← data
licenses/           hash-wasm所含算法的许可声明，以及顶部图标的许可证（CC BY-SA 4.0）
docs/               这些README
index.html          演示页面
```

只有`data`导入hash-wasm，只有`ui`和`app`导入Svelte；`npm run check`负责检查这一点。
每种语言的界面文字和算法说明都与英语有相同的键和占位符；这一点由类型检查和测试来保证。

## 限制

- 这里没有密码哈希（bcrypt、scrypt、Argon2、PBKDF2）。它们需要盐和成本参数，属于另一种工具。
- 一次只能处理一个文件。不读取文件夹。
- 文本始终按UTF-8计算，换行符全部写成同一种形式。要计算其他字节（UTF-16、混用的换行符），请把它们保存为文件，
  再计算该文件。
- HMAC密钥是文本。无法输入以十六进制字节给出的密钥。
- SHAKE128和SHAKE256分别输出256位和512位；BLAKE2b、BLAKE2s和BLAKE3分别输出512位、256位和256位。
  不提供其他输出长度，也不提供BLAKE2和BLAKE3的带密钥模式。
- CRC-16和CRC-64有许多变体；这里只有上面的四种CRC-16和CRC-64/XZ。
- 开启的算法越多，大文件耗时越长：文件的每一段都要依次经过每一种算法。

## 许可证

MIT，详见[LICENSE](../LICENSE)。
hash-wasm、其中包含的算法以及Svelte的许可证都在构建时生成的`THIRD_PARTY_LICENSES.txt`中；
这些算法的许可声明也收录在[`licenses/hash-wasm-algorithms.txt`](../licenses/hash-wasm-algorithms.txt)中。
顶部的图标采用 CC BY-SA 4.0 — 参见 [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt)。
