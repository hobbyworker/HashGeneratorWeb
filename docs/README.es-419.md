<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ícono de la app"></p>

<h1 align="center">Generador de hash para la web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <img alt="WebAssembly" src="https://img.shields.io/badge/WebAssembly-hash--wasm-654FF0?logo=webassembly&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/es-419/services/hash-generator/">Sitio web</a> · <a href="https://hobbyworker.me/es-419/projects/hash-generator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contacto</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <b>Español (Latinoamérica)</b> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Un componente web que calcula los valores hash de un texto o de un archivo con muchos algoritmos al mismo tiempo
—MD5, SHA-1, SHA-256 y SHA-512 para empezar, y cualquiera de los 40 una vez activado— y los compara con un valor
pegado desde una página de descarga. El archivo se lee una sola vez, por partes, en un Web Worker, así que
funciona con archivos de varios gigabytes y la página sigue respondiendo. Todo ocurre en el navegador: el texto,
el archivo, los valores y la clave no se envían nunca a ningún lugar.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Generador de hash con “The quick brown fox jumps over the lazy dog” escrito: los valores MD5, SHA-1, SHA-256 y SHA-512, cada uno con un botón de copiar, y un valor pegado que coincide con SHA-256">
  </picture>
</p>

| Grupo                                    | Algoritmos                                                                                                                                                                                                                                                                                                      |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hashes criptográficos                    | MD2 · MD4 · MD5 · SHA-1 · SHA-224 · SHA-256 · SHA-384 · SHA-512 · SHA-512/224 · SHA-512/256 · SHA3-224 · SHA3-256 · SHA3-384 · SHA3-512 · SHAKE128 · SHAKE256 · Keccak-224 · Keccak-256 · Keccak-384 · Keccak-512 · BLAKE2b-512 · BLAKE2s-256 · BLAKE3 · RIPEMD-160 · RIPEMD-256 · RIPEMD-320 · Whirlpool · SM3 |
| Sumas de verificación                    | CRC-16/ARC · CRC-16/CCITT-FALSE · CRC-16/MODBUS · CRC-16/XMODEM · CRC-32 · CRC-32C · CRC-64/XZ · Adler-32                                                                                                                                                                                                       |
| Hashes rápidos (no aptos para seguridad) | xxHash32 · xxHash64 · XXH3-64 · XXH3-128                                                                                                                                                                                                                                                                        |

- **Comparar**: pega el valor que muestra una página de descarga y la herramienta indica con qué algoritmo
  coincide, o que no coincide con ninguno. Lee un valor suelto en mayúsculas o en minúsculas, uno con etiqueta
  (`sha256:…`, `SHA256 (file.iso) = …`), una línea de `sha256sum` o `md5sum`, un valor de Subresource Integrity
  (`sha384-…`), Base64 y la salida de `certutil` y `Get-FileHash` de Windows.
- **HMAC**: al ingresar una clave, los hashes criptográficos dan en su lugar valores HMAC. Las sumas de
  verificación, los hashes rápidos y SHAKE no tienen HMAC. La clave no se guarda nunca.
- **Notación**: hexadecimal en minúsculas, en mayúsculas o Base64.
- **Guía de algoritmos**: una segunda pestaña explica cada algoritmo, con sus datos, un diagrama de su
  estructura, cómo se calcula paso a paso, qué tan seguro es, dónde se usa y con cuáles está relacionado.

<p align="center"><img src="../.github/guide.png" width="720" alt="La pestaña Guía de algoritmos abierta en SHA-256: a la izquierda, la lista de algoritmos y, a la derecha, una tabla de datos (estructura Merkle–Damgård, bloques de 512 bits, 64 rondas) arriba de un diagrama de bloques que pasan por la función de compresión"></p>

La mayoría de los algoritmos provienen de [hash-wasm](https://github.com/Daninet/hash-wasm), en WebAssembly. Los
que no tiene —MD2, SHA-512/224, SHA-512/256, SHAKE128, SHAKE256, RIPEMD-256, RIPEMD-320 y los cuatro CRC-16—
están escritos aquí en TypeScript. Todos los algoritmos se verifican con valores de prueba publicados.

La herramienta está disponible en 22 idiomas —inglés, coreano, japonés, chino (simplificado y tradicional),
alemán, español (España y Latinoamérica), francés, italiano, portugués (Portugal y Brasil), neerlandés, sueco,
polaco, ruso, turco, árabe, hindi, tailandés, indonesio y vietnamita— y sigue el idioma de la página en la que
está. En los demás idiomas se muestra en inglés. Sus colores siguen la configuración de modo claro u oscuro del
dispositivo, o la de la propia página cuando esta se la pasa.

El código fuente de este repositorio tiene licencia MIT. El icono de arriba se muestra solo como referencia: no está
cubierto por la licencia MIT, sino por CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), y
las compilaciones de este repositorio no lo incluyen.

## Pruébalo

Generador de hash funciona en [hobbyworker.me](https://hobbyworker.me/es-419/services/hash-generator/), en los
22 idiomas.

## Requisitos

- Un navegador actual: Chrome o Edge 111 o posterior, Safari 16.4 o posterior, Firefox 114 o posterior.
- No se conecta a ningún lugar: la herramienta no hace ninguna solicitud aparte de cargar sus propios archivos.
  Una Content Security Policy tiene que permitir esos archivos y WebAssembly
  (`script-src 'self' 'wasm-unsafe-eval'`), el worker (`worker-src 'self'`, o `script-src` donde `worker-src` no
  esté definido) y los estilos que el elemento pone en su propio shadow root (`style-src 'unsafe-inline'`).

## Compilación

```sh
npm install
npm run dev     # la página de demostración en el puerto 5186, con selectores de idioma, tema y ancho
npm test        # pruebas unitarias (Vitest)
npm run build   # dist/hash-generator.js, sus fragmentos y THIRD_PARTY_LICENSES.txt
```

La compilación y las pruebas se verificaron con Node.js 24.

`dist/hash-generator.js` es un módulo ES que incluye Svelte y registra `<hash-generator>` al cargarse. Junto a
él están sus fragmentos (chunks), que se cargan cuando hacen falta: el worker que calcula los hashes
(`hash-generator-worker-….js`, con hash-wasm adentro), los textos de cada idioma excepto el inglés
(`hash-generator-ko-….js`) y la guía de algoritmos de cada idioma (`hash-generator-explain-ko-….js`). Mantenlos
en una misma carpeta y distribuye `THIRD_PARTY_LICENSES.txt` con ellos.

## Uso

1. Escribe o pega un texto y los valores aparecen a medida que escribes. O suelta un archivo sobre el cuadro de
   texto, pega uno o haz clic en **Seleccionar archivo**: el cuadro de texto se convierte en la tarjeta del
   archivo, y **Quitar el archivo** lo restaura. Con un archivo grande se muestra el avance del cálculo, junto
   con **Cancelar**.
   Un texto de más de 50,000 caracteres es demasiado largo para mostrarlo: el cuadro de texto se convierte en una
   tarjeta con su tamaño, los valores se calculan igualmente con todo el texto y **Borrar el texto** devuelve el
   cuadro vacío.
2. **Seleccionar algoritmos** abre la lista de los 40, en los tres grupos de arriba; cada algoritmo tiene un
   botón que abre su página en la guía. La última línea de los valores, **Activar otros algoritmos**, abre la
   misma lista. Los algoritmos activados se recuerdan en el dispositivo.
3. Cada valor tiene un botón de copiar, y **Copiar todo** copia todos los valores mostrados, uno por línea
   (`SHA-256: …`). **Mayúsculas** y **Base64** cambian la forma de escribir los valores.
4. El hash de un texto se calcula en UTF-8, exactamente como está escrito, incluidos los espacios del principio
   y del final y una última línea vacía. Sus saltos de línea se toman como LF;
   **Saltos de línea de Windows (CRLF)** los toma como CR LF, para que el resultado coincida con un valor
   obtenido de un archivo de texto en Windows.
5. **Clave HMAC** abre un campo para una clave. Mientras el campo contiene una, los valores son valores HMAC; un
   algoritmo que no tiene HMAC indica **Sin HMAC**. La clave es texto y se procesa como UTF-8.
6. **Valor para comparar** admite un valor pegado en cualquiera de las formas anteriores. La respuesta es
   **Coincide**, con el nombre del algoritmo —su línea entre los valores también queda marcada—, o
   **No coincide**. Cuando el valor parece el de un algoritmo desactivado, la herramienta indica cuál, con un
   botón que lo activa.
7. MD2, MD4, MD5 y SHA-1 llevan la marca **Vulnerable a colisiones**: siguen sirviendo para saber si un archivo
   está dañado, pero no si alguien lo modificó a propósito.
8. **Guía de algoritmos**, la segunda pestaña, muestra la lista de algoritmos y explica el seleccionado en ella.
   En la primera pestaña, el nombre del algoritmo de un valor abre su página.

## Uso en una página

```html
<script type="module" src="hash-generator.js"></script>
<hash-generator></hash-generator>
```

El elemento no tiene atributos propios.

- El idioma es el `lang` del elemento o el del ancestro más cercano —normalmente `<html lang>`— y cambia con él.
  Solo cuando ningún elemento declara un idioma se usa el del navegador. Los idiomas son `en` `ko` `ja`
  `zh-hans` `zh-hant` `id` `es` (España) `es-419` (Latinoamérica) `fr` `pt` (Portugal) `pt-br` (Brasil) `vi`
  `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; las etiquetas como `zh-TW` o `pt-BR` se asignan al que
  corresponde.
- El modo claro u oscuro viene del `color-scheme` de CSS, que de forma predeterminada es la configuración del
  dispositivo. Para que siga el modo oscuro de la página, asígnale uno al elemento:
  `hash-generator { color-scheme: inherit; }` toma el de la página, o bien
  `hash-generator { color-scheme: dark; }` mientras la página esté en modo oscuro. Los navegadores sin
  `light-dark()` (Chrome y Edge anteriores a la versión 123, Firefox anterior a la 120, Safari anterior a la
  17.5) muestran los colores claros.
- El elemento ocupa el ancho que le da su contenedor y se reorganiza cuando este es angosto.
- `localStorage` guarda una sola entrada, `hash-generator:preferences`: los algoritmos activados, las
  mayúsculas, Base64 y el salto de línea. El texto, el nombre del archivo, los valores y la clave no se guardan
  nunca.
- La dirección de la página indica qué pestaña está abierta: `?tab=algorithms` es la guía y `&algorithm=sha256`,
  la página de un algoritmo, de modo que se puede enlazar a una página de la guía. El elemento escribe los dos
  parámetros con `history.replaceState` y deja los demás como están.
- Lo que hace el usuario se emite como un evento `hash-generator` que burbujea y es composed. Su `detail`
  contiene tipos y números, nunca el texto, el nombre de un archivo, un valor ni la clave:

  | `detail.type` | Se envía                                                                                                                                                      | Otros campos                                                                                                                                                             |
  | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
  | `hash`        | cuando se muestran valores: con un texto, cuando lleva 1.5 segundos sin cambiar; con un archivo, de inmediato; nunca dos veces seguidas para la misma entrada | `method` (`text` `file`), `count` (número de valores mostrados), `hmac` (`true` `false`) y, con un archivo, `size` (`under_1mb` `under_100mb` `under_1gb` `1gb_or_more`) |
  | `copy`        | cuando se copia un valor                                                                                                                                      | `algorithm` (un identificador como `sha256`, o `all`)                                                                                                                    |
  | `verify`      | después de comparar un valor pegado                                                                                                                           | `result` (`match` `mismatch` `not_computed` `no_hmac` `unknown_length` `unreadable`) y, con `match`, el `algorithm`                                                      |
  | `algorithm`   | cuando se activa o desactiva un algoritmo                                                                                                                     | `algorithm`, `action` (`on` `off`), `count` (número de algoritmos activados después)                                                                                     |
  | `option`      | cuando se cambia una opción                                                                                                                                   | `option` (`uppercase` `base64` `crlf`), `checked` (`true` `false`)                                                                                                       |
  | `cancel`      | cuando se detiene un cálculo                                                                                                                                  | `method` (`text` `file`)                                                                                                                                                 |
  | `tab`         | cuando se selecciona una pestaña                                                                                                                              | `tab` (`hash` `algorithms`)                                                                                                                                              |
  | `explain`     | cuando se abre la página de un algoritmo                                                                                                                      | `algorithm`, `placement` (`picker` `row` `list`)                                                                                                                         |

  `EVENT` y el tipo `HashEvent` se exportan.

Una compilación propia puede agregar dos partes a la herramienta. `buttonRowItem()` devuelve un componente de
Svelte que se dibuja al final de la fila que está debajo del cuadro de texto, y `footer()`, uno que se dibuja en
la parte inferior; cada uno recibe el idioma que se está mostrando (`{ language }`) y queda dentro del shadow
root de la herramienta, con sus colores:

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

`src/app/index.ts` no registra nada, así que la subclase puede quedarse con el nombre `hash-generator`. El
código fuente está escrito con los alias de ruta definidos en `vite.config.ts` (`$domain`, `$data`,
`$presentation`, `$ui`); para compilarlo se necesitan los mismos.

## Estructura

```
src/
├── domain/         los algoritmos y sus datos, cómo un texto se convierte en bytes, cómo se escribe un valor, la lectura de un valor pegado (sin entrada ni salida)
├── data/           el cálculo de hashes (hash-wasm y los algoritmos escritos aquí), el Web Worker, localStorage, el portapapeles, la dirección y el idioma de la página
├── presentation/   lo que dibuja la interfaz: los valores y sus estados, las pestañas, los eventos, el idioma
├── ui/             la interfaz (Svelte), sus textos en 22 idiomas (words/), la guía de algoritmos en 22 idiomas (explain/), los diagramas
└── app/            el elemento <hash-generator>: index.ts es la API pública y no registra nada, main.ts es el punto de entrada del bundle
tests/              Vitest: valores de prueba de todos los algoritmos, entrada entregada por partes, texto y notación, valores pegados, los textos y la guía
scripts/            la verificación de que todos los import apuntan hacia adentro: ui → presentation → domain ← data
licenses/           los avisos de los algoritmos incluidos en hash-wasm y la licencia del icono de arriba (CC BY-SA 4.0)
docs/               estos README
index.html          la página de demostración
```

Solo `data` importa hash-wasm, y solo `ui` y `app` importan Svelte; `npm run check` se asegura de ello. Los
textos y la guía de cada idioma tienen las mismas claves y los mismos marcadores de posición que los del inglés;
el verificador de tipos y las pruebas se aseguran también de eso.

## Limitaciones

- Los hashes de contraseñas —bcrypt, scrypt, Argon2, PBKDF2— no están aquí. Necesitan una sal y un costo, y son
  cosa de otra herramienta.
- Un archivo a la vez. No se leen carpetas.
- El hash de un texto se calcula siempre en UTF-8 y sus saltos de línea se escriben todos de la misma forma.
  Para calcular el hash de otros bytes —UTF-16, saltos de línea mezclados—, guárdalos como archivo y calcula el
  hash del archivo.
- La clave HMAC es texto. No se puede ingresar una clave dada como bytes en hexadecimal.
- SHAKE128 y SHAKE256 dan 256 y 512 bits; BLAKE2b, BLAKE2s y BLAKE3 dan 512, 256 y 256 bits. No se ofrecen otras
  longitudes de salida ni los modos con clave de BLAKE2 y BLAKE3.
- CRC-16 y CRC-64 tienen muchas variantes; aquí solo están los cuatro CRC-16 de arriba y CRC-64/XZ.
- Mientras más algoritmos estén activados, más tarda un archivo grande: cada parte del archivo pasa por todos
  ellos, uno tras otro.

## Licencia

MIT (véase [LICENSE](../LICENSE)). Las licencias de hash-wasm, de los algoritmos que contiene y de Svelte están
en `THIRD_PARTY_LICENSES.txt`, que genera la compilación; los avisos de los algoritmos están también en
[`licenses/hash-wasm-algorithms.txt`](../licenses/hash-wasm-algorithms.txt).
El icono de arriba: CC BY-SA 4.0 — consulta [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
