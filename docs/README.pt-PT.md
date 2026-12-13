<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ícone da aplicação"></p>

<h1 align="center">Gerador de hash para a web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <img alt="WebAssembly" src="https://img.shields.io/badge/WebAssembly-hash--wasm-654FF0?logo=webassembly&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/pt/services/hash-generator/">Site</a> · <a href="https://hobbyworker.me/pt/projects/hash-generator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contacto</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <b>Português (Portugal)</b> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Um componente web que calcula os valores de hash de um texto ou de um ficheiro com vários algoritmos de uma só
vez — de início, MD5, SHA-1, SHA-256 e SHA-512; depois de ativado, qualquer um dos 40 — e os compara com um
valor colado a partir de uma página de transferência. O ficheiro é lido uma única vez, por partes, num Web
Worker, pelo que funciona com um ficheiro de vários gigabytes e a página continua a responder. Tudo acontece no
browser: o texto, o ficheiro, os valores e a chave nunca são enviados para lado nenhum.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="O Gerador de hash com «The quick brown fox jumps over the lazy dog» escrito: os valores MD5, SHA-1, SHA-256 e SHA-512, cada um com um botão de copiar, e a indicação de que um valor colado corresponde ao SHA-256">
  </picture>
</p>

| Grupo                                      | Algoritmos                                                                                                                                                                                                                                                                                                      |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hashes criptográficos                      | MD2 · MD4 · MD5 · SHA-1 · SHA-224 · SHA-256 · SHA-384 · SHA-512 · SHA-512/224 · SHA-512/256 · SHA3-224 · SHA3-256 · SHA3-384 · SHA3-512 · SHAKE128 · SHAKE256 · Keccak-224 · Keccak-256 · Keccak-384 · Keccak-512 · BLAKE2b-512 · BLAKE2s-256 · BLAKE3 · RIPEMD-160 · RIPEMD-256 · RIPEMD-320 · Whirlpool · SM3 |
| Somas de verificação                       | CRC-16/ARC · CRC-16/CCITT-FALSE · CRC-16/MODBUS · CRC-16/XMODEM · CRC-32 · CRC-32C · CRC-64/XZ · Adler-32                                                                                                                                                                                                       |
| Hashes rápidos (não servem para segurança) | xxHash32 · xxHash64 · XXH3-64 · XXH3-128                                                                                                                                                                                                                                                                        |

- **Comparação** — cole o valor indicado numa página de transferência e a ferramenta diz a que algoritmo
  corresponde, ou que não corresponde a nenhum. Lê um valor isolado, em maiúsculas ou em minúsculas, um valor
  com etiqueta (`sha256:…`, `SHA256 (file.iso) = …`), uma linha do `sha256sum` ou do `md5sum`, um valor de
  Subresource Integrity (`sha384-…`), Base64 e a saída do `certutil` e do `Get-FileHash` do Windows.
- **HMAC** — com uma chave introduzida, os hashes criptográficos passam a dar valores HMAC. As somas de
  verificação, os hashes rápidos e o SHAKE não têm HMAC. A chave nunca é guardada.
- **Notação** — hexadecimal em minúsculas, em maiúsculas, ou Base64.
- **Guia de algoritmos** — um segundo separador explica cada algoritmo: as suas características, um diagrama da
  sua estrutura, como se calcula passo a passo, até que ponto é seguro, onde se usa e com que outros algoritmos
  está relacionado.

<p align="center"><img src="../.github/guide.png" width="720" alt="O separador Guia de algoritmos aberto no SHA-256: a lista de algoritmos à esquerda e, à direita, uma tabela de características — estrutura Merkle–Damgård, blocos de 512 bits, 64 rondas — por cima de um diagrama dos blocos a passar pela função de compressão"></p>

A maior parte dos algoritmos vem do [hash-wasm](https://github.com/Daninet/hash-wasm), em WebAssembly. Os que
este não tem — MD2, SHA-512/224, SHA-512/256, SHAKE128, SHAKE256, RIPEMD-256, RIPEMD-320 e os quatro CRC-16 —
estão escritos aqui em TypeScript. Todos os algoritmos são testados com vetores de teste publicados.

A ferramenta está disponível em 22 idiomas — inglês, coreano, japonês, chinês (simplificado e tradicional),
alemão, espanhol (de Espanha e da América Latina), francês, italiano, português (de Portugal e do Brasil),
neerlandês, sueco, polaco, russo, turco, árabe, hindi, tailandês, indonésio e vietnamita — e segue o idioma da
página em que está inserida. Nos outros idiomas, aparece em inglês. As cores seguem a definição de modo claro ou
escuro do dispositivo, ou a da própria página, quando esta a transmite.

O código-fonte deste repositório está sob a licença MIT. O ícone no topo é mostrado apenas como referência: não está
abrangido pela licença MIT, mas pela CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), e as
compilações deste repositório não o incluem.

## Experimentar

O Gerador de hash funciona em [hobbyworker.me](https://hobbyworker.me/pt/services/hash-generator/), em todos os
22 idiomas.

## Requisitos

- Um browser atual: Chrome ou Edge 111 ou posterior, Safari 16.4 ou posterior, Firefox 114 ou posterior.
- Não é contactado nenhum endereço: a ferramenta não faz pedidos além do carregamento dos seus próprios
  ficheiros. Uma Content Security Policy tem de permitir esses ficheiros e o WebAssembly
  (`script-src 'self' 'wasm-unsafe-eval'`), o worker (`worker-src 'self'`, ou `script-src` quando `worker-src`
  não está definido) e os estilos que o elemento coloca na sua própria shadow root
  (`style-src 'unsafe-inline'`).

## Compilação

```sh
npm install
npm run dev     # a página de demonstração na porta 5186, com seletores de idioma, tema e largura
npm test        # testes unitários (Vitest)
npm run build   # dist/hash-generator.js, os respetivos chunks e THIRD_PARTY_LICENSES.txt
```

A compilação e os testes foram verificados com o Node.js 24.

`dist/hash-generator.js` é um módulo ES que inclui o Svelte e regista `<hash-generator>` ao ser carregado. Ao
lado dele ficam os respetivos chunks, carregados quando são necessários: o worker que calcula os hashes
(`hash-generator-worker-….js`, com o hash-wasm incluído), os textos de cada idioma, exceto o inglês
(`hash-generator-ko-….js`), e o guia de algoritmos de cada idioma (`hash-generator-explain-ko-….js`).
Mantenha-os na mesma pasta e distribua o `THIRD_PARTY_LICENSES.txt` juntamente com eles.

## Como utilizar

1. Escreva ou cole um texto, e os valores aparecem à medida que escreve. Ou largue um ficheiro sobre a caixa de
   texto, cole um, ou clique em **Escolher ficheiro**: a caixa de texto transforma-se no cartão do ficheiro, e
   **Remover o ficheiro** volta a mostrá-la. Com um ficheiro grande, é mostrado o progresso do cálculo,
   acompanhado de **Cancelar**.
   Um texto com mais de 50 000 caracteres é demasiado longo para ser mostrado: a caixa de texto transforma-se num
   cartão com o seu tamanho, os valores são calculados na mesma com o texto inteiro, e **Apagar o texto** volta a
   mostrar a caixa vazia.
2. **Escolher algoritmos** abre a lista com todos os 40, nos três grupos acima; cada algoritmo tem um botão que
   abre a respetiva página no guia. A última linha dos valores, **Ativar outros algoritmos**, abre a mesma
   lista. Os algoritmos ativados ficam guardados no dispositivo.
3. Cada valor tem um botão de copiar, e **Copiar tudo** copia todos os valores mostrados, um por linha
   (`SHA-256: …`). **Maiúsculas** e **Base64** alteram a forma como os valores são escritos.
4. O hash de um texto é calculado em UTF-8, exatamente como está escrito — incluindo os espaços no início e no
   fim e uma última linha vazia. As quebras de linha entram no cálculo como LF; com
   **Fins de linha do Windows (CRLF)**, entram como CR LF, para corresponder a um valor obtido a partir de um
   ficheiro de texto no Windows.
5. **Chave HMAC** abre um campo para uma chave. Enquanto o campo tiver uma chave, os valores são valores HMAC;
   um algoritmo que não tem HMAC indica **Sem HMAC**. A chave é texto e entra no cálculo em UTF-8.
6. **Valor a comparar** aceita um valor colado em qualquer uma das formas acima. A resposta é **Corresponde**,
   com o nome do algoritmo (a linha deste entre os valores também fica assinalada), ou **Não corresponde**.
   Quando o valor parece ser de um algoritmo que está desativado, a ferramenta diz qual, com um botão que o
   ativa.
7. O MD2, o MD4, o MD5 e o SHA-1 estão assinalados com **Vulnerável a colisões**: continuam a mostrar se um
   ficheiro foi danificado, mas não se alguém o alterou de propósito.
8. **Guia de algoritmos**, o segundo separador, lista os algoritmos e explica o que for escolhido na lista.
   No primeiro separador, o nome do algoritmo de um valor abre a respetiva página.

## Como utilizar numa página

```html
<script type="module" src="hash-generator.js"></script>
<hash-generator></hash-generator>
```

O elemento não tem atributos próprios.

- O idioma é o do `lang` do elemento ou do ascendente mais próximo — normalmente `<html lang>` — e muda com ele.
  Só quando nenhum elemento declara um idioma é que se usa o do browser. Os idiomas são `en` `ko` `ja` `zh-hans`
  `zh-hant` `id` `es` (Espanha) `es-419` (América Latina) `fr` `pt` (Portugal) `pt-br` (Brasil) `vi` `de` `it`
  `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; etiquetas como `zh-TW` ou `pt-BR` são convertidas para o idioma
  correspondente.
- O modo claro ou escuro vem do `color-scheme` do CSS; por predefinição, é o do dispositivo. Para seguir o modo
  escuro da página, atribua ao elemento um `color-scheme`: `hash-generator { color-scheme: inherit; }` herda o
  da página, ou use `hash-generator { color-scheme: dark; }` enquanto a página estiver escura. Os browsers sem
  `light-dark()` (Chrome e Edge antes da versão 123, Firefox antes da 120, Safari antes da 17.5) mostram as
  cores claras.
- O elemento ocupa toda a largura que o contentor lhe dá e reorganiza-se quando esta é estreita.
- O `localStorage` guarda um único item, `hash-generator:preferences`: os algoritmos ativados, as maiúsculas, o
  Base64 e o fim de linha. O texto, o nome do ficheiro, os valores e a chave nunca são guardados.
- O endereço da página indica o separador que está aberto: `?tab=algorithms` é o guia e `&algorithm=sha256` é a
  página de um algoritmo, pelo que é possível criar uma ligação para uma página do guia. O elemento escreve os
  dois parâmetros com `history.replaceState` e deixa todos os outros como estão.
- O que o utilizador faz é emitido como um evento `hash-generator`, composed e com bubbling. O respetivo
  `detail` contém tipos e números, nunca o texto, o nome de um ficheiro, um valor ou a chave:

  | `detail.type` | Enviado                                                                                                                                                                      | Outros campos                                                                                                                                                    |
  | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `hash`        | quando os valores são mostrados — para um texto, depois de este se manter igual durante 1,5 s; para um ficheiro, de imediato; nunca duas vezes seguidas para a mesma entrada | `method` (`text` `file`), `count` — valores mostrados, `hmac` (`true` `false`) e, para um ficheiro, `size` (`under_1mb` `under_100mb` `under_1gb` `1gb_or_more`) |
  | `copy`        | quando um valor é copiado                                                                                                                                                    | `algorithm` (um id como `sha256`, ou `all`)                                                                                                                      |
  | `verify`      | quando um valor colado é comparado                                                                                                                                           | `result` (`match` `mismatch` `not_computed` `no_hmac` `unknown_length` `unreadable`) e, com `match`, o `algorithm`                                               |
  | `algorithm`   | quando um algoritmo é ativado ou desativado                                                                                                                                  | `algorithm`, `action` (`on` `off`), `count` — algoritmos ativados depois                                                                                         |
  | `option`      | quando uma opção é alterada                                                                                                                                                  | `option` (`uppercase` `base64` `crlf`), `checked` (`true` `false`)                                                                                               |
  | `cancel`      | quando um cálculo é interrompido                                                                                                                                             | `method` (`text` `file`)                                                                                                                                         |
  | `tab`         | quando um separador é escolhido                                                                                                                                              | `tab` (`hash` `algorithms`)                                                                                                                                      |
  | `explain`     | quando a página de um algoritmo é aberta                                                                                                                                     | `algorithm`, `placement` (`picker` `row` `list`)                                                                                                                 |

  `EVENT` e o tipo `HashEvent` são exportados.

Quem fizer a sua própria compilação pode acrescentar duas partes à ferramenta. `buttonRowItem()` devolve um
componente Svelte desenhado no fim da linha por baixo da caixa de texto, e `footer()` devolve um desenhado no
fundo; cada um recebe o idioma que está a ser mostrado (`{ language }`) e fica dentro da shadow root da
ferramenta, com as cores desta:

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

`src/app/index.ts` não regista nada, pelo que a subclasse pode ficar com o nome `hash-generator`. O código-fonte
está escrito com os aliases de caminho definidos em `vite.config.ts` (`$domain`, `$data`, `$presentation`,
`$ui`); quem o compilar tem de definir os mesmos.

## Estrutura

```
src/
├── domain/         os algoritmos e as suas características, a conversão de um texto em bytes, a notação de um valor, a leitura de um valor colado (sem entrada nem saída)
├── data/           o cálculo dos hashes (o hash-wasm e os algoritmos escritos aqui), o Web Worker, o localStorage, a área de transferência, o endereço e o idioma da página
├── presentation/   o que a interface desenha: os valores e os seus estados, os separadores, os eventos, o idioma
├── ui/             a interface (Svelte), os seus textos em 22 idiomas (words/), o guia de algoritmos em 22 idiomas (explain/), os diagramas
└── app/            o elemento <hash-generator> — index.ts é a API pública e não regista nada, main.ts é o ponto de entrada do bundle
tests/              Vitest — vetores de teste de todos os algoritmos, entrada fornecida por partes, texto e notação, valores colados, os textos e o guia
scripts/            a verificação de que todos os imports apontam para dentro: ui → presentation → domain ← data
licenses/           os avisos de licença dos algoritmos incluídos no hash-wasm e a licença do ícone no topo (CC BY-SA 4.0)
docs/               estes READMEs
index.html          a página de demonstração
```

Só `data` importa o hash-wasm, e só `ui` e `app` importam o Svelte; `npm run check` garante-o. Os textos e o
guia de cada idioma têm as mesmas chaves e os mesmos marcadores de posição que o inglês; o verificador de tipos
e os testes também o garantem.

## Limitações

- Os hashes de palavras-passe — bcrypt, scrypt, Argon2, PBKDF2 — não estão aqui. Recebem um sal e um custo, e
  são outro tipo de ferramenta.
- Um ficheiro de cada vez. As pastas não são lidas.
- O hash de um texto é sempre calculado em UTF-8, e as suas quebras de linha são todas escritas da mesma forma.
  Para calcular o hash de outros bytes (UTF-16, fins de linha misturados), guarde-os num ficheiro e calcule o
  hash desse ficheiro.
- A chave HMAC é texto. Não é possível introduzir uma chave dada em bytes hexadecimais.
- O SHAKE128 e o SHAKE256 produzem 256 e 512 bits; o BLAKE2b, o BLAKE2s e o BLAKE3 produzem 512, 256 e 256 bits.
  Não são oferecidos outros comprimentos de saída, nem os modos com chave do BLAKE2 e do BLAKE3.
- O CRC-16 e o CRC-64 têm muitas variantes; aqui só estão os quatro CRC-16 acima e o CRC-64/XZ.
- Quantos mais algoritmos estiverem ativados, mais tempo demora um ficheiro grande: cada parte do ficheiro passa
  por todos eles, um a seguir ao outro.

## Licença

MIT — consulte [LICENSE](../LICENSE). As licenças do hash-wasm, dos algoritmos nele incluídos e do Svelte estão
em `THIRD_PARTY_LICENSES.txt`, gerado pela compilação; os avisos de licença dos algoritmos estão também em
[`licenses/hash-wasm-algorithms.txt`](../licenses/hash-wasm-algorithms.txt).
O ícone no topo: CC BY-SA 4.0 — consulte [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
