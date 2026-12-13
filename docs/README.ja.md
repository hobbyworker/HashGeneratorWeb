<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="アプリアイコン"></p>

<h1 align="center">Web向けハッシュ値計算ツール</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <img alt="WebAssembly" src="https://img.shields.io/badge/WebAssembly-hash--wasm-654FF0?logo=webassembly&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/ja/services/hash-generator/">Webサイト</a> · <a href="https://hobbyworker.me/ja/projects/hash-generator/">ブログ</a> · <a href="mailto:support@hobbyworker.me">お問い合わせ</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <b>日本語</b> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

テキストやファイルのハッシュ値を複数のアルゴリズムで一度に計算し、
ダウンロードページから貼り付けた値と比較するWebコンポーネントです。最初はMD5、SHA-1、SHA-256、SHA-512を計算し、
オンにすれば全40個のどれでも計算できます。ファイルはWeb Workerの中で少しずつ、1回だけ読み込むので、
数GBのファイルでも計算でき、その間もページは応答し続けます。すべての処理はブラウザー内で行われ、テキスト、
ファイル、ハッシュ値、キーがどこかへ送信されることはありません。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="「The quick brown fox jumps over the lazy dog」と入力したハッシュ値計算ツール。MD5、SHA-1、SHA-256、SHA-512の値にそれぞれコピーボタンが付き、貼り付けた値がSHA-256と一致したことが示されている">
  </picture>
</p>

| グループ                                     | アルゴリズム                                                                                                                                                                                                                                                                                                    |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 暗号学的ハッシュ                             | MD2 · MD4 · MD5 · SHA-1 · SHA-224 · SHA-256 · SHA-384 · SHA-512 · SHA-512/224 · SHA-512/256 · SHA3-224 · SHA3-256 · SHA3-384 · SHA3-512 · SHAKE128 · SHAKE256 · Keccak-224 · Keccak-256 · Keccak-384 · Keccak-512 · BLAKE2b-512 · BLAKE2s-256 · BLAKE3 · RIPEMD-160 · RIPEMD-256 · RIPEMD-320 · Whirlpool · SM3 |
| チェックサム                                 | CRC-16/ARC · CRC-16/CCITT-FALSE · CRC-16/MODBUS · CRC-16/XMODEM · CRC-32 · CRC-32C · CRC-64/XZ · Adler-32                                                                                                                                                                                                       |
| 高速ハッシュ（セキュリティ用ではありません） | xxHash32 · xxHash64 · XXH3-64 · XXH3-128                                                                                                                                                                                                                                                                        |

- **比較**：ダウンロードページに記載された値を貼り付けると、
  どのアルゴリズムの値と一致するか、あるいはどれとも一致しないかを示します。
  値だけのもの（大文字・小文字どちらでも可）、ラベル付きの値（`sha256:…`、`SHA256 (file.iso) = …`）、
  `sha256sum`や`md5sum`の出力行、Subresource Integrityの値（`sha384-…`）、Base64、
  そしてWindowsの`certutil`と`Get-FileHash`の出力を読み取れます。
- **HMAC**：キーを入力すると、暗号学的ハッシュは代わりにHMAC値を出します。チェックサム、高速ハッシュ、
  SHAKEにはHMACがありません。キーは保存されません。
- **表記**：16進数の小文字か大文字、またはBase64。
- **アルゴリズム解説**：2つ目のタブで、すべてのアルゴリズムを解説します。内容は、基本情報、構造の図、
  ステップごとの計算のしくみ、安全性、主な用途、同じファミリーのアルゴリズムです。

<p align="center"><img src="../.github/guide.png" width="720" alt="SHA-256を開いたアルゴリズム解説タブ。左にアルゴリズムの一覧、右に基本情報の表（Merkle–Damgård構造、512ビットのブロック、64ラウンド）と、その下にブロックが圧縮関数を順に通っていく図がある"></p>

アルゴリズムの大部分は、WebAssemblyで動く[hash-wasm](https://github.com/Daninet/hash-wasm)のものです。
hash-wasmにないもの（MD2、SHA-512/224、SHA-512/256、SHAKE128、SHAKE256、RIPEMD-256、RIPEMD-320、
4種類のCRC-16）は、このリポジトリにTypeScriptで実装しています。すべてのアルゴリズムを、
公開されているテストベクターでテストしています。

このツールは22言語に対応しています。英語、韓国語、日本語、中国語（簡体字・繁体字）、ドイツ語、
スペイン語（スペイン・ラテンアメリカ）、フランス語、イタリア語、ポルトガル語（ポルトガル・ブラジル）、
オランダ語、スウェーデン語、ポーランド語、ロシア語、トルコ語、アラビア語、ヒンディー語、タイ語、インドネシア語、
ベトナム語です。表示言語は、置かれたページの言語に従います。それ以外の言語では英語で表示されます。
配色はデバイスのライト／ダーク設定に従い、ページが自身の設定を渡した場合はページの設定に従います。

このリポジトリのソースはMITライセンスです。冒頭のアイコンは紹介のために置いた画像で、MITライセンスではなくCC BY-SA 4.0です（[`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)）。このリポジトリからビルドしたものには含まれません。

## 試してみる

ハッシュ値計算ツールは[hobbyworker.me](https://hobbyworker.me/ja/services/hash-generator/)で公開しており、
22言語すべてで使えます。

## 動作要件

- 最新のブラウザー：ChromeまたはEdge 111以降、Safari 16.4以降、Firefox 114以降。
- 外部への通信はありません。ツールは、自身のファイルを読み込む以外のリクエストを送りません。
  Content Security Policyでは、これらのファイルとWebAssembly（`script-src 'self' 'wasm-unsafe-eval'`）、
  ワーカー（`worker-src 'self'`。`worker-src`を設定していない場合は`script-src`）、
  要素が自身のシャドウルートに入れるスタイル（`style-src 'unsafe-inline'`）を許可する必要があります。

## ビルド

```sh
npm install
npm run dev     # デモページ（ポート5186）。言語、テーマ、幅を切り替えられる
npm test        # 単体テスト（Vitest）
npm run build   # dist/hash-generator.js、そのチャンク、THIRD_PARTY_LICENSES.txt
```

ビルドとテストはNode.js 24で確認しています。

`dist/hash-generator.js`はSvelteを含むESモジュールで、読み込まれると`<hash-generator>`を登録します。
その隣に、必要になったときに読み込まれるチャンクがあります。
ハッシュ値を計算するワーカー（hash-wasmを含む`hash-generator-worker-….js`）、
英語以外の各言語の文言（`hash-generator-ko-….js`）、
各言語のアルゴリズム解説（`hash-generator-explain-ko-….js`）です。これらを1つのフォルダーにまとめて置き、
`THIRD_PARTY_LICENSES.txt`も一緒に配布してください。

## 使い方

1. テキストを入力するか貼り付けると、入力に合わせて値が表示されます。
   ファイルを使う場合は、テキスト欄にドロップするか、貼り付けるか、「**ファイルを選択**」を押します。
   テキスト欄がそのファイルのカードに変わり、「**ファイルを外す**」を押すとテキスト欄に戻ります。
   大きなファイルでは、計算の進み具合と「**キャンセル**」が表示されます。
   5万文字を超えるテキストは長すぎるため表示しません。テキスト欄はその大きさを示すカードに変わり、
   値はテキスト全体から計算されます。「**テキストを消去**」を押すと空のテキスト欄に戻ります。
2. 「**アルゴリズムを選択**」は、全40個の一覧を上記の3つのグループに分けて開きます。
   それぞれのアルゴリズムに、解説の該当ページを開くボタンがあります。
   値の一覧の最後の行「**ほかのアルゴリズムをオンにする**」も同じ一覧を開きます。
   オンにしたアルゴリズムはデバイスに記憶されます。
3. 値ごとにコピーボタンがあり、「**全コピー**」は表示中の値をすべて、1行に1つずつ（`SHA-256: …`）コピーします。
   「**大文字**」と「**Base64**」は値の表記を切り替えます。
4. テキストは、書かれたとおりにUTF-8として計算します。前後の空白も、末尾の空行もそのまま含めます。
   改行はLFとして計算し、「**Windowsの改行（CRLF）**」をオンにするとCR LFとして計算します。
   Windowsのテキストファイルから作られた値と照合するときに使います。
5. 「**HMACキー**」を開くと、キーの入力欄が現れます。キーが入っている間、値はHMAC値になり、
   HMACのないアルゴリズムには「**HMACなし**」と表示されます。キーはテキストで、UTF-8のバイト列として使います。
6. 「**比較する値**」には、上に挙げたどの形式の値でも貼り付けられます。結果は、
   アルゴリズム名の付いた「**一致しました**」（値の一覧のその行にも印が付きます）か、「**一致しません**」です。
   値がオフになっているアルゴリズムのものと思われる場合は、どのアルゴリズムかを示し、
   それをオンにするボタンを表示します。
7. MD2、MD4、MD5、SHA-1には「**衝突攻撃に弱い**」と表示されます。
   ファイルが壊れていないかの確認には今でも使えますが、誰かが意図的に書き換えたかどうかはわかりません。
8. 2つ目のタブ「**アルゴリズム解説**」は、アルゴリズムの一覧と、そこで選択したアルゴリズムの解説を表示します。
   1つ目のタブで値のアルゴリズム名を押すと、そのアルゴリズムのページが開きます。

## ページに組み込む

```html
<script type="module" src="hash-generator.js"></script>
<hash-generator></hash-generator>
```

この要素に独自の属性はありません。

- 言語は、要素の`lang`、なければ最も近い祖先の`lang`（通常は`<html lang>`）で決まり、
  その値が変われば切り替わります。どの要素にも指定がない場合に限り、ブラウザーの言語を使います。
  対応する言語は`en` `ko` `ja` `zh-hans` `zh-hant` `id` `es`（スペイン）`es-419`（ラテンアメリカ）`fr`
  `pt`（ポルトガル）`pt-br`（ブラジル）`vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`で、
  `zh-TW`や`pt-BR`のようなタグは対応する言語に読み替えます。
- ライトかダークかはCSSの`color-scheme`で決まり、既定ではデバイスの設定に従います。
  ページのダークモードに合わせるには、要素に`color-scheme`を指定します。
  `hash-generator { color-scheme: inherit; }`ならページの値を引き継ぎます。
  ページがダークの間だけ`hash-generator { color-scheme: dark; }`を指定する方法もあります。
  `light-dark()`に対応していないブラウザー（123より前のChromeとEdge、120より前のFirefox、
  17.5より前のSafari）では、ライトの配色で表示されます。
- 要素はコンテナーから与えられた幅いっぱいに広がり、幅が狭いときは配置を変えます。
- `localStorage`に保存する項目は`hash-generator:preferences`の1つだけです。中身は、オンにしたアルゴリズム、
  大文字、Base64、改行の設定です。テキスト、ファイル名、ハッシュ値、キーは保存しません。
- どのタブを開いているかは、ページのURLに表れます。`?tab=algorithms`は解説タブ、
  `&algorithm=sha256`は1つのアルゴリズムのページを指すので、解説の特定のページにリンクできます。
  要素はこの2つのパラメーターを`history.replaceState`で書き込み、ほかのパラメーターはそのままにします。
- 利用者が行った操作は、バブリングするcomposedな`hash-generator`イベントとして通知されます。
  `detail`に入るのは種別と数値だけで、テキスト、ファイル名、ハッシュ値、キーが入ることはありません。

  | `detail.type` | 送信されるタイミング                                                                                     | そのほかのフィールド                                                                                                                                            |
  | ------------- | -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `hash`        | 値が表示されたとき。テキストは1.5秒間変更がなければ、ファイルはすぐに送信。同じ入力を続けて2回は送らない | `method`（`text` `file`）、`count`（表示された値の数）、`hmac`（`true` `false`）、ファイルの場合は`size`（`under_1mb` `under_100mb` `under_1gb` `1gb_or_more`） |
  | `copy`        | 値をコピーしたとき                                                                                       | `algorithm`（`sha256`のようなID、または`all`）                                                                                                                  |
  | `verify`      | 貼り付けた値を比較したとき                                                                               | `result`（`match` `mismatch` `not_computed` `no_hmac` `unknown_length` `unreadable`）、`match`の場合は`algorithm`                                               |
  | `algorithm`   | アルゴリズムをオンまたはオフにしたとき                                                                   | `algorithm`、`action`（`on` `off`）、`count`（その後オンになっているアルゴリズムの数）                                                                          |
  | `option`      | オプションを変更したとき                                                                                 | `option`（`uppercase` `base64` `crlf`）、`checked`（`true` `false`）                                                                                            |
  | `cancel`      | 計算を中止したとき                                                                                       | `method`（`text` `file`）                                                                                                                                       |
  | `tab`         | タブを選択したとき                                                                                       | `tab`（`hash` `algorithms`）                                                                                                                                    |
  | `explain`     | アルゴリズムのページを開いたとき                                                                         | `algorithm`、`placement`（`picker` `row` `list`）                                                                                                               |

  `EVENT`と`HashEvent`型をエクスポートしています。

独自のビルドを作れば、ツールに2つの部品を追加できます。
`buttonRowItem()`はテキスト欄の下にある行の末尾に、`footer()`は最下部に描画するSvelteコンポーネントを返します。
どちらのコンポーネントも表示中の言語（`{ language }`）を受け取り、ツールのシャドウルートの中に、
ツールの配色で描画されます。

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

`src/app/index.ts`は何も登録しないので、サブクラスが`hash-generator`という名前を使えます。
ソースは`vite.config.ts`で設定したパスエイリアス（`$domain`、`$data`、`$presentation`、
`$ui`）を使って書かれているため、これをコンパイルするビルドにも同じエイリアスが必要です。

## 構成

```
src/
├── domain/         アルゴリズムとその基本情報、テキストをバイト列に変換する規則、値の表記、貼り付けた値の読み取り（入出力なし）
├── data/           ハッシュ計算（hash-wasmとここで実装したアルゴリズム）、Web Worker、localStorage、クリップボード、ページのURLと言語
├── presentation/   UIが描画する内容：値とその状態、タブ、イベント、言語
├── ui/             UI（Svelte）、22言語の文言（words/）、22言語のアルゴリズム解説（explain/）、構造の図
└── app/            <hash-generator>要素。index.tsは公開APIで何も登録しない。main.tsはバンドルのエントリーポイント
tests/              Vitest：全アルゴリズムのテストベクター、分割して渡した入力、テキストと表記、貼り付けた値、文言と解説
scripts/            すべてのimportが内側を向いていることの検査：ui → presentation → domain ← data
licenses/           hash-wasmに含まれるアルゴリズムのライセンス表示と、冒頭のアイコンのライセンス（CC BY-SA 4.0）
docs/               これらのREADME
index.html          デモページ
```

hash-wasmをimportするのは`data`だけ、Svelteをimportするのは`ui`と`app`だけで、
`npm run check`がこれを検査します。各言語の文言と解説は、英語と同じキーとプレースホルダーを持ちます。
こちらは型チェックとテストが検査します。

## 制限事項

- パスワードハッシュ（bcrypt、scrypt、Argon2、PBKDF2）はありません。これらはソルトとコストを受け取るもので、
  別のツールの役割です。
- ファイルは一度に1つです。フォルダーは読み込みません。
- テキストは常にUTF-8として計算し、改行はすべて1つの形式に揃えます。それ以外のバイト列（UTF-16、
  混在した改行）を計算するには、ファイルとして保存し、そのファイルを計算してください。
- HMACキーはテキストです。16進数のバイト列で表したキーは入力できません。
- SHAKE128とSHAKE256はそれぞれ256ビットと512ビット、BLAKE2b、BLAKE2s、BLAKE3はそれぞれ512、256、
  256ビットを出力します。ほかの出力長と、BLAKE2およびBLAKE3のキー付きモードには対応していません。
- CRC-16とCRC-64には多くの種類があります。ここにあるのは、上記の4種類のCRC-16とCRC-64/XZだけです。
- オンにしたアルゴリズムが多いほど、大きなファイルの計算に時間がかかります。ファイルの各部分を、
  オンにしたアルゴリズムのすべてに順に通すためです。

## ライセンス

MITライセンスです。[LICENSE](../LICENSE)を参照してください。hash-wasm、それに含まれるアルゴリズム、
Svelteのライセンスは、ビルド時に生成される`THIRD_PARTY_LICENSES.txt`にあります。アルゴリズムのライセンス表示は、
[`licenses/hash-wasm-algorithms.txt`](../licenses/hash-wasm-algorithms.txt)にもあります。
冒頭のアイコンはCC BY-SA 4.0 — [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt)を参照してください。
