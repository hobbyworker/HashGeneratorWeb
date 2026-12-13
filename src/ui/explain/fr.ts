// The algorithms explained, in French — the keys and the placeholders follow en.ts.

import type { Explanation } from "./en";

export const fr: Explanation = {
    labels: {
        list: "Algorithmes",
        kindOf: "{kind} · {bits} · famille {family}",
        useIt: "Utiliser pour le calcul",
        structure: "Structure",
        block: "Bloc",
        blockValue: "{bits} bits ({bytes} octets)",
        byteAtATime: "Un octet à la fois",
        rounds: "Tours",
        roundsValue: "{rounds}",
        roundsSteps: "{rounds} tours × {steps} étapes",
        state: "État",
        stateValue: "{words} mots de {bits} bits",
        rateCapacity: "Taux · capacité",
        rateCapacityValue: "{rate} bits · {capacity} bits",
        polynomial: "Polynôme",
        init: "Valeur initiale",
        bitOrder: "Ordre des bits",
        reflected: "Bit de poids faible en premier (réfléchi)",
        notReflected: "Bit de poids fort en premier",
        xorout: "XOR final",
        published: "Publication",
        year: "{year}",
        by: "Conçu par",
        standard: "Spécifié dans",
        howItWorks: "Déroulement du calcul",
        security: "Sécurité",
        uses: "Utilisations",
        family: "Même famille",
    },
    overview: {
        title: "Ce qu'est un hachage",
        intro: [
            "Une fonction de hachage prend une entrée de longueur quelconque et donne toujours une valeur de même longueur. La même entrée donne toujours la même valeur, et une entrée qui diffère d'un seul bit en donne une tout autre.",
            "C'est pourquoi une valeur de hachage sert d'empreinte digitale à un fichier. Si la valeur d'un fichier téléchargé correspond à celle indiquée sur la page de téléchargement, le fichier n'a pas été modifié en chemin.",
            "On ne peut pas retrouver l'entrée à partir de sa valeur de hachage. Un hachage n'est pas un chiffrement.",
        ],
        kindsTitle: "Trois types",
        kinds: {
            cryptographic:
                "Personne ne doit pouvoir fabriquer volontairement une autre entrée ayant la même valeur. Ils servent aux signatures, aux certificats et à la vérification de fichiers.",
            checksum:
                "Elles détectent rapidement les erreurs survenues par accident pendant le transfert ou le stockage. Elles n'arrêtent pas quelqu'un qui modifie les données volontairement.",
            fast: "Ils servent là où la vitesse compte\u00a0: tables de hachage, recherche de doublons, clés de cache. Ils ne sont pas sûrs sur le plan cryptographique.",
        },
        adviceTitle: "Lequel choisir",
        advice: {
            download: {
                title: "Vérifier un fichier téléchargé",
                text: "Choisissez l'algorithme indiqué sur la page. Si elle n'en indique aucun\u00a0:",
            },
            new: { title: "Consigner une nouvelle valeur", text: "Largement utilisés et sûrs aujourd'hui\u00a0:" },
            errors: {
                title: "Détecter seulement les erreurs accidentelles",
                text: "La même valeur que zip et PNG\u00a0:",
            },
            fast: {
                title: "Comparer rapidement de nombreux fichiers",
                text: "Pas pour la sécurité, mais très rapide\u00a0:",
            },
            avoid: {
                title: "À éviter",
                text: "Des collisions ont réellement été produites. Ne les utilisez que pour comparer avec d'anciennes valeurs\u00a0:",
            },
            passwords: {
                title: "Stocker des mots de passe",
                text: "Aucun de ces algorithmes ne convient. Utilisez une fonction de hachage de mots de passe volontairement lente, comme bcrypt, scrypt ou Argon2.",
            },
        },
    },
    structures: {
        iterated: {
            name: "Compression itérée + somme de contrôle",
            caption:
                "Les blocs passent l'un après l'autre dans la fonction de compression f, puis vient un bloc de plus\u00a0: une somme de contrôle de toute l'entrée.",
        },
        "merkle-damgard": {
            name: "Merkle–Damgård",
            caption:
                "Les blocs passent l'un après l'autre dans la fonction de compression f. La fonction f prend l'état courant et un bloc, et donne le nouvel état. Le dernier bloc contient la longueur de l'entrée.",
        },
        haifa: {
            name: "HAIFA (Merkle–Damgård avec un compteur)",
            caption:
                "La fonction f reçoit aussi t, le nombre d'octets traités jusque-là, et le dernier bloc est marqué comme tel. La longueur n'est pas écrite à part.",
        },
        sponge: {
            name: "Éponge",
            caption:
                "Chaque bloc est combiné par XOR avec la partie avant r de l'état (le taux, «\u00a0rate\u00a0»), puis l'état est mélangé par la permutation f (absorption). Après le dernier bloc, la valeur est lue dans r (essorage). L'entrée ne touche jamais directement la partie arrière c (la capacité).",
        },
        tree: {
            name: "Arbre",
            caption:
                "Chaque morceau de 1 Kio est compressé séparément, puis les valeurs sont combinées deux à deux, niveau après niveau, jusqu'à ce qu'il n'en reste qu'une. Les morceaux peuvent être calculés en même temps.",
        },
        crc: {
            name: "Division polynomiale",
            caption:
                "Les bits de l'entrée sont insérés par décalage dans un registre\u00a0; chaque fois que le bit qui en sort vaut 1, le polynôme est appliqué par XOR. Le reste obtenu à la fin est la valeur.",
        },
        sums: {
            name: "Deux sommes",
            caption:
                "A additionne les octets et B additionne les valeurs successives de A (chacun modulo 65521). La valeur est B suivi de A.",
        },
        lanes: {
            name: "Voies",
            caption:
                "L'entrée est découpée en bandes, réparties entre plusieurs accumulateurs et mélangées par multiplication et rotation. À la fin, les accumulateurs sont combinés et les bits répartis uniformément.",
        },
    },
    families: {
        md2: {
            by: "Ronald Rivest (MIT)",
            summary:
                "Un des premiers hachages, conçu pour les ordinateurs 8 bits\u00a0; il calcule tout octet par octet.",
            steps: [
                {
                    title: "Remplissage",
                    text: "Pour que la longueur soit un multiple de 16 octets, on ajoute n octets de valeur n, où n est le nombre d'octets manquants (de 1 à 16).",
                },
                {
                    title: "Somme de contrôle",
                    text: "Une somme de contrôle de 16 octets est calculée sur toute l'entrée et ajoutée comme un bloc de plus.",
                },
                {
                    title: "Mélange",
                    text: "L'état courant de 16 octets et le bloc forment une zone de travail de 48 octets\u00a0; pendant 18 tours, chacun de ses octets est remplacé au moyen d'une table de substitution de 256 octets construite à partir des chiffres de π.",
                },
                { title: "Sortie", text: "Les 16 premiers octets de l'état forment la valeur." },
            ],
            security:
                "Des collisions ont été trouvées dans sa fonction de compression, et des attaques de préimage sont connues. La RFC 6149 l'a reclassé «\u00a0historique\u00a0» en 2011. Ne l'utilisez que pour comparer avec d'anciennes valeurs.",
            uses: "Le chiffrement du courrier PEM du début des années 1990 et les signatures d'anciens certificats X.509.",
        },
        md4: {
            by: "Ronald Rivest (MIT)",
            summary:
                "Un hachage conçu pour être rapide sur les ordinateurs 32 bits\u00a0; MD5, SHA-1 et RIPEMD en ont tous repris la forme.",
            steps: [
                {
                    title: "Remplissage",
                    text: "On ajoute un bit 1, puis des 0 jusqu'à ce qu'il manque 64 bits pour atteindre un multiple de 512 bits, puis la longueur d'origine en bits, sur 64 bits, en little-endian.",
                },
                { title: "Découpage en blocs", text: "L'entrée est découpée en blocs de 512 bits (16 mots)." },
                {
                    title: "Mélange",
                    text: "Un état de 4 mots (A, B, C, D) est mélangé en 3 tours × 16 étapes. Chaque tour a sa propre fonction bit à bit (choix, majorité, XOR)\u00a0; chaque étape ajoute un mot du bloc et effectue une rotation vers la gauche. Les deuxième et troisième tours ajoutent aussi des constantes tirées de √2 et √3.",
                },
                { title: "Addition", text: "L'état mélangé est additionné à l'état précédant le bloc." },
                { title: "Sortie", text: "Les 4 mots, en little-endian\u00a0: 16 octets." },
            ],
            security:
                "Hans Dobbertin a trouvé une collision en 1995\u00a0; les collisions sont aujourd'hui assez faciles à produire pour être calculées à la main. La RFC 6150 l'a reclassé «\u00a0historique\u00a0» en 2011.",
            uses: "Les hachages de mots de passe NTLM de Windows, les hachages de fichiers d'eDonkey et d'eMule (ed2k).",
        },
        md5: {
            by: "Ronald Rivest (MIT)",
            summary: "Une version plus prudente de MD4, longtemps le hachage le plus utilisé.",
            steps: [
                {
                    title: "Remplissage",
                    text: "Comme dans MD4\u00a0: un bit 1, des 0, puis la longueur d'origine sur 64 bits, en little-endian.",
                },
                { title: "Découpage en blocs", text: "L'entrée est découpée en blocs de 512 bits (16 mots)." },
                {
                    title: "Mélange",
                    text: "Un état de 4 mots est mélangé en 4 tours × 16 étapes. Chaque étape ajoute une fonction bit à bit (F, G, H, I), un mot du bloc et une constante tirée de la fonction sinus, ⌊|sin i| × 2³²⌋, effectue une rotation, puis ajoute le mot voisin.",
                },
                { title: "Addition", text: "L'état mélangé est additionné à l'état précédant le bloc." },
                { title: "Sortie", text: "Les 4 mots, en little-endian\u00a0: 16 octets." },
            ],
            security:
                "Wang Xiaoyun et d'autres chercheurs ont publié des collisions en 2004\u00a0; un ordinateur ordinaire en produit aujourd'hui une en quelques secondes ou quelques minutes. En 2008, des chercheurs ont utilisé une collision MD5 pour fabriquer un faux certificat d'autorité de certification, et en 2012 le logiciel malveillant Flame a contrefait une signature de Microsoft de la même manière. MD5 permet encore de voir si un fichier a été endommagé par accident, mais pas si quelqu'un l'a modifié volontairement.",
            uses: "Les sommes de contrôle des pages de téléchargement, l'identification de fichiers dans d'anciens systèmes, les clés de cache.",
        },
        sha1: {
            by: "Agence nationale de la sécurité des États-Unis (NSA)\u00a0; norme du NIST",
            summary:
                "Le hachage standard de la sécurité sur Internet pendant près de vingt ans, à partir de la fin des années 1990.",
            steps: [
                {
                    title: "Remplissage",
                    text: "Un bit 1, des 0, puis la longueur d'origine sur 64 bits, en big-endian.",
                },
                { title: "Découpage en blocs", text: "L'entrée est découpée en blocs de 512 bits (16 mots)." },
                {
                    title: "Expansion",
                    text: "Les 16 mots sont étendus à 80 par des XOR et une rotation de 1 bit. Cette seule rotation fait la différence avec SHA-0, son prédécesseur.",
                },
                {
                    title: "Mélange",
                    text: "Un état de 5 mots (A–E) est mélangé en 80 étapes. La fonction bit à bit et la constante changent toutes les 20 étapes.",
                },
                { title: "Addition", text: "L'état mélangé est additionné à l'état précédant le bloc." },
                { title: "Sortie", text: "Les 5 mots, en big-endian\u00a0: 20 octets." },
            ],
            security:
                "Google et le CWI ont publié une collision réelle (deux PDF au contenu différent) en 2017, suivie en 2020 d'une collision à préfixes librement choisis. Le NIST retirera complètement SHA-1 d'ici 2030.",
            uses: "Les identifiants de commit de Git (SHA-1 complété par une détection de collisions), les hachages de pièces de BitTorrent v1, d'anciens certificats.",
        },
        sha2: {
            by: "Agence nationale de la sécurité des États-Unis (NSA)\u00a0; norme du NIST",
            summary:
                "La famille de hachages cryptographiques la plus utilisée aujourd'hui, sous deux formes\u00a0: celle de SHA-256, avec des mots de 32 bits, et celle de SHA-512, avec des mots de 64 bits.",
            steps: [
                {
                    title: "Remplissage",
                    text: "Un bit 1, des 0, puis la longueur d'origine, en big-endian (sur 64 bits dans la forme de SHA-256, sur 128 bits dans celle de SHA-512).",
                },
                {
                    title: "Découpage en blocs",
                    text: "Des blocs de 512 bits dans la forme de SHA-256, de 1024 bits dans celle de SHA-512\u00a0: 16 mots dans les deux cas.",
                },
                {
                    title: "Expansion",
                    text: "Les 16 mots sont étendus à 64 (80 dans la forme de SHA-512) par des rotations, des décalages et des XOR.",
                },
                {
                    title: "Mélange",
                    text: "Un état de 8 mots (a–h) est mélangé tour après tour, en ajoutant les fonctions de choix (Ch) et de majorité (Maj), des XOR de trois rotations (Σ), un mot du bloc et une constante de tour tirée des racines cubiques des premiers nombres premiers.",
                },
                { title: "Addition", text: "L'état mélangé est additionné à l'état précédant le bloc." },
                {
                    title: "Sortie",
                    text: "Les 8 mots, en big-endian\u00a0; les versions plus courtes n'en gardent que le début.",
                },
            ],
            security:
                "Aucune attaque pratique n'est connue. Mais à partir de la seule valeur, on peut calculer celle de la même entrée suivie de données supplémentaires (extension de longueur)\u00a0; il ne faut donc pas authentifier un message en plaçant un secret devant l'entrée — utilisez HMAC. SHA-384, SHA-512/224 et SHA-512/256, qui retranchent une grande partie de la valeur, résistent à cette attaque.",
            uses: "La vérification de téléchargements, les certificats TLS et la signature de code, Bitcoin (SHA-256 appliqué deux fois), les paquets Linux, le nouveau format de dépôt de Git.",
        },
        sha3: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche (l'équipe Keccak)",
            summary:
                "Keccak, retenu en 2012 à l'issue du concours du NIST, puis devenu une norme. Il est construit tout autrement que SHA-2, de sorte qu'un problème découvert dans SHA-2 ne l'ébranlerait pas à son tour.",
            steps: [
                {
                    title: "Remplissage",
                    text: "On ajoute des bits de séparation (01 pour SHA-3, 1111 pour SHAKE), puis un 1, des 0 et un 1 jusqu'à un multiple du taux r.",
                },
                {
                    title: "Absorption",
                    text: "Chaque bloc (r bits) est combiné par XOR avec la partie avant d'un état de 1600 bits (5 × 5 voies de 64 bits, les «\u00a0lanes\u00a0»), que la permutation Keccak-f mélange ensuite.",
                },
                {
                    title: "Keccak-f",
                    text: "24 tours de cinq étapes chacun\u00a0: θ (diffuse la parité des colonnes), ρ (fait tourner les voies), π (déplace les voies), χ (la seule étape non linéaire) et ι (une constante de tour).",
                },
                {
                    title: "Essorage",
                    text: "La valeur est lue dans la partie avant de l'état. S'il en faut davantage, l'état est mélangé de nouveau et la lecture continue\u00a0: c'est ainsi que SHAKE fournit une sortie aussi longue que demandé.",
                },
            ],
            security:
                "Aucune attaque pratique n'est connue. La partie arrière de l'état, c, ne sort jamais\u00a0; l'extension de longueur ne fonctionne donc pas non plus.",
            uses: "Les normes post-quantiques ML-KEM et ML-DSA (qui utilisent SHAKE et SHA-3), les nouveaux protocoles et le matériel récent.",
        },
        keccak: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche (l'équipe Keccak)",
            summary:
                "Le Keccak d'origine, tel qu'il a été soumis au concours SHA-3. Il diffère de SHA-3 par un octet du remplissage.",
            steps: [
                {
                    title: "Remplissage",
                    text: "Pas de bits de séparation\u00a0: seulement un 1, des 0 et un 1 (en octets, 0x01 … 0x80). SHA-3, lui, commence par 0x06.",
                },
                {
                    title: "Absorption, mélange, essorage",
                    text: "Exactement comme dans SHA-3\u00a0: un état de 1600 bits, 24 tours de la permutation Keccak-f.",
                },
            ],
            security: "La même que celle de SHA-3. Aucune attaque pratique n'est connue.",
            uses: "Ethereum\u00a0: les adresses, les hachages de transactions et la fonction keccak256 des contrats intelligents sont du Keccak-256, et non du SHA3-256. C'est pourquoi leurs valeurs diffèrent.",
        },
        blake2: {
            by: "Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn · Christian Winnerlein",
            summary:
                "BLAKE, finaliste du concours SHA-3, rendu plus rapide\u00a0: aussi sûr que SHA-2 et plus rapide que MD5.",
            steps: [
                {
                    title: "Valeur initiale",
                    text: "La valeur initiale de SHA-2, combinée par XOR avec un bloc de paramètres (la longueur de la sortie, la longueur de la clé, etc.).",
                },
                {
                    title: "Découpage en blocs",
                    text: "128 octets pour BLAKE2b, 64 octets pour BLAKE2s. Le dernier bloc est complété par des 0\u00a0; aucune longueur n'est écrite.",
                },
                {
                    title: "Préparation",
                    text: "Les 8 mots de l'état et les 8 de la valeur initiale forment une zone de travail de 16 mots, combinée par XOR avec t, le nombre d'octets traités jusque-là, et — pour le dernier bloc — avec une marque indiquant que c'est le dernier.",
                },
                {
                    title: "Mélange",
                    text: "Chaque tour applique la fonction G (des additions, des rotations et des XOR repris du chiffrement de flux ChaCha) 4 fois sur les colonnes et 4 fois sur les diagonales. Les mots du bloc y entrent dans un ordre fixé pour chaque tour.",
                },
                {
                    title: "Sortie",
                    text: "Les deux moitiés de la zone de travail sont combinées par XOR avec l'état, qui est écrit en little-endian à la fin.",
                },
            ],
            security:
                "Aucune attaque pratique n'est connue. Un mode qui prend directement une clé en fait un MAC sans passer par HMAC (ici, il est calculé en HMAC, comme les autres).",
            uses: "À l'intérieur de la fonction de hachage de mots de passe Argon2, dans le VPN WireGuard (BLAKE2s), comme hachage par défaut de libsodium.",
        },
        blake3: {
            by: "Jack O'Connor · Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn",
            summary:
                "BLAKE2s transformé en arbre\u00a0: plus l'entrée est longue, plus grande est la part calculée simultanément sur plusieurs cœurs et avec SIMD.",
            steps: [
                {
                    title: "Morceaux",
                    text: "L'entrée est découpée en morceaux («\u00a0chunks\u00a0») de 1 Kio\u00a0; les 16 blocs de 64 octets de chaque morceau sont compressés l'un après l'autre.",
                },
                {
                    title: "Compression",
                    text: "La fonction de compression de BLAKE2s réduite à 7 tours, qui reçoit en plus la longueur du bloc, le numéro du morceau et des marques de début et de fin.",
                },
                {
                    title: "Arbre",
                    text: "Les valeurs des morceaux (8 mots chacune) sont compressées deux à deux en nœuds parents, niveau après niveau, jusqu'à ce qu'il n'en reste qu'un.",
                },
                {
                    title: "Sortie",
                    text: "La valeur est lue dans le nœud racine. En poursuivant la lecture avec un compteur croissant, on obtient une valeur aussi longue que nécessaire (256 bits ici).",
                },
            ],
            security:
                "Aucune attaque pratique n'est connue. Le nombre de tours a été réduit à 7, mais les attaques connues atteignent bien moins de tours.",
            uses: "Les sommes de contrôle d'OpenZFS, les caches de compilation comme ccache, la vérification rapide de gros fichiers.",
        },
        ripemd: {
            by: "Hans Dobbertin · Antoon Bosselaers · Bart Preneel (le projet européen RIPE)",
            summary:
                "Un hachage conçu ouvertement par des universitaires européens\u00a0; il sépare l'état en deux branches mélangées chacune de son côté.",
            steps: [
                {
                    title: "Remplissage",
                    text: "Comme dans MD4\u00a0: un bit 1, des 0, puis la longueur d'origine sur 64 bits, en little-endian.",
                },
                {
                    title: "Deux branches",
                    text: "Pour chaque bloc, l'état est copié dans deux branches, mélangées côte à côte avec des fonctions bit à bit, des ordres de mots et des constantes différents.",
                },
                {
                    title: "Mélange",
                    text: "5 tours × 16 étapes sur chaque branche pour RIPEMD-160 et RIPEMD-320, 4 tours × 16 étapes pour RIPEMD-256.",
                },
                {
                    title: "Combinaison",
                    text: "RIPEMD-160 additionne en croisé les résultats des deux branches pour former un état de 5 mots.",
                },
                { title: "Sortie", text: "L'état, en little-endian." },
            ],
            security:
                "Aucune attaque pratique contre RIPEMD-160 n'est connue. Mais avec une valeur de 160 bits, sa marge face aux collisions (environ 2⁸⁰ calculs) est plutôt faible au regard des exigences actuelles.",
            uses: "Les adresses Bitcoin (le SHA-256 d'une clé publique passé dans RIPEMD-160\u00a0: HASH160), les anciennes versions d'OpenPGP.",
        },
        whirlpool: {
            by: "Vincent Rijmen (coauteur d'AES) · Paulo S. L. M. Barreto",
            summary: "Un hachage construit sur un chiffrement par bloc de 512 bits qui ressemble à AES.",
            steps: [
                {
                    title: "Remplissage",
                    text: "Un bit 1, des 0, puis la longueur d'origine sur 256 bits.",
                },
                { title: "Découpage en blocs", text: "L'entrée est découpée en blocs de 512 bits." },
                {
                    title: "Chiffrement",
                    text: "Chaque bloc est chiffré avec W, un chiffrement par bloc de 512 bits, l'état courant servant de clé.",
                },
                {
                    title: "W",
                    text: "10 tours sur une matrice de 8 × 8 octets\u00a0: substitution des octets, décalage des colonnes, mélange des lignes, ajout de la clé.",
                },
                {
                    title: "Miyaguchi–Preneel",
                    text: "Le texte chiffré est combiné par XOR avec le bloc et l'état courant pour donner le nouvel état.",
                },
                { title: "Sortie", text: "Le dernier état\u00a0: 64 octets." },
            ],
            security: "Aucune attaque pratique n'est connue.",
            uses: "La dérivation de clés dans VeraCrypt (l'un des choix proposés), les systèmes qui suivent la norme ISO/IEC.",
        },
        sm3: {
            by: "Administration d'État de la cryptographie de Chine (OSCCA)",
            summary:
                "Le hachage des normes chinoises de cryptographie commerciale\u00a0; il a la taille de SHA-256 et une construction très proche.",
            steps: [
                {
                    title: "Remplissage",
                    text: "Comme dans SHA-256\u00a0: un bit 1, des 0, puis la longueur d'origine sur 64 bits, en big-endian.",
                },
                {
                    title: "Expansion",
                    text: "Les 16 mots sont étendus à 132 (68 + 64).",
                },
                {
                    title: "Mélange",
                    text: "Un état de 8 mots est mélangé en 64 tours. Les 16 premiers tours et les 48 derniers n'ont pas les mêmes fonctions bit à bit ni les mêmes constantes.",
                },
                {
                    title: "Combinaison",
                    text: "L'état mélangé est combiné par XOR avec l'état précédant le bloc (SHA-256 l'additionne).",
                },
                { title: "Sortie", text: "Les 8 mots, en big-endian\u00a0: 32 octets." },
            ],
            security: "Aucune attaque pratique n'est connue.",
            uses: "La cryptographie commerciale chinoise, comme les signatures SM2 et TLCP, ainsi que les paiements et les certificats en Chine.",
        },
        crc: {
            by: "W. Wesley Peterson (1961) — le principe du contrôle de redondance cyclique",
            summary:
                "Le reste de la division de l'entrée, lue comme un polynôme binaire, par un polynôme fixé. La largeur, le polynôme, la valeur initiale, l'ordre des bits et le XOR final définissent un modèle.",
            steps: [
                {
                    title: "Registre",
                    text: "Un registre aussi large que la valeur (16, 32 ou 64 bits) est rempli avec la valeur initiale.",
                },
                {
                    title: "Insertion des bits",
                    text: "Les bits de l'entrée sont insérés un par un, par décalage. Un modèle réfléchi prend d'abord le bit de poids faible de chaque octet.",
                },
                {
                    title: "Division",
                    text: "Chaque fois que le bit qui sort vaut 1, le polynôme est appliqué par XOR\u00a0: c'est une division binaire sans retenue. En pratique, des tables calculées à l'avance traitent plusieurs octets à la fois.",
                },
                {
                    title: "Sortie",
                    text: "Le reste obtenu, combiné par XOR avec la valeur du XOR final.",
                },
            ],
            security:
                "Aucune sécurité\u00a0: quand on connaît le polynôme, il est facile de fabriquer une entrée ayant n'importe quelle valeur voulue. Mais un CRC de n bits détecte toute erreur en rafale de n bits ou moins.",
            uses: "La détection d'erreurs dans les communications et le stockage.",
        },
        adler32: {
            by: "Mark Adler (zlib)",
            summary: "Une somme de contrôle conçue pour se calculer plus vite que CRC-32.",
            steps: [
                { title: "Départ", text: "A commence à 1 et B à 0." },
                {
                    title: "Addition",
                    text: "Pour chaque octet, on ajoute l'octet à A, puis le nouveau A à B, tous deux modulo 65521 (le plus grand nombre premier inférieur à 2¹⁶).",
                },
                {
                    title: "Sortie",
                    text: "B dans les 16 bits de poids fort et A dans les 16 bits de poids faible\u00a0: 32 bits.",
                },
            ],
            security:
                "Aucune sécurité. Sur des entrées courtes, les valeurs ne sont pas réparties uniformément\u00a0; il détecte donc moins d'erreurs que CRC-32. En contrepartie, il est très rapide.",
            uses: "Le format zlib (la valeur de contrôle à la fin d'un flux), la base de la somme de contrôle glissante de rsync.",
        },
        xxhash: {
            by: "Yann Collet (l'auteur de LZ4 et de Zstandard)",
            summary:
                "Des hachages non cryptographiques conçus pour approcher la vitesse à laquelle la mémoire peut être lue.",
            steps: [
                {
                    title: "Bandes",
                    text: "L'entrée est découpée en bandes («\u00a0stripes\u00a0»)\u00a0: 16 octets pour XXH32, 32 octets pour XXH64, 64 octets pour XXH3.",
                },
                {
                    title: "Voies",
                    text: "Chaque bande est divisée en voies («\u00a0lanes\u00a0»), une par accumulateur\u00a0; chacune est multipliée par un grand nombre premier, puis subit une rotation. Les voies n'ont jamais à s'attendre les unes les autres, si bien que le processeur les calcule en même temps.",
                },
                {
                    title: "Combinaison",
                    text: "Les accumulateurs subissent une rotation et sont additionnés, puis viennent les octets restants, trop peu nombreux pour former une bande.",
                },
                {
                    title: "Diffusion",
                    text: "Des multiplications, des décalages et des XOR répartissent les bits uniformément (effet avalanche).",
                },
            ],
            security:
                "Ils ne sont pas sûrs sur le plan cryptographique\u00a0: on peut fabriquer volontairement des entrées ayant la même valeur. Le but est d'avoir peu de collisions accidentelles à très grande vitesse.",
            uses: "Les contrôles de trame de LZ4 et de Zstandard, les bases de données (RocksDB), les tables de hachage et la recherche de doublons.",
        },
    },
    notes: {
        sha224: "SHA-256 avec une autre valeur initiale, dont on ne garde que les 224 premiers bits de la valeur.",
        sha256: "La forme de base de la famille\u00a0: mots de 32 bits, blocs de 512 bits, 64 tours.",
        sha384: "SHA-512 avec une autre valeur initiale, dont on ne garde que les 384 premiers bits de la valeur.",
        sha512: "Mots de 64 bits, blocs de 1024 bits, 80 tours. Sur les ordinateurs 64 bits, il est souvent plus rapide que SHA-256.",
        "sha512-224":
            "SHA-512 calculé à partir d'une autre valeur initiale, dont on garde les 224 premiers bits. La valeur initiale s'obtient en hachant le texte «\u00a0SHA-512/224\u00a0».",
        "sha512-256":
            "Obtenu de la même manière, en gardant les 256 premiers bits. Aussi long que SHA-256, mais plus rapide sur les ordinateurs 64 bits et résistant à l'extension de longueur.",
        "sha3-224":
            "Une valeur aussi longue que celle de SHA-224. Avec une capacité de 448 bits, son taux est le plus grand des quatre.",
        "sha3-256": "Une valeur aussi longue que celle de SHA-256\u00a0; le plus utilisé des SHA-3.",
        "sha3-384": "Une valeur aussi longue que celle de SHA-384.",
        "sha3-512":
            "Une valeur aussi longue que celle de SHA-512. Avec une capacité de 1024 bits, son taux est le plus petit, et c'est le plus lent.",
        shake128:
            "Une sortie de longueur librement choisie (XOF)\u00a0; 256 bits ici. Sa capacité de 256 bits donne une sécurité de 128 bits.",
        shake256: "512 bits ici. Sa capacité de 512 bits donne une sécurité de 256 bits.",
        keccak224: "De la taille de SHA3-224\u00a0; seul le remplissage diffère.",
        keccak256: "Le keccak256 qu'utilise Ethereum. De la taille de SHA3-256\u00a0; seul le remplissage diffère.",
        keccak384: "De la taille de SHA3-384\u00a0; seul le remplissage diffère.",
        keccak512: "De la taille de SHA3-512\u00a0; seul le remplissage diffère.",
        blake2b512: "Pour les ordinateurs 64 bits\u00a0: mots de 64 bits, blocs de 128 octets, 12 tours.",
        blake2s256:
            "Pour les ordinateurs 32 bits et les petits appareils\u00a0: mots de 32 bits, blocs de 64 octets, 10 tours.",
        ripemd160:
            "La forme de base de la famille. Les deux branches sont combinées en croisé à la fin pour donner 160 bits.",
        ripemd256:
            "RIPEMD-128 rendu deux fois plus large. Les deux branches ne sont pas combinées à la fin\u00a0; à la place, elles échangent un mot après chaque tour. La valeur est plus longue, mais ses concepteurs indiquent que la sécurité est la même que celle de RIPEMD-128.",
        ripemd320: "RIPEMD-160 élargi de la même manière. Sa sécurité est la même que celle de RIPEMD-160.",
        "crc16-arc": "Utilisé dans le protocole de communication bisync d'IBM et dans les archives ARC et LHA.",
        "crc16-ccitt-false":
            "«\u00a0CCITT-FALSE\u00a0» est un surnom répandu\u00a0; le nom que lui donne le catalogue des CRC est CRC-16/IBM-3740. Courant dans les systèmes embarqués et les équipements de communication.",
        "crc16-modbus": "Le contrôle d'erreurs de Modbus RTU, un protocole industriel.",
        "crc16-xmodem": "Les transferts de fichiers XMODEM et ZMODEM.",
        crc32: "zip, gzip, PNG, Ethernet. C'est ce que «\u00a0CRC32\u00a0» désigne habituellement.",
        crc32c: "iSCSI, ext4, Btrfs. Les processeurs Intel le calculent directement avec une instruction SSE4.2.",
        "crc64-xz": "La valeur de contrôle du format xz.",
        xxh32: "4 voies de 32 bits, bandes de 16 octets. Le contrôle de trame de LZ4.",
        xxh64: "4 voies de 64 bits, bandes de 32 octets\u00a0; plus rapide que XXH32 sur les ordinateurs 64 bits. Le contrôle de trame de Zstandard.",
        "xxh3-64":
            "8 accumulateurs de 64 bits et un secret de 192 octets, 64 octets à la fois. Très rapide avec SIMD, et rapide aussi sur les entrées courtes.",
        "xxh3-128":
            "La version 128 bits de XXH3\u00a0: pratiquement aucune collision accidentelle, même parmi des milliards de valeurs.",
    },
};
