<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Icône de l’app"></p>

<h1 align="center">Générateur de hash pour le web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <img alt="WebAssembly" src="https://img.shields.io/badge/WebAssembly-hash--wasm-654FF0?logo=webassembly&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/fr/services/hash-generator/">Site web</a> · <a href="https://hobbyworker.me/fr/projects/hash-generator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contact</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <b>Français</b> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Un composant web qui calcule les valeurs de hachage d'un texte ou d'un fichier avec de nombreux algorithmes à la
fois — MD5, SHA-1, SHA-256 et SHA-512 au départ, et n'importe lequel des 40 une fois activé — et les compare à
une valeur collée depuis une page de téléchargement. Un fichier est lu une seule fois, morceau par morceau, dans
un Web Worker : un fichier de plusieurs gigaoctets ne pose donc pas de problème et la page reste réactive. Tout
se passe dans le navigateur : le texte, le fichier, les valeurs et la clé ne sont jamais envoyés nulle part.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Générateur de hash avec le texte « The quick brown fox jumps over the lazy dog » saisi : les valeurs MD5, SHA-1, SHA-256 et SHA-512, chacune avec un bouton de copie, et une valeur collée qui correspond à SHA-256">
  </picture>
</p>

| Groupe                                  | Algorithmes                                                                                                                                                                                                                                                                                                     |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hachages cryptographiques               | MD2 · MD4 · MD5 · SHA-1 · SHA-224 · SHA-256 · SHA-384 · SHA-512 · SHA-512/224 · SHA-512/256 · SHA3-224 · SHA3-256 · SHA3-384 · SHA3-512 · SHAKE128 · SHAKE256 · Keccak-224 · Keccak-256 · Keccak-384 · Keccak-512 · BLAKE2b-512 · BLAKE2s-256 · BLAKE3 · RIPEMD-160 · RIPEMD-256 · RIPEMD-320 · Whirlpool · SM3 |
| Sommes de contrôle                      | CRC-16/ARC · CRC-16/CCITT-FALSE · CRC-16/MODBUS · CRC-16/XMODEM · CRC-32 · CRC-32C · CRC-64/XZ · Adler-32                                                                                                                                                                                                       |
| Hachages rapides (pas pour la sécurité) | xxHash32 · xxHash64 · XXH3-64 · XXH3-128                                                                                                                                                                                                                                                                        |

- **Comparaison** : collez la valeur affichée sur une page de téléchargement et l'outil indique à quel
  algorithme elle correspond, ou qu'elle ne correspond à aucun. Il lit une valeur seule (en minuscules ou en
  majuscules), une valeur étiquetée (`sha256:…`, `SHA256 (file.iso) = …`), une ligne de `sha256sum` ou de
  `md5sum`, une valeur Subresource Integrity (`sha384-…`), du Base64, ainsi que la sortie de `certutil` et de
  `Get-FileHash` sous Windows.
- **HMAC** : lorsqu'une clé est saisie, les hachages cryptographiques donnent des valeurs HMAC à la place. Les
  sommes de contrôle, les hachages rapides et SHAKE n'ont pas de HMAC. La clé n'est jamais enregistrée.
- **Notation** : hexadécimal en minuscules, ou en majuscules, ou Base64.
- **Guide des algorithmes** : un second onglet présente, pour chaque algorithme, ses caractéristiques, un schéma
  de sa structure, le déroulement du calcul étape par étape, son niveau de sécurité, ses utilisations et les
  algorithmes auxquels il est apparenté.

<p align="center"><img src="../.github/guide.png" width="720" alt="L'onglet « Guide des algorithmes » ouvert sur SHA-256 : la liste des algorithmes à gauche et, à droite, un tableau de caractéristiques — structure de Merkle–Damgård, blocs de 512 bits, 64 tours — au-dessus d'un schéma des blocs qui passent dans la fonction de compression"></p>

La plupart des algorithmes viennent de [hash-wasm](https://github.com/Daninet/hash-wasm), en WebAssembly. Ceux
qu'il ne propose pas — MD2, SHA-512/224, SHA-512/256, SHAKE128, SHAKE256, RIPEMD-256, RIPEMD-320 et les quatre
CRC-16 — sont écrits ici en TypeScript. Chaque algorithme est vérifié à l'aide des vecteurs de test publiés.

L'outil est disponible en 22 langues — anglais, coréen, japonais, chinois (simplifié et traditionnel), allemand,
espagnol (Espagne et Amérique latine), français, italien, portugais (Portugal et Brésil), néerlandais, suédois,
polonais, russe, turc, arabe, hindi, thaï, indonésien et vietnamien — et suit la langue de la page où il est
placé. Pour les autres langues, il s'affiche en anglais. Ses couleurs suivent le réglage clair ou sombre de
l'appareil, ou celui de la page lorsqu'elle le lui transmet.

Le code source de ce dépôt est sous licence MIT. L’icône en haut de la page n’est présentée qu’à titre d’illustration :
elle n’est pas couverte par la licence MIT mais par la licence CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), et n’est pas incluse dans les compilations issues de ce
dépôt.

## Essayer

Le Générateur de hash est en ligne sur [hobbyworker.me](https://hobbyworker.me/fr/services/hash-generator/),
dans les 22 langues.

## Prérequis

- Un navigateur récent : Chrome ou Edge 111 ou version ultérieure, Safari 16.4 ou version ultérieure, Firefox
  114 ou version ultérieure.
- Aucun serveur n'est contacté : l'outil n'émet aucune requête en dehors du chargement de ses propres fichiers.
  Une Content Security Policy doit autoriser ces fichiers et WebAssembly
  (`script-src 'self' 'wasm-unsafe-eval'`), le worker (`worker-src 'self'`, ou `script-src` lorsque `worker-src`
  n'est pas défini) et les styles que l'élément place dans son propre shadow root (`style-src 'unsafe-inline'`).

## Compilation

```sh
npm install
npm run dev     # la page de démonstration sur le port 5186, avec sélecteurs de langue, de thème et de largeur
npm test        # tests unitaires (Vitest)
npm run build   # dist/hash-generator.js, ses chunks et THIRD_PARTY_LICENSES.txt
```

La compilation et les tests ont été vérifiés avec Node.js 24.

`dist/hash-generator.js` est un module ES qui embarque Svelte et enregistre `<hash-generator>` à son chargement.
À côté de lui se trouvent ses chunks, chargés à la demande : le worker qui calcule les hachages
(`hash-generator-worker-….js`, avec hash-wasm à l'intérieur), les textes de chaque langue sauf l'anglais
(`hash-generator-ko-….js`) et le guide des algorithmes de chaque langue (`hash-generator-explain-ko-….js`).
Gardez-les dans un même dossier et distribuez `THIRD_PARTY_LICENSES.txt` avec eux.

## Utilisation

1. Saisissez ou collez un texte : les valeurs s'affichent au fil de la saisie. Vous pouvez aussi déposer un
   fichier sur la zone de texte, en coller un ou appuyer sur **Choisir un fichier** : la zone de texte devient
   alors la carte du fichier, et **Retirer le fichier** la fait revenir. Pour un gros fichier, l'avancement du
   calcul est affiché, avec **Annuler**.
   Un texte de plus de 50 000 caractères est trop long pour être affiché : la zone de texte devient une carte
   indiquant sa taille, les valeurs portent quand même sur tout le texte, et **Effacer le texte** fait revenir la zone
   vide.
2. **Choisir les algorithmes** ouvre la liste des 40, répartis dans les trois groupes ci-dessus ; chacun a un
   bouton qui ouvre sa page dans le guide. La dernière ligne des valeurs, **Activer d'autres algorithmes**,
   ouvre la même liste. Les algorithmes activés sont mémorisés sur l'appareil.
3. Chaque valeur a un bouton de copie, et **Tout copier** copie toutes les valeurs affichées, une par ligne
   (`SHA-256: …`). **Majuscules** et **Base64** changent la notation des valeurs.
4. Le hachage d'un texte est calculé à partir de son encodage UTF-8, exactement tel qu'il est écrit, y compris
   les espaces au début et à la fin et une dernière ligne vide. Ses sauts de ligne sont traités comme LF ; avec
   **Fins de ligne Windows (CRLF)**, ils le sont comme CR LF, pour retrouver la valeur obtenue à partir d'un
   fichier texte sous Windows.
5. **Clé HMAC** ouvre un champ pour saisir une clé. Tant qu'il en contient une, les valeurs sont des valeurs
   HMAC ; un algorithme qui n'a pas de HMAC affiche **Pas de HMAC**. La clé est un texte, encodé en UTF-8.
6. **Valeur à comparer** accepte une valeur collée sous n'importe laquelle des formes ci-dessus. La réponse est
   **Correspond**, avec le nom de l'algorithme (sa ligne parmi les valeurs est marquée elle aussi), ou
   **Pas de correspondance**. Lorsque la valeur ressemble à celle d'un algorithme désactivé, l'outil indique
   lequel, avec un bouton pour l'activer.
7. MD2, MD4, MD5 et SHA-1 portent la mention **Vulnérable aux collisions** : ils permettent encore de voir si un
   fichier est endommagé, mais pas si quelqu'un l'a modifié volontairement.
8. **Guide des algorithmes**, le second onglet, liste les algorithmes et explique celui qui est choisi dans la
   liste. Dans le premier onglet, le nom de l'algorithme d'une valeur ouvre sa page.

## Utilisation dans une page

```html
<script type="module" src="hash-generator.js"></script>
<hash-generator></hash-generator>
```

L'élément n'a aucun attribut qui lui soit propre.

- La langue est celle de l'attribut `lang` de l'élément ou de son ancêtre le plus proche — en général
  `<html lang>` — et change avec lui. La langue du navigateur n'est utilisée que si aucun élément n'en déclare
  une. Les langues sont `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Espagne) `es-419` (Amérique latine) `fr`
  `pt` (Portugal) `pt-br` (Brésil) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi` ; les étiquettes
  telles que `zh-TW` ou `pt-BR` sont ramenées à la langue correspondante.
- Le mode clair ou sombre vient de la propriété CSS `color-scheme`, qui reprend par défaut le réglage de
  l'appareil. Pour suivre le mode sombre de la page, définissez cette propriété sur l'élément :
  `hash-generator { color-scheme: inherit; }` reprend celle de la page, ou
  `hash-generator { color-scheme: dark; }` tant que la page est sombre. Les navigateurs sans `light-dark()`
  (Chrome et Edge avant la version 123, Firefox avant la 120, Safari avant la 17.5) affichent les couleurs
  claires.
- L'élément occupe la largeur que lui donne son conteneur et se réorganise lorsqu'elle est étroite.
- `localStorage` conserve une seule entrée, `hash-generator:preferences` : les algorithmes activés, les
  majuscules, Base64 et la fin de ligne. Le texte, le nom du fichier, les valeurs et la clé ne sont jamais
  conservés.
- L'adresse de la page indique quel onglet est ouvert : `?tab=algorithms` correspond au guide et
  `&algorithm=sha256` à la page d'un algorithme, ce qui permet de faire un lien vers une page du guide.
  L'élément écrit ces deux paramètres avec `history.replaceState` et laisse tous les autres tels quels.
- Ce que fait l'utilisateur est émis sous la forme d'un événement `hash-generator` qui remonte dans le DOM
  (bubbling) et franchit le shadow root (composed). Son `detail` contient des types et des nombres, jamais le
  texte, le nom d'un fichier, une valeur ou la clé :

  | `detail.type` | Émis                                                                                                                                                                                  | Autres champs                                                                                                                                                              |
  | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `hash`        | lorsque des valeurs sont affichées — pour un texte, une fois qu'il est resté inchangé pendant 1,5 seconde ; pour un fichier, aussitôt ; jamais deux fois de suite pour la même entrée | `method` (`text` `file`), `count` — nombre de valeurs affichées, `hmac` (`true` `false`) et, pour un fichier, `size` (`under_1mb` `under_100mb` `under_1gb` `1gb_or_more`) |
  | `copy`        | lorsqu'une valeur est copiée                                                                                                                                                          | `algorithm` (un identifiant tel que `sha256`, ou `all`)                                                                                                                    |
  | `verify`      | lorsqu'une valeur collée a été comparée                                                                                                                                               | `result` (`match` `mismatch` `not_computed` `no_hmac` `unknown_length` `unreadable`) et, avec `match`, `algorithm`                                                         |
  | `algorithm`   | lorsqu'un algorithme est activé ou désactivé                                                                                                                                          | `algorithm`, `action` (`on` `off`), `count` — nombre d'algorithmes activés ensuite                                                                                         |
  | `option`      | lorsqu'une option est modifiée                                                                                                                                                        | `option` (`uppercase` `base64` `crlf`), `checked` (`true` `false`)                                                                                                         |
  | `cancel`      | lorsqu'un calcul est arrêté                                                                                                                                                           | `method` (`text` `file`)                                                                                                                                                   |
  | `tab`         | lorsqu'un onglet est choisi                                                                                                                                                           | `tab` (`hash` `algorithms`)                                                                                                                                                |
  | `explain`     | lorsque la page d'un algorithme est ouverte                                                                                                                                           | `algorithm`, `placement` (`picker` `row` `list`)                                                                                                                           |

  `EVENT` et le type `HashEvent` sont exportés.

En compilant sa propre variante, on peut ajouter deux parties à l'outil. `buttonRowItem()` fournit un composant
Svelte affiché au bout de la rangée située sous la zone de texte, et `footer()` un composant affiché tout en
bas ; chacun reçoit la langue affichée (`{ language }`) et prend place dans le shadow root de l'outil, avec ses
couleurs :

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

`src/app/index.ts` n'enregistre rien ; la sous-classe peut donc prendre le nom `hash-generator`. Le code source
utilise les alias de chemin définis dans `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`) ; toute
variante qui le compile a besoin des mêmes alias.

## Structure

```
src/
├── domain/         les algorithmes et leurs caractéristiques, la conversion d'un texte en octets, la notation d'une valeur, la lecture d'une valeur collée (sans entrées-sorties)
├── data/           le calcul des hachages (hash-wasm et les algorithmes écrits ici), le Web Worker, localStorage, le presse-papiers, l'adresse et la langue de la page
├── presentation/   ce que l'interface affiche : les valeurs et leurs états, les onglets, les événements, la langue
├── ui/             l'interface (Svelte), ses textes en 22 langues (words/), le guide des algorithmes en 22 langues (explain/), les schémas
└── app/            l'élément <hash-generator> — index.ts est l'API publique et n'enregistre rien, main.ts est le point d'entrée du bundle
tests/              Vitest — vecteurs de test de chaque algorithme, entrée fournie par morceaux, texte et notation, valeurs collées, les textes et le guide
scripts/            la vérification que chaque import pointe vers l'intérieur : ui → presentation → domain ← data
licenses/           les mentions de licence des algorithmes inclus dans hash-wasm et la licence de l’icône en haut de la page (CC BY-SA 4.0)
docs/               ces README
index.html          la page de démonstration
```

Seul `data` importe hash-wasm, et seuls `ui` et `app` importent Svelte ; `npm run check` s'en assure. Les textes
et le guide de chaque langue ont les mêmes clés et les mêmes espaces réservés que l'anglais ; le vérificateur de
types et les tests s'en assurent aussi.

## Limites

- Les hachages de mots de passe — bcrypt, scrypt, Argon2, PBKDF2 — ne sont pas proposés. Ils demandent un sel et
  un coût, et relèvent d'un autre outil.
- Un seul fichier à la fois. Les dossiers ne sont pas lus.
- Le hachage d'un texte est toujours calculé à partir de son encodage UTF-8, et ses sauts de ligne sont tous
  écrits de la même manière. Pour calculer le hachage d'autres octets (UTF-16, fins de ligne mélangées),
  enregistrez-les dans un fichier et calculez le hachage de ce fichier.
- La clé HMAC est un texte. Une clé donnée sous forme d'octets en hexadécimal ne peut pas être saisie.
- SHAKE128 et SHAKE256 donnent 256 et 512 bits ; BLAKE2b, BLAKE2s et BLAKE3 donnent 512, 256 et 256 bits. Les
  autres longueurs de sortie, ainsi que les modes à clé de BLAKE2 et de BLAKE3, ne sont pas proposés.
- CRC-16 et CRC-64 ont de nombreuses variantes ; seuls les quatre CRC-16 ci-dessus et CRC-64/XZ sont disponibles
  ici.
- Plus il y a d'algorithmes activés, plus un gros fichier prend de temps : chaque morceau du fichier passe par
  chacun d'eux, l'un après l'autre.

## Licence

MIT — voir [LICENSE](../LICENSE). Les licences de hash-wasm, des algorithmes qu'il contient et de Svelte se
trouvent dans `THIRD_PARTY_LICENSES.txt`, écrit lors de la compilation ; les mentions de licence des algorithmes
figurent aussi dans [`licenses/hash-wasm-algorithms.txt`](../licenses/hash-wasm-algorithms.txt).
L’icône en haut de la page : CC BY-SA 4.0 – voir [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
