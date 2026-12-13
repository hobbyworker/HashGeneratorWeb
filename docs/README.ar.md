<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="أيقونة التطبيق"></p>

<h1 align="center">مولّد الهاش للويب</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <img alt="WebAssembly" src="https://img.shields.io/badge/WebAssembly-hash--wasm-654FF0?logo=webassembly&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/ar/services/hash-generator/">الموقع</a> · <a href="https://hobbyworker.me/ar/projects/hash-generator/">المدونة</a> · <a href="mailto:support@hobbyworker.me">تواصل معنا</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <b>العربية</b> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

مكوّن ويب يحسب قيم التجزئة لنص أو ملف بخوارزميات عديدة في آن واحد — MD5 وSHA-1 وSHA-256 وSHA-512 في البداية، وأي خوارزمية من 40 بعد تفعيلها — ويقارنها بقيمة ملصقة من صفحة تنزيل. يُقرأ الملف مرة واحدة، قطعةً قطعة، داخل Web Worker، ولذلك يمكن حساب ملف حجمه عدة غيغابايتات مع بقاء الصفحة مستجيبة. كل شيء يجري داخل المتصفح: لا يُرسل النص ولا الملف ولا القيم ولا المفتاح إلى أي مكان.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="مولّد الهاش وقد كُتبت فيه عبارة «The quick brown fox jumps over the lazy dog»: قيم MD5 وSHA-1 وSHA-256 وSHA-512، ولكل منها زر نسخ، وقيمة ملصقة تبيّن أنها تطابق SHA-256">
  </picture>
</p>

| المجموعة                          | الخوارزميات                                                                                                                                                                                                                                                                                                     |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| دوال التجزئة التشفيرية            | MD2 · MD4 · MD5 · SHA-1 · SHA-224 · SHA-256 · SHA-384 · SHA-512 · SHA-512/224 · SHA-512/256 · SHA3-224 · SHA3-256 · SHA3-384 · SHA3-512 · SHAKE128 · SHAKE256 · Keccak-224 · Keccak-256 · Keccak-384 · Keccak-512 · BLAKE2b-512 · BLAKE2s-256 · BLAKE3 · RIPEMD-160 · RIPEMD-256 · RIPEMD-320 · Whirlpool · SM3 |
| المجاميع الاختبارية               | CRC-16/ARC · CRC-16/CCITT-FALSE · CRC-16/MODBUS · CRC-16/XMODEM · CRC-32 · CRC-32C · CRC-64/XZ · Adler-32                                                                                                                                                                                                       |
| دوال تجزئة سريعة (لا تصلح للأمان) | xxHash32 · xxHash64 · XXH3-64 · XXH3-128                                                                                                                                                                                                                                                                        |

- **المقارنة** — الصق القيمة التي تعرضها صفحة التنزيل، فتخبرك الأداة بالخوارزمية التي تطابقها، أو بأنها لا تطابق أي خوارزمية. تقرأ الأداة القيمة المجرّدة بأحرف كبيرة أو صغيرة، والقيمة المصحوبة بتسمية (`sha256:…`، `SHA256 (file.iso) = …`)، وسطرًا من ناتج `sha256sum` أو `md5sum`، وقيمة Subresource Integrity (`sha384-…`)، وBase64، وناتج `certutil` و`Get-FileHash` في Windows.
- **حساب HMAC** — عند إدخال مفتاح، تعطي دوال التجزئة التشفيرية قيم HMAC بدلًا من قيم التجزئة. لا يتوفر HMAC للمجاميع الاختبارية ولا لدوال التجزئة السريعة ولا لـ SHAKE. لا يُحفظ المفتاح أبدًا.
- **التمثيل** — ست عشري بأحرف صغيرة، أو بأحرف كبيرة، أو Base64.
- **دليل الخوارزميات** — تبويب ثانٍ يشرح كل خوارزمية: خصائصها، ومخطط بنيتها، وطريقة حسابها خطوة بخطوة، ومدى أمانها، ومجالات استخدامها، والخوارزميات القريبة منها.

<p align="center"><img src="../.github/guide.png" width="720" alt="تبويب دليل الخوارزميات مفتوحًا على SHA-256: قائمة الخوارزميات إلى اليسار، وإلى اليمين جدول خصائص — بنية Merkle–Damgård، وكتل من 512 بت، و64 جولة — فوق مخطط لكتل تمر عبر دالة الضغط"></p>

معظم الخوارزميات تأتي من [hash-wasm](https://github.com/Daninet/hash-wasm) بصيغة WebAssembly. أما التي لا توجد فيها — MD2 وSHA-512/224 وSHA-512/256 وSHAKE128 وSHAKE256 وRIPEMD-256 وRIPEMD-320 وأنواع CRC-16 الأربعة — فمكتوبة هنا بلغة TypeScript. تُختبر كل خوارزمية بقيم الاختبار المنشورة لها.

الأداة متاحة بـ 22 لغة — الإنجليزية والكورية واليابانية والصينية (المبسطة والتقليدية) والألمانية والإسبانية (إسبانيا وأمريكا اللاتينية) والفرنسية والإيطالية والبرتغالية (البرتغال والبرازيل) والهولندية والسويدية والبولندية والروسية والتركية والعربية والهندية والتايلاندية والإندونيسية والفيتنامية — وتتبع لغة الصفحة التي توضع فيها. تُعرض الإنجليزية لبقية اللغات. تتبع ألوانها إعداد الوضع الفاتح أو الداكن في الجهاز، أو إعداد الصفحة نفسها إذا مرّرته الصفحة إليها.

الشيفرة المصدرية في هذا المستودع مرخّصة بترخيص MIT. والأيقونة المعروضة في الأعلى للاطلاع: لا يشملها ترخيص MIT بل ترخيص
CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt))، ولا تتضمنها البنيات التي تُنشأ من هذا
المستودع.

## جرّب الأداة

يعمل مولّد الهاش على [hobbyworker.me](https://hobbyworker.me/ar/services/hash-generator/) باللغات الـ22 كلها.

## المتطلبات

- متصفح حديث: Chrome أو Edge بالإصدار 111 أو أحدث، وSafari بالإصدار 16.4 أو أحدث، وFirefox بالإصدار 114 أو أحدث.
- لا تتصل الأداة بأي جهة: فهي لا ترسل أي طلبات سوى تحميل ملفاتها. يجب أن تسمح سياسة Content Security Policy بتلك الملفات وبـ WebAssembly (`script-src 'self' 'wasm-unsafe-eval'`)، وبالعامل (`worker-src 'self'`، أو `script-src` إذا لم تُحدَّد `worker-src`)، وبالأنماط التي يضعها العنصر في جذر الظل (shadow root) الخاص به (`style-src 'unsafe-inline'`).

## البناء

```sh
npm install
npm run dev     # الصفحة التجريبية على المنفذ 5186، مع مفاتيح لتبديل اللغة والمظهر والعرض
npm test        # اختبارات الوحدة (Vitest)
npm run build   # dist/hash-generator.js وأجزاؤه وTHIRD_PARTY_LICENSES.txt
```

جرى التحقق من البناء والاختبار على Node.js 24.

الملف `dist/hash-generator.js` وحدة ES تتضمن Svelte وتسجّل `<hash-generator>` عند تحميلها. وبجانبه أجزاؤه التي تُحمَّل عند الحاجة: العامل الذي يحسب قيم التجزئة (`hash-generator-worker-….js`، وبداخله hash-wasm)، وعبارات كل لغة عدا الإنجليزية (`hash-generator-ko-….js`)، ودليل الخوارزميات بكل لغة (`hash-generator-explain-ko-….js`). أبقِها في مجلد واحد، وانشر معها `THIRD_PARTY_LICENSES.txt`.

## الاستخدام

1. اكتب نصًا أو الصقه، فتظهر القيم أثناء الكتابة. أو أفلت ملفًا على مربع النص، أو الصق ملفًا، أو اضغط **اختر ملفًا**: يتحول مربع النص إلى بطاقة الملف، ويعيده **إزالة الملف** كما كان. مع الملف الكبير يظهر مقدار ما أُنجز من الحساب، ومعه **إلغاء**.
   النص الذي يزيد على 50,000 حرف أطول من أن يُعرض: يتحول مربع النص إلى بطاقة تبيّن حجمه، وتُحسب القيم من النص كله، ويعيد
   **مسح النص** مربع النص فارغًا.
2. **اختر الخوارزميات** يفتح قائمة الخوارزميات الـ40 كلها، في المجموعات الثلاث المذكورة أعلاه؛ ولكل خوارزمية زر يفتح صفحتها في الدليل. السطر الأخير من القيم، **تفعيل خوارزميات أخرى**، يفتح القائمة نفسها. تُحفظ الخوارزميات المفعّلة على الجهاز.
3. لكل قيمة زر نسخ، و**نسخ الكل** ينسخ كل القيم المعروضة، قيمة في كل سطر (`SHA-256: …`). **أحرف كبيرة** و**Base64** يغيّران طريقة كتابة القيم.
4. تُحسب قيمة التجزئة للنص بترميز UTF-8 كما كُتب تمامًا — بما في ذلك المسافات في أوله وآخره والسطر الأخير الفارغ. تُحسب فواصل أسطره بصيغة LF؛ أما **نهايات أسطر Windows (CRLF)** فيحسبها بصيغة CR LF، لمطابقة قيمة ناتجة عن ملف نصي على Windows.
5. **مفتاح HMAC** يفتح حقلًا لإدخال مفتاح. ما دام فيه مفتاح، تكون القيم قيم HMAC؛ والخوارزمية التي ليس لها HMAC تعرض **بدون HMAC**. المفتاح نص، وتُستخدم بايتاته بترميز UTF-8.
6. **القيمة المراد مقارنتها** حقل يقبل قيمة ملصقة بأي شكل من الأشكال المذكورة أعلاه. الجواب هو **متطابقة** مع اسم الخوارزمية — ويُعلَّم سطرها بين القيم أيضًا — أو **غير متطابقة**. إذا بدت القيمة كقيمة خوارزمية غير مفعّلة، تذكر الأداة اسمها، مع زر لتفعيلها.
7. تحمل MD2 وMD4 وMD5 وSHA-1 العلامة **عرضة للتصادم**: فهي لا تزال تكشف ما إذا كان الملف تالفًا، لكنها لا تكشف ما إذا كان أحد قد غيّره عمدًا.
8. **دليل الخوارزميات**، وهو التبويب الثاني، يعرض قائمة الخوارزميات ويشرح الخوارزمية المختارة منها. في التبويب الأول، يفتح اسم الخوارزمية المكتوب مع كل قيمة صفحتها.

## الاستخدام داخل صفحة

```html
<script type="module" src="hash-generator.js"></script>
<hash-generator></hash-generator>
```

ليس للعنصر سمات خاصة به.

- اللغة هي قيمة `lang` للعنصر نفسه أو لأقرب أسلافه — وهو في العادة `<html lang>` — وتتغير بتغيّرها. لا تُستخدم لغة المتصفح إلا إذا لم يحدد أي عنصر لغةً. اللغات هي `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (إسبانيا) `es-419` (أمريكا اللاتينية) `fr` `pt` (البرتغال) `pt-br` (البرازيل) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`؛ وتُحوَّل وسوم مثل `zh-TW` أو `pt-BR` إلى ما يقابلها.
- الوضع الفاتح أو الداكن يأتي من خاصية `color-scheme` في CSS، وقيمتها الافتراضية إعداد الجهاز. لجعل العنصر يتبع الوضع الداكن للصفحة، أعطِه قيمة لها: `hash-generator { color-scheme: inherit; }` تأخذ قيمة الصفحة، أو `hash-generator { color-scheme: dark; }` ما دامت الصفحة داكنة. المتصفحات التي لا تدعم `light-dark()` (Chrome وEdge قبل الإصدار 123، وFirefox قبل الإصدار 120، وSafari قبل الإصدار 17.5) تعرض الألوان الفاتحة.
- يملأ العنصر العرض الذي تتيحه له حاويته، ويعيد ترتيب نفسه إذا كان العرض ضيقًا.
- يحتفظ `localStorage` بعنصر واحد، هو `hash-generator:preferences`: الخوارزميات المفعّلة، والأحرف الكبيرة، وBase64، ونهاية السطر. لا يُحتفظ أبدًا بالنص ولا باسم الملف ولا بالقيم ولا بالمفتاح.
- عنوان URL للصفحة يبيّن أي تبويب مفتوح: `?tab=algorithms` هو الدليل، و`&algorithm=sha256` صفحة خوارزمية بعينها، وبذلك يمكن وضع رابط إلى صفحة من الدليل. يكتب العنصر هذين البارامترين بواسطة `history.replaceState` ويترك كل بارامتر آخر كما هو.
- ما يفعله المستخدم يخرج في صورة حدث `hash-generator` صاعد (bubbling) ومركَّب (composed). يحمل الحقل `detail` فيه أنواعًا وأعدادًا، ولا يحمل أبدًا النص ولا اسم ملف ولا قيمة ولا المفتاح:

  | `detail.type` | وقت الإرسال                                                                                             | الحقول الأخرى                                                                                                                                        |
  | ------------- | ------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `hash`        | عند عرض القيم — للنص بعد أن يبقى دون تغيير 1.5 ثانية، وللملف فورًا؛ ولا يُرسل مرتين متتاليتين للمدخل نفسه | `method` (`text` `file`)، `count` — عدد القيم المعروضة، `hmac` (`true` `false`)، وللملف `size` (`under_1mb` `under_100mb` `under_1gb` `1gb_or_more`) |
  | `copy`        | عند نسخ قيمة                                                                                            | `algorithm` (معرّف مثل `sha256`، أو `all`)                                                                                                            |
  | `verify`      | عند مقارنة قيمة ملصقة                                                                                   | `result` (`match` `mismatch` `not_computed` `no_hmac` `unknown_length` `unreadable`)، ومع `match` الحقل `algorithm`                                  |
  | `algorithm`   | عند تفعيل خوارزمية أو تعطيلها                                                                           | `algorithm`، `action` (`on` `off`)، `count` — عدد الخوارزميات المفعّلة بعد ذلك                                                                        |
  | `option`      | عند تغيير خيار                                                                                          | `option` (`uppercase` `base64` `crlf`)، `checked` (`true` `false`)                                                                                   |
  | `cancel`      | عند إيقاف حساب                                                                                          | `method` (`text` `file`)                                                                                                                             |
  | `tab`         | عند اختيار تبويب                                                                                        | `tab` (`hash` `algorithms`)                                                                                                                          |
  | `explain`     | عند فتح صفحة خوارزمية                                                                                   | `algorithm`، `placement` (`picker` `row` `list`)                                                                                                     |

  يُصدَّر `EVENT` والنوع `HashEvent`.

يمكن لمن يُعدّ بناءً خاصًّا به أن يضيف جزأين إلى الأداة. تعطي `buttonRowItem()` مكوّن Svelte يُرسم في نهاية الصف الواقع تحت مربع النص، وتعطي `footer()` مكوّنًا يُرسم في الأسفل؛ تُمرَّر إلى كل منهما اللغة المعروضة (`{ language }`)، ويقع داخل جذر الظل الخاص بالأداة، بألوانها:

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

لا يسجّل `src/app/index.ts` شيئًا، ولذلك يستطيع الصنف الفرعي أن يأخذ الاسم `hash-generator`. الشيفرة المصدرية مكتوبة بالأسماء المستعارة للمسارات المحددة في `vite.config.ts` (`$domain`، `$data`، `$presentation`، `$ui`)؛ وأي بناء يصرّفها يحتاج إلى الأسماء نفسها.

## البنية

```
src/
├── domain/         الخوارزميات وخصائصها، وتحويل النص إلى بايتات، وطريقة كتابة القيمة، وقراءة القيمة الملصقة (بلا إدخال أو إخراج)
├── data/           حساب التجزئة — hash-wasm والخوارزميات المكتوبة هنا — وWeb Worker وlocalStorage والحافظة وعنوان URL للصفحة ولغتها
├── presentation/   ما ترسمه الواجهة: القيم وحالاتها، والتبويبات، والأحداث، واللغة
├── ui/             الواجهة (Svelte)، وعباراتها بـ 22 لغة (words/)، ودليل الخوارزميات بـ 22 لغة (explain/)، والمخططات
└── app/            العنصر <hash-generator> — index.ts هو واجهة API العامة ولا يسجّل شيئًا، وmain.ts هو نقطة دخول الحزمة
tests/              Vitest — قيم اختبار لكل خوارزمية، ومدخلات تُعطى على قطع، والنص والتمثيل، والقيم الملصقة، والعبارات والدليل
scripts/            التحقق من أن كل استيراد يتجه نحو الداخل: ui → presentation → domain ← data
licenses/           إشعارات الخوارزميات الموجودة داخل hash-wasm، وترخيص الأيقونة المعروضة في الأعلى (CC BY-SA 4.0)
docs/               ملفات README هذه
index.html          الصفحة التجريبية
```

لا يستورد hash-wasm إلا `data`، ولا يستورد Svelte إلا `ui` و`app`؛ ويتحقق `npm run check` من ذلك. لعبارات كل لغة ودليلها المفاتيح والعناصر النائبة نفسها الموجودة في الإنجليزية؛ ويتحقق مدقّق الأنواع والاختبارات من ذلك أيضًا.

## القيود

- دوال تجزئة كلمات المرور — bcrypt وscrypt وArgon2 وPBKDF2 — غير موجودة هنا. فهي تأخذ ملحًا ومعامل كلفة، وهي من شأن أداة أخرى.
- ملف واحد في كل مرة. لا تُقرأ المجلدات.
- تُحسب قيمة التجزئة للنص دائمًا بترميز UTF-8، وتُكتب فواصل أسطره كلها بطريقة واحدة. لحساب قيمة بايتات أخرى — UTF-16، أو نهايات أسطر مختلطة — احفظها في ملف واحسب قيمة الملف.
- مفتاح HMAC نص. لا يمكن إدخال مفتاح على شكل بايتات ست عشرية.
- تعطي SHAKE128 وSHAKE256 ناتجًا من 256 و512 بت؛ وتعطي BLAKE2b وBLAKE2s وBLAKE3 ناتجًا من 512 و256 و256 بت. أطوال الناتج الأخرى، وأوضاع المفتاح في BLAKE2 وBLAKE3، غير متاحة.
- لكل من CRC-16 وCRC-64 أنواع كثيرة؛ ولا يوجد هنا سوى أنواع CRC-16 الأربعة المذكورة أعلاه وCRC-64/XZ.
- كلما زاد عدد الخوارزميات المفعّلة، طال الوقت الذي يستغرقه الملف الكبير: فكل قطعة من الملف تمر على كل واحدة منها بالتتابع.

## الترخيص

رخصة MIT — راجع [LICENSE](../LICENSE). تراخيص hash-wasm والخوارزميات الموجودة داخلها وSvelte موجودة في `THIRD_PARTY_LICENSES.txt` الذي يكتبه البناء؛ وإشعارات الخوارزميات موجودة أيضًا في [`licenses/hash-wasm-algorithms.txt`](../licenses/hash-wasm-algorithms.txt).
الأيقونة المعروضة في الأعلى: CC BY-SA 4.0 — انظر [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
