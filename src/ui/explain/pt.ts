// The algorithms explained, in Portuguese (Portugal) — the keys and the placeholders follow en.ts.

import type { Explanation } from "./en";

export const pt: Explanation = {
    labels: {
        list: "Algoritmos",
        kindOf: "{kind} · {bits} · família {family}",
        useIt: "Usar no cálculo",
        structure: "Estrutura",
        block: "Bloco",
        blockValue: "{bits} bits ({bytes} bytes)",
        byteAtATime: "Um byte de cada vez",
        rounds: "Rondas",
        roundsValue: "{rounds}",
        roundsSteps: "{rounds} rondas × {steps} passos",
        state: "Estado",
        stateValue: "{words} palavras de {bits} bits",
        rateCapacity: "Taxa · capacidade",
        rateCapacityValue: "{rate} bits · {capacity} bits",
        polynomial: "Polinómio",
        init: "Valor inicial",
        bitOrder: "Ordem dos bits",
        reflected: "Menos significativo primeiro (refletida)",
        notReflected: "Mais significativo primeiro",
        xorout: "XOR final",
        published: "Publicação",
        year: "{year}",
        by: "Autoria",
        standard: "Especificação",
        howItWorks: "Como se calcula",
        security: "Segurança",
        uses: "Onde se usa",
        family: "Da mesma família",
    },
    overview: {
        title: "O que é um hash",
        intro: [
            "Uma função de hash recebe uma entrada de qualquer comprimento e devolve um valor que tem sempre o mesmo comprimento. A mesma entrada dá sempre o mesmo valor, e uma entrada que difira num único bit dá um valor completamente diferente.",
            "É por isso que um valor de hash funciona como a impressão digital de um ficheiro. Se o valor de um ficheiro transferido for igual ao valor indicado na página de transferência, o ficheiro não foi alterado pelo caminho.",
            "Não é possível recuperar a entrada a partir do valor de hash. Um hash não é cifragem.",
        ],
        kindsTitle: "Três tipos",
        kinds: {
            cryptographic:
                "Ninguém deve conseguir criar de propósito outra entrada com o mesmo valor. Usam-se em assinaturas, em certificados e na verificação de ficheiros.",
            checksum:
                "Detetam rapidamente erros que acontecem por acidente na transmissão ou no armazenamento. Não protegem contra quem altera os dados de propósito.",
            fast: "Usam-se onde a velocidade conta — tabelas de hash, deteção de duplicados, chaves de cache. Não são criptograficamente seguros.",
        },
        adviceTitle: "Qual escolher",
        advice: {
            download: {
                title: "Verificar um ficheiro transferido",
                text: "Escolha o algoritmo que a página indica. Se não indicar nenhum:",
            },
            new: { title: "Registar um valor novo", text: "Muito usados e seguros atualmente:" },
            errors: { title: "Detetar apenas erros acidentais", text: "O mesmo valor que o zip e o PNG usam:" },
            fast: {
                title: "Comparar muitos ficheiros rapidamente",
                text: "Não servem para segurança, mas são muito rápidos:",
            },
            avoid: {
                title: "A evitar",
                text: "Já foram criadas colisões reais. Use-os apenas para comparar com valores antigos:",
            },
            passwords: {
                title: "Guardar palavras-passe",
                text: "Nenhum destes serve para isso. Use um hash de palavras-passe propositadamente lento, como o bcrypt, o scrypt ou o Argon2.",
            },
        },
    },
    structures: {
        iterated: {
            name: "Compressão iterada + soma de verificação",
            caption:
                "Os blocos entram na função de compressão f um após o outro e, no fim, entra mais um bloco: uma soma de verificação de toda a entrada.",
        },
        "merkle-damgard": {
            name: "Merkle–Damgård",
            caption:
                "Os blocos entram na função de compressão f um após o outro. A função f recebe o estado atual e um bloco e devolve o novo estado. O último bloco contém o comprimento da entrada.",
        },
        haifa: {
            name: "HAIFA (Merkle–Damgård com um contador)",
            caption:
                "A função f recebe também t, o número de bytes processados até ao momento, e o último bloco é marcado como o último. O comprimento não é escrito à parte.",
        },
        sponge: {
            name: "Esponja",
            caption:
                "Cada bloco é combinado por XOR com a parte da frente r (a taxa) do estado, que é depois misturado pela permutação f (absorção). Depois do último bloco, o valor é lido de r (espremedura, ou squeezing). A entrada nunca toca diretamente na parte de trás c (a capacidade).",
        },
        tree: {
            name: "Árvore",
            caption:
                "Cada segmento de 1 KiB é comprimido separadamente, e os valores são combinados aos pares, subindo de nível em nível até restar apenas um. Os segmentos podem ser calculados em simultâneo.",
        },
        crc: {
            name: "Divisão polinomial",
            caption:
                "Os bits da entrada são deslocados para dentro de um registo; sempre que o bit que sai é 1, aplica-se um XOR com o polinómio. O resto que fica no fim é o valor.",
        },
        sums: {
            name: "Duas somas",
            caption:
                "Em A somam-se os bytes e em B somam-se os sucessivos valores de A (cada soma módulo 65521). O valor é B seguido de A.",
        },
        lanes: {
            name: "Pistas",
            caption:
                "A entrada é cortada em faixas, distribuídas por vários acumuladores e misturadas por multiplicação e rotação. No fim, os acumuladores são reunidos e os bits são espalhados uniformemente.",
        },
    },
    families: {
        md2: {
            by: "Ronald Rivest (MIT)",
            summary: "Um dos primeiros hashes, feito para computadores de 8 bits; calcula tudo byte a byte.",
            steps: [
                {
                    title: "Preenchimento",
                    text: "Para que o comprimento seja múltiplo de 16 bytes, acrescentam-se n bytes de valor n, sendo n o número de bytes em falta (de 1 a 16).",
                },
                {
                    title: "Soma de verificação",
                    text: "Calcula-se uma soma de verificação de 16 bytes de toda a entrada, que é acrescentada como mais um bloco.",
                },
                {
                    title: "Mistura",
                    text: "O estado atual, de 16 bytes, e o bloco formam uma área de trabalho de 48 bytes e, durante 18 rondas, cada um dos seus bytes é substituído através de uma tabela de substituição de 256 bytes construída a partir dos dígitos de π.",
                },
                { title: "Saída", text: "Os primeiros 16 bytes do estado são o valor." },
            ],
            security:
                "Foram encontradas colisões na sua função de compressão e conhecem-se ataques de pré-imagem. O RFC 6149 classificou-o como histórico em 2011. Use-o apenas para comparar com valores antigos.",
            uses: "A cifragem de correio eletrónico PEM do início da década de 1990 e as assinaturas de certificados X.509 antigos.",
        },
        md4: {
            by: "Ronald Rivest (MIT)",
            summary:
                "Um hash feito para ser rápido em computadores de 32 bits; o MD5, o SHA-1 e o RIPEMD seguiram todos a sua forma.",
            steps: [
                {
                    title: "Preenchimento",
                    text: "Acrescenta-se um bit 1, depois zeros até o comprimento ficar a 64 bits de um múltiplo de 512 bits e, por fim, o comprimento original, em bits, escrito como um número de 64 bits em little-endian.",
                },
                { title: "Divisão em blocos", text: "A entrada é cortada em blocos de 512 bits (16 palavras)." },
                {
                    title: "Mistura",
                    text: "Um estado de 4 palavras (A, B, C, D) é misturado em 3 rondas × 16 passos. Cada ronda tem a sua própria função bit a bit (escolha, maioria, XOR); cada passo soma uma palavra do bloco e roda para a esquerda. A segunda e a terceira rondas somam também constantes obtidas de √2 e √3.",
                },
                { title: "Soma", text: "O estado misturado é somado ao estado anterior ao bloco." },
                { title: "Saída", text: "As 4 palavras, em little-endian: 16 bytes." },
            ],
            security:
                "Hans Dobbertin encontrou uma colisão em 1995; hoje as colisões são tão fáceis que se podem calcular à mão. O RFC 6150 classificou-o como histórico em 2011.",
            uses: "Hashes de palavras-passe NTLM do Windows, hashes de ficheiros do eDonkey e do eMule (ed2k).",
        },
        md5: {
            by: "Ronald Rivest (MIT)",
            summary: "Uma versão mais cuidadosa do MD4, durante muito tempo o hash mais usado.",
            steps: [
                {
                    title: "Preenchimento",
                    text: "Como no MD4 — um bit 1, zeros e o comprimento original em 64 bits, little-endian.",
                },
                { title: "Divisão em blocos", text: "A entrada é cortada em blocos de 512 bits (16 palavras)." },
                {
                    title: "Mistura",
                    text: "Um estado de 4 palavras é misturado em 4 rondas × 16 passos. Cada passo soma uma função bit a bit (F, G, H, I), uma palavra do bloco e uma constante obtida da função seno, ⌊|sin i| × 2³²⌋, roda e soma a palavra vizinha.",
                },
                { title: "Soma", text: "O estado misturado é somado ao estado anterior ao bloco." },
                { title: "Saída", text: "As 4 palavras, em little-endian: 16 bytes." },
            ],
            security:
                "Wang Xiaoyun e outros publicaram colisões em 2004; hoje um computador comum cria uma em segundos ou minutos. Em 2008, investigadores usaram uma colisão de MD5 para criar um certificado falso de autoridade de certificação e, em 2012, o malware Flame falsificou uma assinatura da Microsoft da mesma forma. Continua a mostrar se um ficheiro foi danificado por acidente, mas não se alguém o alterou de propósito.",
            uses: "Somas de verificação em páginas de transferência, identificação de ficheiros em sistemas mais antigos, chaves de cache.",
        },
        sha1: {
            by: "Agência de Segurança Nacional dos EUA (NSA); norma do NIST",
            summary:
                "O hash de referência da segurança na Internet durante quase vinte anos, desde o final da década de 1990.",
            steps: [
                {
                    title: "Preenchimento",
                    text: "Um bit 1, zeros e depois o comprimento original em 64 bits, big-endian.",
                },
                { title: "Divisão em blocos", text: "A entrada é cortada em blocos de 512 bits (16 palavras)." },
                {
                    title: "Expansão",
                    text: "As 16 palavras são expandidas para 80 com XOR e uma rotação de 1 bit. Essa única rotação é a diferença em relação ao SHA-0, o seu antecessor.",
                },
                {
                    title: "Mistura",
                    text: "Um estado de 5 palavras (A–E) é misturado em 80 passos. A função bit a bit e a constante mudam a cada 20 passos.",
                },
                { title: "Soma", text: "O estado misturado é somado ao estado anterior ao bloco." },
                { title: "Saída", text: "As 5 palavras, em big-endian: 20 bytes." },
            ],
            security:
                "A Google e o CWI publicaram uma colisão real (dois PDF com conteúdos diferentes) em 2017, e em 2020 seguiu-se uma colisão com prefixos escolhidos livremente. O NIST vai descontinuar o SHA-1 por completo até 2030.",
            uses: "IDs de commits do Git (SHA-1 com deteção de colisões), hashes de peças do BitTorrent v1, certificados antigos.",
        },
        sha2: {
            by: "Agência de Segurança Nacional dos EUA (NSA); norma do NIST",
            summary:
                "A família de hashes criptográficos mais usada atualmente, em duas formas: a do SHA-256, com palavras de 32 bits, e a do SHA-512, com palavras de 64 bits.",
            steps: [
                {
                    title: "Preenchimento",
                    text: "Um bit 1, zeros e depois o comprimento original em big-endian (64 bits na forma do SHA-256, 128 bits na do SHA-512).",
                },
                {
                    title: "Divisão em blocos",
                    text: "Blocos de 512 bits na forma do SHA-256 e de 1024 bits na do SHA-512 — 16 palavras em ambos os casos.",
                },
                {
                    title: "Expansão",
                    text: "As 16 palavras são expandidas para 64 (80 na forma do SHA-512) com rotações, deslocamentos e XOR.",
                },
                {
                    title: "Mistura",
                    text: "Um estado de 8 palavras (a–h) é misturado ronda a ronda, somando as funções de escolha (Ch) e de maioria (Maj), o XOR de três rotações (Σ), uma palavra do bloco e uma constante de ronda obtida das raízes cúbicas dos primeiros números primos.",
                },
                { title: "Soma", text: "O estado misturado é somado ao estado anterior ao bloco." },
                {
                    title: "Saída",
                    text: "As 8 palavras, em big-endian; as versões mais curtas ficam só com o início.",
                },
            ],
            security:
                "Não se conhece nenhum ataque prático. Mas, conhecendo apenas um valor, é possível calcular o valor da mesma entrada com mais dados acrescentados no fim (extensão de comprimento), pelo que não se deve autenticar colocando um segredo antes da entrada — use HMAC. O SHA-384, o SHA-512/224 e o SHA-512/256, que descartam grande parte do valor, resistem a este ataque.",
            uses: "Verificação de transferências, certificados TLS e assinatura de código, Bitcoin (SHA-256 duas vezes), pacotes de Linux, o novo formato de repositório do Git.",
        },
        sha3: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche (equipa do Keccak)",
            summary:
                "O Keccak, escolhido no concurso do NIST em 2012, transformado em norma. A sua construção é totalmente diferente da do SHA-2, pelo que um problema descoberto no SHA-2 não o abalaria também.",
            steps: [
                {
                    title: "Preenchimento",
                    text: "Acrescentam-se bits de separação (01 no SHA-3, 1111 no SHAKE) e depois 1, zeros e 1, até se chegar a um múltiplo da taxa r.",
                },
                {
                    title: "Absorção",
                    text: "Cada bloco (r bits) é combinado por XOR com a parte da frente de um estado de 1600 bits (5 × 5 pistas, ou lanes, de 64 bits), que a permutação Keccak-f depois mistura.",
                },
                {
                    title: "Keccak-f",
                    text: "24 rondas de cinco passos cada — θ (espalha a paridade das colunas), ρ (roda as pistas), π (muda as pistas de lugar), χ (o único passo não linear) e ι (uma constante de ronda).",
                },
                {
                    title: "Espremedura",
                    text: "O valor é lido da parte da frente do estado. Se for preciso mais, o estado é misturado de novo e lê-se mais — é assim que o SHAKE produz o comprimento que for pedido.",
                },
            ],
            security:
                "Não se conhece nenhum ataque prático. A parte de trás do estado, c, nunca sai, pelo que a extensão de comprimento também não funciona.",
            uses: "As normas pós-quânticas ML-KEM e ML-DSA (que usam SHAKE e SHA-3), protocolos e hardware novos.",
        },
        keccak: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche (equipa do Keccak)",
            summary:
                "O Keccak original, apresentado ao concurso do SHA-3. Difere do SHA-3 num único byte do preenchimento.",
            steps: [
                {
                    title: "Preenchimento",
                    text: "Sem bits de separação — apenas 1, zeros e 1 (em bytes, 0x01 … 0x80). Já o SHA-3 começa com 0x06.",
                },
                {
                    title: "Absorção, mistura, espremedura",
                    text: "Exatamente como no SHA-3 — um estado de 1600 bits, 24 rondas da permutação Keccak-f.",
                },
            ],
            security: "A mesma do SHA-3. Não se conhece nenhum ataque prático.",
            uses: "Ethereum — os endereços, os hashes de transações e o keccak256 dos contratos inteligentes são Keccak-256, e não SHA3-256. É por isso que os valores são diferentes.",
        },
        blake2: {
            by: "Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn · Christian Winnerlein",
            summary:
                "O BLAKE, finalista do concurso do SHA-3, tornado mais rápido: tão seguro como o SHA-2 e mais rápido do que o MD5.",
            steps: [
                {
                    title: "Valor inicial",
                    text: "O valor inicial do SHA-2, combinado por XOR com um bloco de parâmetros (o comprimento da saída, o comprimento da chave, etc.).",
                },
                {
                    title: "Divisão em blocos",
                    text: "128 bytes no BLAKE2b, 64 bytes no BLAKE2s. O último bloco é preenchido com zeros; o comprimento não é escrito.",
                },
                {
                    title: "Preparação",
                    text: "As 8 palavras do estado e as 8 do valor inicial formam uma área de trabalho de 16 palavras, combinada por XOR com t, o número de bytes processados até ao momento, e — no último bloco — com uma marca de que é o último.",
                },
                {
                    title: "Mistura",
                    text: "Cada ronda executa a função G (somas, rotações e XOR vindos da cifra de fluxo ChaCha) 4 vezes nas colunas e 4 vezes nas diagonais. As palavras do bloco entram numa ordem fixa para cada ronda.",
                },
                {
                    title: "Saída",
                    text: "As duas metades da área de trabalho são combinadas por XOR com o estado, que no fim é escrito em little-endian.",
                },
            ],
            security:
                "Não se conhece nenhum ataque prático. Um modo que recebe diretamente uma chave permite usá-lo como MAC sem HMAC (aqui é calculado como HMAC, tal como os outros).",
            uses: "Dentro do hash de palavras-passe Argon2, na VPN WireGuard (BLAKE2s), como hash predefinido da libsodium.",
        },
        blake3: {
            by: "Jack O'Connor · Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn",
            summary:
                "O BLAKE2s transformado numa árvore, para que, quanto mais longa for a entrada, maior seja a parte calculada em simultâneo em vários núcleos e com SIMD.",
            steps: [
                {
                    title: "Segmentos",
                    text: "A entrada é cortada em segmentos (chunks) de 1 KiB; os 16 blocos de 64 bytes de cada segmento são comprimidos um após o outro.",
                },
                {
                    title: "Compressão",
                    text: "A função de compressão do BLAKE2s reduzida a 7 rondas, que recebe também o comprimento do bloco, o número do segmento e marcas de início e de fim.",
                },
                {
                    title: "Árvore",
                    text: "Os valores dos segmentos (8 palavras cada) são comprimidos aos pares em nós pais, subindo de nível em nível até restar apenas um.",
                },
                {
                    title: "Saída",
                    text: "O valor é lido do nó raiz. Continuando a ler com um contador crescente, obtém-se um valor tão longo quanto for preciso (256 bits aqui).",
                },
            ],
            security:
                "Não se conhece nenhum ataque prático. As rondas foram reduzidas a 7, mas os ataques conhecidos alcançam muito menos rondas do que isso.",
            uses: "Somas de verificação do OpenZFS, caches de compilação como o ccache, verificação rápida de ficheiros grandes.",
        },
        ripemd: {
            by: "Hans Dobbertin · Antoon Bosselaers · Bart Preneel (projeto europeu RIPE)",
            summary:
                "Um hash concebido de forma aberta por académicos europeus; divide o estado em duas linhas, misturadas em separado.",
            steps: [
                {
                    title: "Preenchimento",
                    text: "Como no MD4 — um bit 1, zeros e o comprimento original em 64 bits, little-endian.",
                },
                {
                    title: "Duas linhas",
                    text: "Para cada bloco, o estado é copiado para duas linhas, misturadas lado a lado com funções bit a bit, ordens de palavras e constantes diferentes.",
                },
                {
                    title: "Mistura",
                    text: "5 rondas × 16 passos em cada linha no RIPEMD-160 e no RIPEMD-320, 4 rondas × 16 passos no RIPEMD-256.",
                },
                {
                    title: "Junção",
                    text: "O RIPEMD-160 soma os resultados das duas linhas, de forma cruzada, num estado de 5 palavras.",
                },
                { title: "Saída", text: "O estado, em little-endian." },
            ],
            security:
                "Não se conhece nenhum ataque prático ao RIPEMD-160. Mas, com um valor de 160 bits, a sua margem contra colisões (cerca de 2⁸⁰ cálculos) é relativamente pequena para os padrões atuais.",
            uses: "Endereços de Bitcoin (o SHA-256 de uma chave pública passado pelo RIPEMD-160 — HASH160), versões mais antigas do OpenPGP.",
        },
        whirlpool: {
            by: "Vincent Rijmen (coautor do AES) · Paulo S. L. M. Barreto",
            summary: "Um hash construído sobre uma cifra de bloco de 512 bits semelhante ao AES.",
            steps: [
                {
                    title: "Preenchimento",
                    text: "Um bit 1, zeros e depois o comprimento original em 256 bits.",
                },
                { title: "Divisão em blocos", text: "A entrada é cortada em blocos de 512 bits." },
                {
                    title: "Cifragem",
                    text: "Cada bloco é cifrado com W, uma cifra de bloco de 512 bits, tendo como chave o estado atual.",
                },
                {
                    title: "W",
                    text: "10 rondas sobre uma matriz de 8 × 8 bytes — substituição de bytes, deslocamento de colunas, mistura de linhas, adição da chave.",
                },
                {
                    title: "Miyaguchi–Preneel",
                    text: "O texto cifrado é combinado por XOR com o bloco e com o estado atual para formar o novo estado.",
                },
                { title: "Saída", text: "O último estado: 64 bytes." },
            ],
            security: "Não se conhece nenhum ataque prático.",
            uses: "Derivação de chaves no VeraCrypt (uma das opções), sistemas que seguem a norma ISO/IEC.",
        },
        sm3: {
            by: "Administração Estatal de Criptografia da China (OSCCA)",
            summary:
                "O hash das normas de criptografia comercial da China; tem o tamanho do SHA-256 e uma construção muito parecida.",
            steps: [
                {
                    title: "Preenchimento",
                    text: "Como no SHA-256 — um bit 1, zeros e o comprimento original em 64 bits, big-endian.",
                },
                {
                    title: "Expansão",
                    text: "As 16 palavras são expandidas para 132 (68 + 64).",
                },
                {
                    title: "Mistura",
                    text: "Um estado de 8 palavras é misturado em 64 rondas. As primeiras 16 rondas e as últimas 48 têm funções bit a bit e constantes diferentes.",
                },
                {
                    title: "Junção",
                    text: "O estado misturado é combinado por XOR com o estado anterior ao bloco (o SHA-256 soma-o).",
                },
                { title: "Saída", text: "As 8 palavras, em big-endian: 32 bytes." },
            ],
            security: "Não se conhece nenhum ataque prático.",
            uses: "Criptografia comercial chinesa, como as assinaturas SM2 e o TLCP, pagamentos e certificados na China.",
        },
        crc: {
            by: "W. Wesley Peterson (1961) — o princípio da verificação cíclica de redundância",
            summary:
                "O resto da divisão da entrada, lida como um polinómio binário, por um polinómio fixo. A largura, o polinómio, o valor inicial, a ordem dos bits e o XOR final definem um modelo.",
            steps: [
                {
                    title: "Registo",
                    text: "Um registo com a largura do valor (16, 32 ou 64 bits) é preenchido com o valor inicial.",
                },
                {
                    title: "Entrada dos bits",
                    text: "Os bits da entrada são deslocados para dentro do registo, um de cada vez. Um modelo refletido começa pelo bit menos significativo de cada byte.",
                },
                {
                    title: "Divisão",
                    text: "Sempre que o bit que sai é 1, aplica-se um XOR com o polinómio — uma divisão binária sem transporte. Na prática, tabelas calculadas de antemão permitem tratar vários bytes de uma vez.",
                },
                {
                    title: "Saída",
                    text: "O resto que fica, combinado por XOR com o valor do XOR final.",
                },
            ],
            security:
                "Não oferece nenhuma segurança: conhecendo o polinómio, é fácil criar uma entrada com qualquer valor que se queira. Mas um CRC de n bits deteta todos os erros concentrados em n bits ou menos.",
            uses: "Deteção de erros em comunicações e no armazenamento.",
        },
        adler32: {
            by: "Mark Adler (zlib)",
            summary: "Uma soma de verificação feita para ser calculada mais depressa do que o CRC-32.",
            steps: [
                { title: "Início", text: "A começa em 1 e B em 0." },
                {
                    title: "Soma",
                    text: "Para cada byte, soma-se o byte a A e, depois, o novo valor de A a B, ambos módulo 65521 (o maior número primo abaixo de 2¹⁶).",
                },
                { title: "Saída", text: "B nos 16 bits superiores e A nos 16 inferiores: 32 bits." },
            ],
            security:
                "Não oferece nenhuma segurança. Com entradas curtas, os valores não se distribuem uniformemente, pelo que deteta menos erros do que o CRC-32. Em contrapartida, é muito rápido.",
            uses: "O formato zlib (o valor de verificação no fim de um fluxo), a base da soma de verificação deslizante (rolling checksum) do rsync.",
        },
        xxhash: {
            by: "Yann Collet (criador do LZ4 e do Zstandard)",
            summary: "Hashes não criptográficos feitos para serem quase tão rápidos como a leitura da memória.",
            steps: [
                {
                    title: "Faixas",
                    text: "A entrada é cortada em faixas (stripes) — 16 bytes no XXH32, 32 bytes no XXH64, 64 bytes no XXH3.",
                },
                {
                    title: "Pistas",
                    text: "Cada faixa é dividida em pistas (lanes), uma por acumulador, cada uma multiplicada por um número primo grande e rodada. As pistas nunca esperam umas pelas outras, pelo que o processador as calcula ao mesmo tempo.",
                },
                {
                    title: "Junção",
                    text: "Os acumuladores são rodados e somados; depois entram os bytes que sobram, insuficientes para formar uma faixa.",
                },
                {
                    title: "Difusão",
                    text: "Multiplicações, deslocamentos e XOR espalham os bits uniformemente (efeito avalanche).",
                },
            ],
            security:
                "Não são criptograficamente seguros: é possível criar de propósito entradas com o mesmo valor. O objetivo é ter poucas colisões acidentais a grande velocidade.",
            uses: "Verificação de tramas (frames) no LZ4 e no Zstandard, bases de dados (RocksDB), tabelas de hash e deteção de duplicados.",
        },
    },
    notes: {
        sha224: "O SHA-256 com outro valor inicial, mantendo apenas os primeiros 224 bits do valor.",
        sha256: "A forma base da família — palavras de 32 bits, blocos de 512 bits, 64 rondas.",
        sha384: "O SHA-512 com outro valor inicial, mantendo apenas os primeiros 384 bits do valor.",
        sha512: "Palavras de 64 bits, blocos de 1024 bits, 80 rondas. Em computadores de 64 bits, é em muitos casos mais rápido do que o SHA-256.",
        "sha512-224":
            "O SHA-512 calculado a partir de outro valor inicial, mantendo os primeiros 224 bits. O valor inicial obtém-se calculando o hash do texto «SHA-512/224».",
        "sha512-256":
            "Feito da mesma forma, mantendo os primeiros 256 bits. Tem o comprimento do SHA-256, mas é mais rápido em computadores de 64 bits e resiste à extensão de comprimento.",
        "sha3-224":
            "Um valor com o mesmo comprimento que o do SHA-224. Com uma capacidade de 448 bits, tem a maior taxa dos quatro.",
        "sha3-256": "Um valor com o mesmo comprimento que o do SHA-256 — o mais usado dos SHA-3.",
        "sha3-384": "Um valor com o mesmo comprimento que o do SHA-384.",
        "sha3-512":
            "Um valor com o mesmo comprimento que o do SHA-512. Com uma capacidade de 1024 bits, tem a menor taxa e é o mais lento.",
        shake128:
            "Uma saída com o comprimento que se escolher (uma XOF); aqui, 256 bits. A capacidade de 256 bits dá-lhe uma segurança de 128 bits.",
        shake256: "Aqui, 512 bits. A capacidade de 512 bits dá-lhe uma segurança de 256 bits.",
        keccak224: "Tem o tamanho do SHA3-224; só o preenchimento é diferente.",
        keccak256: "O keccak256 que o Ethereum usa. Tem o tamanho do SHA3-256; só o preenchimento é diferente.",
        keccak384: "Tem o tamanho do SHA3-384; só o preenchimento é diferente.",
        keccak512: "Tem o tamanho do SHA3-512; só o preenchimento é diferente.",
        blake2b512: "Para computadores de 64 bits — palavras de 64 bits, blocos de 128 bytes, 12 rondas.",
        blake2s256:
            "Para computadores de 32 bits e dispositivos pequenos — palavras de 32 bits, blocos de 64 bytes, 10 rondas.",
        ripemd160: "A forma base da família. As duas linhas são unidas de forma cruzada no fim, dando 160 bits.",
        ripemd256:
            "O RIPEMD-128 com o dobro da largura. As duas linhas não são unidas no fim; em vez disso, trocam uma palavra entre si depois de cada ronda. O valor é mais longo, mas os autores afirmam que a segurança é a mesma do RIPEMD-128.",
        ripemd320: "O RIPEMD-160 alargado da mesma forma. A segurança é a mesma do RIPEMD-160.",
        "crc16-arc": "Usado na comunicação bisync da IBM e nos formatos de arquivo ARC e LHA.",
        "crc16-ccitt-false":
            "«CCITT-FALSE» é uma alcunha muito difundida; o nome no catálogo de CRC é CRC-16/IBM-3740. Comum em sistemas embebidos e em equipamentos de comunicações.",
        "crc16-modbus": "Verificação de erros no Modbus RTU, um protocolo industrial.",
        "crc16-xmodem": "Transferências de ficheiros por XMODEM e ZMODEM.",
        crc32: "zip, gzip, PNG, Ethernet. É a isto que normalmente se chama «CRC32».",
        crc32c: "iSCSI, ext4, Btrfs. Os processadores Intel calculam-no diretamente com uma instrução SSE4.2.",
        "crc64-xz": "O valor de verificação do formato xz.",
        xxh32: "4 pistas de 32 bits, faixas de 16 bytes. A verificação de tramas do LZ4.",
        xxh64: "4 pistas de 64 bits, faixas de 32 bytes; mais rápido do que o XXH32 em computadores de 64 bits. A verificação de tramas do Zstandard.",
        "xxh3-64":
            "8 acumuladores de 64 bits e um segredo de 192 bytes, 64 bytes de cada vez. Muito rápido com SIMD, e rápido também com entradas curtas.",
        "xxh3-128":
            "A versão de 128 bits do XXH3 — quase nenhuma colisão acidental, mesmo entre milhares de milhões de valores.",
    },
};
