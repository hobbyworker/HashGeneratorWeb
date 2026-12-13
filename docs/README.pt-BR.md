<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ícone do app"></p>

<h1 align="center">Gerador de hash para a web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <img alt="WebAssembly" src="https://img.shields.io/badge/WebAssembly-hash--wasm-654FF0?logo=webassembly&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/pt-br/services/hash-generator/">Site</a> · <a href="https://hobbyworker.me/pt-br/projects/hash-generator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contato</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <b>Português (Brasil)</b> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Um componente web que calcula os valores de hash de um texto ou de um arquivo com vários algoritmos de uma vez —
no início, MD5, SHA-1, SHA-256 e SHA-512; depois de ativado, qualquer um dos 40 — e os compara com um valor
colado de uma página de download. O arquivo é lido uma única vez, por partes, em um Web Worker, de modo que
funciona com um arquivo de vários gigabytes e a página continua respondendo. Tudo acontece no navegador: o
texto, o arquivo, os valores e a chave nunca são enviados a lugar nenhum.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="O Gerador de hash com “The quick brown fox jumps over the lazy dog” digitado: os valores MD5, SHA-1, SHA-256 e SHA-512, cada um com um botão de copiar, e a indicação de que um valor colado corresponde ao SHA-256">
  </picture>
</p>

| Grupo                                      | Algoritmos                                                                                                                                                                                                                                                                                                      |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hashes criptográficos                      | MD2 · MD4 · MD5 · SHA-1 · SHA-224 · SHA-256 · SHA-384 · SHA-512 · SHA-512/224 · SHA-512/256 · SHA3-224 · SHA3-256 · SHA3-384 · SHA3-512 · SHAKE128 · SHAKE256 · Keccak-224 · Keccak-256 · Keccak-384 · Keccak-512 · BLAKE2b-512 · BLAKE2s-256 · BLAKE3 · RIPEMD-160 · RIPEMD-256 · RIPEMD-320 · Whirlpool · SM3 |
| Somas de verificação                       | CRC-16/ARC · CRC-16/CCITT-FALSE · CRC-16/MODBUS · CRC-16/XMODEM · CRC-32 · CRC-32C · CRC-64/XZ · Adler-32                                                                                                                                                                                                       |
| Hashes rápidos (não servem para segurança) | xxHash32 · xxHash64 · XXH3-64 · XXH3-128                                                                                                                                                                                                                                                                        |

- **Comparação** — cole o valor informado em uma página de download e a ferramenta diz a qual algoritmo ele
  corresponde, ou que não corresponde a nenhum. Ela lê um valor isolado, em maiúsculas ou em minúsculas, um
  valor com rótulo (`sha256:…`, `SHA256 (file.iso) = …`), uma linha do `sha256sum` ou do `md5sum`, um valor de
  Subresource Integrity (`sha384-…`), Base64 e a saída do `certutil` e do `Get-FileHash` do Windows.
- **HMAC** — com uma chave digitada, os hashes criptográficos passam a dar valores HMAC. As somas de
  verificação, os hashes rápidos e o SHAKE não têm HMAC. A chave nunca é salva.
- **Notação** — hexadecimal em minúsculas, em maiúsculas, ou Base64.
- **Guia de algoritmos** — uma segunda aba explica cada algoritmo: suas características, um diagrama da sua
  estrutura, como é calculado passo a passo, o quanto é seguro, onde é usado e com quais outros algoritmos está
  relacionado.

<p align="center"><img src="../.github/guide.png" width="720" alt="A aba Guia de algoritmos aberta no SHA-256: a lista de algoritmos à esquerda e, à direita, uma tabela de características — estrutura Merkle–Damgård, blocos de 512 bits, 64 rodadas — acima de um diagrama dos blocos passando pela função de compressão"></p>

A maior parte dos algoritmos vem do [hash-wasm](https://github.com/Daninet/hash-wasm), em WebAssembly. Os que
ele não tem — MD2, SHA-512/224, SHA-512/256, SHAKE128, SHAKE256, RIPEMD-256, RIPEMD-320 e os quatro CRC-16 —
foram escritos aqui em TypeScript. Todos os algoritmos são testados com vetores de teste publicados.

A ferramenta está disponível em 22 idiomas — inglês, coreano, japonês, chinês (simplificado e tradicional),
alemão, espanhol (da Espanha e da América Latina), francês, italiano, português (de Portugal e do Brasil),
holandês, sueco, polonês, russo, turco, árabe, hindi, tailandês, indonésio e vietnamita — e segue o idioma da
página em que está inserida. Nos outros idiomas, ela aparece em inglês. As cores seguem a configuração de modo
claro ou escuro do dispositivo, ou a da própria página, quando a página a repassa.

O código-fonte deste repositório está sob a licença MIT. O ícone no topo é mostrado apenas como referência: ele não
está coberto pela licença MIT, mas pela CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), e
as compilações deste repositório não o incluem.

## Experimente

O Gerador de hash roda em [hobbyworker.me](https://hobbyworker.me/pt-br/services/hash-generator/), em todos os
22 idiomas.

## Requisitos

- Um navegador atual: Chrome ou Edge 111 ou posterior, Safari 16.4 ou posterior, Firefox 114 ou posterior.
- Nenhum endereço é acessado: a ferramenta não faz requisições além de carregar os próprios arquivos. Uma
  Content Security Policy precisa permitir esses arquivos e o WebAssembly
  (`script-src 'self' 'wasm-unsafe-eval'`), o worker (`worker-src 'self'`, ou `script-src` quando `worker-src`
  não está definido) e os estilos que o elemento coloca na própria shadow root (`style-src 'unsafe-inline'`).

## Compilação

```sh
npm install
npm run dev     # a página de demonstração na porta 5186, com seletores de idioma, tema e largura
npm test        # testes unitários (Vitest)
npm run build   # dist/hash-generator.js, os chunks dele e THIRD_PARTY_LICENSES.txt
```

A compilação e os testes foram verificados no Node.js 24.

`dist/hash-generator.js` é um módulo ES que inclui o Svelte e registra `<hash-generator>` ao ser carregado. Ao
lado dele ficam os seus chunks, carregados quando necessário: o worker que calcula os hashes
(`hash-generator-worker-….js`, com o hash-wasm incluído), os textos de cada idioma, exceto o inglês
(`hash-generator-ko-….js`), e o guia de algoritmos de cada idioma (`hash-generator-explain-ko-….js`). Mantenha
todos na mesma pasta e distribua o `THIRD_PARTY_LICENSES.txt` junto com eles.

## Como usar

1. Digite ou cole um texto, e os valores aparecem enquanto você digita. Ou solte um arquivo sobre a caixa de
   texto, cole um, ou clique em **Escolher arquivo**: a caixa de texto se transforma no cartão do arquivo, e
   **Remover o arquivo** traz a caixa de volta. Com um arquivo grande, é exibido o andamento do cálculo, junto
   com **Cancelar**.
   Um texto com mais de 50.000 caracteres é longo demais para ser exibido: a caixa de texto se transforma em um cartão
   com o tamanho dele, os valores são calculados mesmo assim com o texto inteiro, e **Apagar o texto** traz a caixa
   vazia de volta.
2. **Escolher algoritmos** abre a lista com todos os 40, nos três grupos acima; cada algoritmo tem um botão que
   abre a página dele no guia. A última linha dos valores, **Ativar outros algoritmos**, abre a mesma lista. Os
   algoritmos ativados ficam salvos no dispositivo.
3. Cada valor tem um botão de copiar, e **Copiar tudo** copia todos os valores exibidos, um por linha
   (`SHA-256: …`). **Maiúsculas** e **Base64** mudam a forma como os valores são escritos.
4. O hash de um texto é calculado em UTF-8, exatamente como está escrito — incluindo os espaços no início e no
   fim e uma última linha vazia. As quebras de linha entram no cálculo como LF; com
   **Quebras de linha do Windows (CRLF)**, entram como CR LF, para corresponder a um valor gerado a partir de um
   arquivo de texto no Windows.
5. **Chave HMAC** abre um campo para uma chave. Enquanto houver uma chave no campo, os valores são valores HMAC;
   um algoritmo que não tem HMAC mostra **Sem HMAC**. A chave é texto e entra no cálculo em UTF-8.
6. **Valor para comparar** aceita um valor colado em qualquer uma das formas acima. A resposta é
   **Corresponde**, com o nome do algoritmo (a linha dele entre os valores também fica marcada), ou
   **Não corresponde**. Quando o valor parece ser de um algoritmo que está desativado, a ferramenta diz qual,
   com um botão para ativá-lo.
7. O MD2, o MD4, o MD5 e o SHA-1 são marcados com **Vulnerável a colisões**: eles ainda mostram se um arquivo
   foi corrompido, mas não se alguém o alterou de propósito.
8. **Guia de algoritmos**, a segunda aba, lista os algoritmos e explica o que for escolhido na lista.
   Na primeira aba, o nome do algoritmo de um valor abre a página dele.

## Como usar em uma página

```html
<script type="module" src="hash-generator.js"></script>
<hash-generator></hash-generator>
```

O elemento não tem atributos próprios.

- O idioma é o do `lang` do elemento ou do ancestral mais próximo — normalmente `<html lang>` — e muda junto com
  ele. Só quando nenhum elemento declara um idioma é que o do navegador é usado. Os idiomas são `en` `ko` `ja`
  `zh-hans` `zh-hant` `id` `es` (Espanha) `es-419` (América Latina) `fr` `pt` (Portugal) `pt-br` (Brasil) `vi`
  `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; tags como `zh-TW` ou `pt-BR` são mapeadas para o idioma
  correspondente.
- O modo claro ou escuro vem do `color-scheme` do CSS; por padrão, é o do dispositivo. Para seguir o modo escuro
  da página, dê ao elemento um `color-scheme`: `hash-generator { color-scheme: inherit; }` herda o da página, ou
  use `hash-generator { color-scheme: dark; }` enquanto a página estiver escura. Navegadores sem `light-dark()`
  (Chrome e Edge antes da versão 123, Firefox antes da 120, Safari antes da 17.5) mostram as cores claras.
- O elemento ocupa toda a largura que o contêiner lhe dá e se reorganiza quando ela é estreita.
- O `localStorage` guarda um único item, `hash-generator:preferences`: os algoritmos ativados, as maiúsculas, o
  Base64 e a quebra de linha. O texto, o nome do arquivo, os valores e a chave nunca são guardados.
- O endereço da página diz qual aba está aberta: `?tab=algorithms` é o guia e `&algorithm=sha256` é a página de
  um algoritmo, de modo que é possível criar um link para uma página do guia. O elemento escreve os dois
  parâmetros com `history.replaceState` e deixa todos os outros como estão.
- O que o usuário faz sai como um evento `hash-generator`, composed e com bubbling. O `detail` dele contém tipos
  e números, nunca o texto, o nome de um arquivo, um valor ou a chave:

  | `detail.type` | Enviado                                                                                                                                                             | Outros campos                                                                                                                                                  |
  | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `hash`        | quando os valores são exibidos — para um texto, depois que ele fica igual por 1,5 s; para um arquivo, imediatamente; nunca duas vezes seguidas para a mesma entrada | `method` (`text` `file`), `count` — valores exibidos, `hmac` (`true` `false`) e, para um arquivo, `size` (`under_1mb` `under_100mb` `under_1gb` `1gb_or_more`) |
  | `copy`        | quando um valor é copiado                                                                                                                                           | `algorithm` (um id como `sha256`, ou `all`)                                                                                                                    |
  | `verify`      | quando um valor colado é comparado                                                                                                                                  | `result` (`match` `mismatch` `not_computed` `no_hmac` `unknown_length` `unreadable`) e, com `match`, o `algorithm`                                             |
  | `algorithm`   | quando um algoritmo é ativado ou desativado                                                                                                                         | `algorithm`, `action` (`on` `off`), `count` — algoritmos ativados depois                                                                                       |
  | `option`      | quando uma opção é alterada                                                                                                                                         | `option` (`uppercase` `base64` `crlf`), `checked` (`true` `false`)                                                                                             |
  | `cancel`      | quando um cálculo é interrompido                                                                                                                                    | `method` (`text` `file`)                                                                                                                                       |
  | `tab`         | quando uma aba é escolhida                                                                                                                                          | `tab` (`hash` `algorithms`)                                                                                                                                    |
  | `explain`     | quando a página de um algoritmo é aberta                                                                                                                            | `algorithm`, `placement` (`picker` `row` `list`)                                                                                                               |

  `EVENT` e o tipo `HashEvent` são exportados.

Quem fizer a própria compilação pode acrescentar duas partes à ferramenta. `buttonRowItem()` retorna um
componente Svelte desenhado no fim da linha abaixo da caixa de texto, e `footer()` retorna um desenhado na parte
de baixo; cada um recebe o idioma que está sendo exibido (`{ language }`) e fica dentro da shadow root da
ferramenta, com as cores dela:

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

`src/app/index.ts` não registra nada, então a subclasse pode ficar com o nome `hash-generator`. O código-fonte
foi escrito com os aliases de caminho definidos em `vite.config.ts` (`$domain`, `$data`, `$presentation`,
`$ui`); quem for compilá-lo precisa definir os mesmos.

## Estrutura

```
src/
├── domain/         os algoritmos e suas características, a conversão de um texto em bytes, a notação de um valor, a leitura de um valor colado (sem entrada nem saída)
├── data/           o cálculo dos hashes (o hash-wasm e os algoritmos escritos aqui), o Web Worker, o localStorage, a área de transferência, o endereço e o idioma da página
├── presentation/   o que a interface desenha: os valores e seus estados, as abas, os eventos, o idioma
├── ui/             a interface (Svelte), seus textos em 22 idiomas (words/), o guia de algoritmos em 22 idiomas (explain/), os diagramas
└── app/            o elemento <hash-generator> — index.ts é a API pública e não registra nada, main.ts é o ponto de entrada do bundle
tests/              Vitest — vetores de teste de todos os algoritmos, entrada fornecida por partes, texto e notação, valores colados, os textos e o guia
scripts/            a verificação de que todo import aponta para dentro: ui → presentation → domain ← data
licenses/           os avisos de licença dos algoritmos contidos no hash-wasm e a licença do ícone no topo (CC BY-SA 4.0)
docs/               estes READMEs
index.html          a página de demonstração
```

Só `data` importa o hash-wasm, e só `ui` e `app` importam o Svelte; `npm run check` garante isso. Os textos e o
guia de cada idioma têm as mesmas chaves e os mesmos placeholders que o inglês; o verificador de tipos e os
testes também garantem isso.

## Limitações

- Hashes de senhas — bcrypt, scrypt, Argon2, PBKDF2 — não estão aqui. Eles recebem um sal e um custo, e são
  outro tipo de ferramenta.
- Um arquivo por vez. Pastas não são lidas.
- O hash de um texto é sempre calculado em UTF-8, e as quebras de linha dele são todas escritas da mesma forma.
  Para calcular o hash de outros bytes (UTF-16, quebras de linha misturadas), salve-os em um arquivo e calcule o
  hash desse arquivo.
- A chave HMAC é texto. Não é possível inserir uma chave dada em bytes hexadecimais.
- O SHAKE128 e o SHAKE256 geram 256 e 512 bits; o BLAKE2b, o BLAKE2s e o BLAKE3 geram 512, 256 e 256 bits.
  Outros comprimentos de saída e os modos com chave do BLAKE2 e do BLAKE3 não são oferecidos.
- O CRC-16 e o CRC-64 têm muitas variantes; aqui só estão os quatro CRC-16 acima e o CRC-64/XZ.
- Quanto mais algoritmos estiverem ativados, mais tempo leva um arquivo grande: cada parte do arquivo passa por
  todos eles, um depois do outro.

## Licença

MIT — veja [LICENSE](../LICENSE). As licenças do hash-wasm, dos algoritmos contidos nele e do Svelte estão em
`THIRD_PARTY_LICENSES.txt`, gerado pela compilação; os avisos de licença dos algoritmos também estão em
[`licenses/hash-wasm-algorithms.txt`](../licenses/hash-wasm-algorithms.txt).
O ícone no topo: CC BY-SA 4.0 — veja [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
