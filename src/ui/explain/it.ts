// The algorithms explained, in Italian — the keys and the placeholders follow en.ts.

import type { Explanation } from "./en";

export const it: Explanation = {
    labels: {
        list: "Algoritmi",
        kindOf: "{kind} · {bits} · famiglia {family}",
        useIt: "Usa per il calcolo",
        structure: "Struttura",
        block: "Blocco",
        blockValue: "{bits} bit ({bytes} byte)",
        byteAtATime: "Un byte alla volta",
        rounds: "Round",
        roundsValue: "{rounds}",
        roundsSteps: "{rounds} round × {steps} passi",
        state: "Stato",
        stateValue: "{words} parole da {bits} bit",
        rateCapacity: "Rate · capacità",
        rateCapacityValue: "{rate} bit · {capacity} bit",
        polynomial: "Polinomio",
        init: "Valore iniziale",
        bitOrder: "Ordine dei bit",
        reflected: "Prima il bit meno significativo (riflesso)",
        notReflected: "Prima il bit più significativo",
        xorout: "XOR finale",
        published: "Pubblicazione",
        year: "{year}",
        by: "Progettato da",
        standard: "Specificato in",
        howItWorks: "Come si calcola",
        security: "Sicurezza",
        uses: "Dove si usa",
        family: "Stessa famiglia",
    },
    overview: {
        title: "Che cos'è un hash",
        intro: [
            "Una funzione di hash prende un input di qualsiasi lunghezza e restituisce sempre un valore della stessa lunghezza. Lo stesso input dà sempre lo stesso valore, e un input che differisce anche di un solo bit ne dà uno del tutto diverso.",
            "Per questo un valore hash funziona come l'impronta digitale di un file. Se il valore di un file scaricato corrisponde a quello indicato nella pagina di download, il file non è cambiato lungo il percorso.",
            "Dal valore hash non si può risalire all'input. Un hash non è una cifratura.",
        ],
        kindsTitle: "Tre tipi",
        kinds: {
            cryptographic:
                "Nessuno deve poter creare di proposito un altro input con lo stesso valore. Si usano per le firme, i certificati e la verifica dei file.",
            checksum:
                "Rilevano rapidamente gli errori che avvengono per caso durante il trasferimento o l'archiviazione. Non fermano chi modifica i dati di proposito.",
            fast: "Si usano dove conta la velocità: tabelle hash, ricerca dei duplicati, chiavi di cache. Non sono crittograficamente sicuri.",
        },
        adviceTitle: "Quale scegliere",
        advice: {
            download: {
                title: "Verificare un file scaricato",
                text: "Scegli l'algoritmo indicato nella pagina. Se non ne indica nessuno:",
            },
            new: { title: "Registrare un nuovo valore", text: "Oggi molto diffusi e sicuri:" },
            errors: { title: "Rilevare solo gli errori accidentali", text: "Lo stesso valore di zip e PNG:" },
            fast: { title: "Confrontare rapidamente molti file", text: "Non per la sicurezza, ma molto veloce:" },
            avoid: {
                title: "Da evitare",
                text: "Sono state effettivamente create delle collisioni. Usali solo per confrontare vecchi valori:",
            },
            passwords: {
                title: "Conservare le password",
                text: "Nessuno di questi è adatto. Usa un hash per password volutamente lento, come bcrypt, scrypt o Argon2.",
            },
        },
    },
    structures: {
        iterated: {
            name: "Compressione iterata + checksum",
            caption:
                "I blocchi entrano uno dopo l'altro nella funzione di compressione f, poi entra un blocco in più: un checksum dell'intero input.",
        },
        "merkle-damgard": {
            name: "Merkle–Damgård",
            caption:
                "I blocchi entrano uno dopo l'altro nella funzione di compressione f. La funzione f prende lo stato corrente e un blocco e restituisce il nuovo stato. L'ultimo blocco contiene la lunghezza dell'input.",
        },
        haifa: {
            name: "HAIFA (Merkle–Damgård con un contatore)",
            caption:
                "La funzione f riceve anche t, il numero di byte elaborati fino a quel punto, e l'ultimo blocco è contrassegnato come tale. La lunghezza non viene scritta a parte.",
        },
        sponge: {
            name: "Spugna",
            caption:
                "Ogni blocco viene combinato in XOR con la parte anteriore r dello stato (il rate), poi lo stato viene mescolato dalla permutazione f (assorbimento). Dopo l'ultimo blocco, il valore viene letto da r (spremitura). L'input non tocca mai direttamente la parte posteriore c (la capacità).",
        },
        tree: {
            name: "Albero",
            caption:
                "Ogni frammento da 1 KiB viene compresso per conto suo, poi i valori vengono uniti a coppie, livello dopo livello, finché ne resta uno solo. I frammenti si possono calcolare contemporaneamente.",
        },
        crc: {
            name: "Divisione polinomiale",
            caption:
                "I bit dell'input vengono fatti scorrere in un registro; ogni volta che il bit che ne esce è 1, si applica il polinomio in XOR. Il resto che rimane alla fine è il valore.",
        },
        sums: {
            name: "Due somme",
            caption:
                "A somma i byte e B somma i valori via via assunti da A (ciascuno modulo 65521). Il valore è B seguito da A.",
        },
        lanes: {
            name: "Corsie",
            caption:
                "L'input viene tagliato in strisce, distribuite fra più accumulatori e mescolate con moltiplicazioni e rotazioni. Alla fine gli accumulatori vengono uniti e i bit distribuiti in modo uniforme.",
        },
    },
    families: {
        md2: {
            by: "Ronald Rivest (MIT)",
            summary: "Uno dei primi hash, pensato per i computer a 8 bit; calcola tutto un byte alla volta.",
            steps: [
                {
                    title: "Padding",
                    text: "Per rendere la lunghezza un multiplo di 16 byte si aggiungono n byte di valore n, dove n è il numero di byte mancanti (da 1 a 16).",
                },
                {
                    title: "Checksum",
                    text: "Si calcola un checksum di 16 byte dell'intero input e lo si aggiunge come un blocco in più.",
                },
                {
                    title: "Mescolamento",
                    text: "Lo stato corrente di 16 byte e il blocco formano un'area di lavoro di 48 byte; per 18 round ciascuno dei suoi byte viene sostituito tramite una tabella di sostituzione di 256 byte ricavata dalle cifre di π.",
                },
                { title: "Output", text: "I primi 16 byte dello stato sono il valore." },
            ],
            security:
                "Sono state trovate collisioni nella sua funzione di compressione e si conoscono attacchi di preimmagine. La RFC 6149 lo ha riclassificato come «storico» nel 2011. Usalo solo per confrontare vecchi valori.",
            uses: "La cifratura della posta PEM dei primi anni Novanta e le firme dei vecchi certificati X.509.",
        },
        md4: {
            by: "Ronald Rivest (MIT)",
            summary:
                "Un hash pensato per essere veloce sui computer a 32 bit; MD5, SHA-1 e RIPEMD ne hanno tutti ripreso la forma.",
            steps: [
                {
                    title: "Padding",
                    text: "Si aggiunge un bit 1, poi degli 0 finché alla lunghezza mancano 64 bit per arrivare a un multiplo di 512 bit, poi la lunghezza originale in bit, su 64 bit, in little-endian.",
                },
                { title: "Suddivisione in blocchi", text: "L'input viene diviso in blocchi da 512 bit (16 parole)." },
                {
                    title: "Mescolamento",
                    text: "Uno stato di 4 parole (A, B, C, D) viene mescolato in 3 round × 16 passi. Ogni round ha la propria funzione bit a bit (scelta, maggioranza, XOR); ogni passo somma una parola del blocco e ruota a sinistra. Il secondo e il terzo round sommano anche costanti ricavate da √2 e √3.",
                },
                { title: "Somma", text: "Lo stato mescolato viene sommato allo stato precedente al blocco." },
                { title: "Output", text: "Le 4 parole, in little-endian: 16 byte." },
            ],
            security:
                "Hans Dobbertin ha trovato una collisione nel 1995; oggi le collisioni sono così facili da ottenere che si possono calcolare a mano. La RFC 6150 lo ha riclassificato come «storico» nel 2011.",
            uses: "Gli hash delle password NTLM di Windows, gli hash dei file di eDonkey ed eMule (ed2k).",
        },
        md5: {
            by: "Ronald Rivest (MIT)",
            summary: "Una versione più prudente di MD4, a lungo l'hash più usato.",
            steps: [
                {
                    title: "Padding",
                    text: "Come in MD4: un bit 1, degli 0, poi la lunghezza originale su 64 bit, in little-endian.",
                },
                { title: "Suddivisione in blocchi", text: "L'input viene diviso in blocchi da 512 bit (16 parole)." },
                {
                    title: "Mescolamento",
                    text: "Uno stato di 4 parole viene mescolato in 4 round × 16 passi. Ogni passo somma una funzione bit a bit (F, G, H, I), una parola del blocco e una costante ricavata dalla funzione seno, ⌊|sin i| × 2³²⌋, poi ruota e somma la parola vicina.",
                },
                { title: "Somma", text: "Lo stato mescolato viene sommato allo stato precedente al blocco." },
                { title: "Output", text: "Le 4 parole, in little-endian: 16 byte." },
            ],
            security:
                "Wang Xiaoyun e altri ricercatori hanno pubblicato delle collisioni nel 2004; oggi un normale computer ne produce una nel giro di secondi o minuti. Nel 2008 alcuni ricercatori hanno usato una collisione MD5 per creare un falso certificato di autorità di certificazione, e nel 2012 il malware Flame ha falsificato allo stesso modo una firma di Microsoft. Serve ancora a capire se un file è stato danneggiato per caso, ma non se qualcuno l'ha modificato di proposito.",
            uses: "I checksum nelle pagine di download, l'identificazione dei file nei sistemi più vecchi, le chiavi di cache.",
        },
        sha1: {
            by: "Agenzia per la sicurezza nazionale degli Stati Uniti (NSA); standard del NIST",
            summary: "L'hash standard della sicurezza di Internet per quasi vent'anni, dalla fine degli anni Novanta.",
            steps: [
                {
                    title: "Padding",
                    text: "Un bit 1, degli 0, poi la lunghezza originale su 64 bit, in big-endian.",
                },
                { title: "Suddivisione in blocchi", text: "L'input viene diviso in blocchi da 512 bit (16 parole)." },
                {
                    title: "Espansione",
                    text: "Le 16 parole vengono espanse a 80 con XOR e una rotazione di 1 bit. Quella sola rotazione è la differenza rispetto a SHA-0, il suo predecessore.",
                },
                {
                    title: "Mescolamento",
                    text: "Uno stato di 5 parole (A–E) viene mescolato in 80 passi. La funzione bit a bit e la costante cambiano ogni 20 passi.",
                },
                { title: "Somma", text: "Lo stato mescolato viene sommato allo stato precedente al blocco." },
                { title: "Output", text: "Le 5 parole, in big-endian: 20 byte." },
            ],
            security:
                "Google e il CWI hanno pubblicato una collisione reale (due PDF dal contenuto diverso) nel 2017, e nel 2020 è seguita una collisione con prefissi scelti liberamente. Il NIST ritirerà del tutto SHA-1 entro il 2030.",
            uses: "Gli ID dei commit di Git (SHA-1 con l'aggiunta del rilevamento delle collisioni), gli hash dei pezzi di BitTorrent v1, i vecchi certificati.",
        },
        sha2: {
            by: "Agenzia per la sicurezza nazionale degli Stati Uniti (NSA); standard del NIST",
            summary:
                "La famiglia di hash crittografici più usata oggi, in due forme: quella di SHA-256, con parole da 32 bit, e quella di SHA-512, con parole da 64 bit.",
            steps: [
                {
                    title: "Padding",
                    text: "Un bit 1, degli 0, poi la lunghezza originale, in big-endian (su 64 bit nella forma di SHA-256, su 128 bit in quella di SHA-512).",
                },
                {
                    title: "Suddivisione in blocchi",
                    text: "Blocchi da 512 bit nella forma di SHA-256, da 1024 bit in quella di SHA-512: 16 parole in entrambi i casi.",
                },
                {
                    title: "Espansione",
                    text: "Le 16 parole vengono espanse a 64 (80 nella forma di SHA-512) con rotazioni, scorrimenti e XOR.",
                },
                {
                    title: "Mescolamento",
                    text: "Uno stato di 8 parole (a–h) viene mescolato round dopo round, sommando le funzioni di scelta (Ch) e di maggioranza (Maj), gli XOR di tre rotazioni (Σ), una parola del blocco e una costante di round ricavata dalle radici cubiche dei primi numeri primi.",
                },
                { title: "Somma", text: "Lo stato mescolato viene sommato allo stato precedente al blocco." },
                {
                    title: "Output",
                    text: "Le 8 parole, in big-endian; le versioni più corte ne tengono solo l'inizio.",
                },
            ],
            security:
                "Non si conoscono attacchi pratici. Però dal solo valore si può calcolare il valore dello stesso input con altri dati aggiunti in coda (estensione della lunghezza, in inglese length extension), quindi per autenticare non si deve mettere un segreto davanti all'input: usa HMAC. SHA-384, SHA-512/224 e SHA-512/256, che scartano gran parte del valore, resistono a questo attacco.",
            uses: "La verifica dei download, i certificati TLS e la firma del codice, Bitcoin (SHA-256 applicato due volte), i pacchetti Linux, il nuovo formato dei repository di Git.",
        },
        sha3: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche (il team di Keccak)",
            summary:
                "Keccak, scelto nel 2012 nella competizione del NIST e diventato uno standard. È costruito in modo del tutto diverso da SHA-2, così un problema scoperto in SHA-2 non lo metterebbe in crisi a sua volta.",
            steps: [
                {
                    title: "Padding",
                    text: "Si aggiungono i bit di separazione (01 per SHA-3, 1111 per SHAKE), poi un 1, degli 0 e un 1 fino a un multiplo del rate r.",
                },
                {
                    title: "Assorbimento",
                    text: "Ogni blocco (r bit) viene combinato in XOR con la parte anteriore di uno stato di 1600 bit (5 × 5 corsie da 64 bit, in inglese lane), che la permutazione Keccak-f poi mescola.",
                },
                {
                    title: "Keccak-f",
                    text: "24 round di cinque passi ciascuno: θ (diffonde la parità delle colonne), ρ (ruota le corsie), π (sposta le corsie), χ (l'unico passo non lineare) e ι (una costante di round).",
                },
                {
                    title: "Spremitura",
                    text: "Il valore viene letto dalla parte anteriore dello stato. Se ne serve ancora, lo stato viene mescolato di nuovo e si continua a leggere: è così che SHAKE fornisce un output lungo quanto richiesto.",
                },
            ],
            security:
                "Non si conoscono attacchi pratici. La parte posteriore dello stato, c, non esce mai, quindi nemmeno l'estensione della lunghezza funziona.",
            uses: "Gli standard post-quantistici ML-KEM e ML-DSA (che usano SHAKE e SHA-3), i nuovi protocolli e il nuovo hardware.",
        },
        keccak: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche (il team di Keccak)",
            summary:
                "Il Keccak originale, presentato alla competizione SHA-3. Differisce da SHA-3 per un byte del padding.",
            steps: [
                {
                    title: "Padding",
                    text: "Nessun bit di separazione: solo un 1, degli 0 e un 1 (in byte, 0x01 … 0x80). SHA-3 comincia invece con 0x06.",
                },
                {
                    title: "Assorbimento, mescolamento, spremitura",
                    text: "Esattamente come in SHA-3: uno stato di 1600 bit, 24 round della permutazione Keccak-f.",
                },
            ],
            security: "La stessa di SHA-3. Non si conoscono attacchi pratici.",
            uses: "Ethereum: gli indirizzi, gli hash delle transazioni e la funzione keccak256 degli smart contract sono Keccak-256, non SHA3-256. Per questo i loro valori sono diversi.",
        },
        blake2: {
            by: "Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn · Christian Winnerlein",
            summary:
                "BLAKE, finalista della competizione SHA-3, reso più veloce: sicuro quanto SHA-2 e più veloce di MD5.",
            steps: [
                {
                    title: "Valore iniziale",
                    text: "Il valore iniziale di SHA-2, combinato in XOR con un blocco di parametri (la lunghezza dell'output, la lunghezza della chiave e così via).",
                },
                {
                    title: "Suddivisione in blocchi",
                    text: "128 byte per BLAKE2b, 64 byte per BLAKE2s. L'ultimo blocco viene completato con degli 0; non si scrive alcuna lunghezza.",
                },
                {
                    title: "Preparazione",
                    text: "Le 8 parole dello stato e le 8 del valore iniziale formano un'area di lavoro di 16 parole, combinata in XOR con t, il numero di byte elaborati fino a quel punto, e, nell'ultimo blocco, con un contrassegno che lo indica come ultimo.",
                },
                {
                    title: "Mescolamento",
                    text: "Ogni round applica la funzione G (somme, rotazioni e XOR ripresi dal cifrario a flusso ChaCha) 4 volte sulle colonne e 4 volte sulle diagonali. Le parole del blocco entrano in un ordine fissato per ciascun round.",
                },
                {
                    title: "Output",
                    text: "Le due metà dell'area di lavoro vengono combinate in XOR con lo stato, che alla fine viene scritto in little-endian.",
                },
            ],
            security:
                "Non si conoscono attacchi pratici. Una modalità che accetta direttamente una chiave lo rende un MAC senza bisogno di HMAC (qui viene calcolato come HMAC, come gli altri).",
            uses: "All'interno dell'hash per password Argon2, nella VPN WireGuard (BLAKE2s), come hash predefinito di libsodium.",
        },
        blake3: {
            by: "Jack O'Connor · Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn",
            summary:
                "BLAKE2s trasformato in un albero: più lungo è l'input, più grande è la parte calcolata contemporaneamente su più core e con SIMD.",
            steps: [
                {
                    title: "Frammenti",
                    text: "L'input viene diviso in frammenti (chunk) da 1 KiB; i 16 blocchi da 64 byte di ogni frammento vengono compressi uno dopo l'altro.",
                },
                {
                    title: "Compressione",
                    text: "La funzione di compressione di BLAKE2s ridotta a 7 round, che riceve anche la lunghezza del blocco, il numero del frammento e i contrassegni di inizio e di fine.",
                },
                {
                    title: "Albero",
                    text: "I valori dei frammenti (8 parole ciascuno) vengono compressi a coppie in nodi padre, livello dopo livello, finché ne resta uno solo.",
                },
                {
                    title: "Output",
                    text: "Il valore viene letto dal nodo radice. Continuando a leggere con un contatore crescente si ottiene un valore lungo quanto serve (qui 256 bit).",
                },
            ],
            security:
                "Non si conoscono attacchi pratici. I round sono stati ridotti a 7, ma gli attacchi noti arrivano a molti meno round.",
            uses: "I checksum di OpenZFS, le cache di compilazione come ccache, la verifica rapida di file di grandi dimensioni.",
        },
        ripemd: {
            by: "Hans Dobbertin · Antoon Bosselaers · Bart Preneel (il progetto europeo RIPE)",
            summary:
                "Un hash progettato in modo aperto da accademici europei; divide lo stato in due linee mescolate separatamente.",
            steps: [
                {
                    title: "Padding",
                    text: "Come in MD4: un bit 1, degli 0, poi la lunghezza originale su 64 bit, in little-endian.",
                },
                {
                    title: "Due linee",
                    text: "Per ogni blocco lo stato viene copiato in due linee, mescolate fianco a fianco con funzioni bit a bit, ordini delle parole e costanti diversi.",
                },
                {
                    title: "Mescolamento",
                    text: "5 round × 16 passi su ciascuna linea per RIPEMD-160 e RIPEMD-320, 4 round × 16 passi per RIPEMD-256.",
                },
                {
                    title: "Unione",
                    text: "RIPEMD-160 somma in modo incrociato i risultati delle due linee per ottenere uno stato di 5 parole.",
                },
                { title: "Output", text: "Lo stato, in little-endian." },
            ],
            security:
                "Non si conoscono attacchi pratici a RIPEMD-160. Però, con un valore a 160 bit, il suo margine contro le collisioni (circa 2⁸⁰ calcoli) è piuttosto ridotto per i criteri di oggi.",
            uses: "Gli indirizzi Bitcoin (lo SHA-256 di una chiave pubblica passato in RIPEMD-160: HASH160), le versioni più vecchie di OpenPGP.",
        },
        whirlpool: {
            by: "Vincent Rijmen (coautore di AES) · Paulo S. L. M. Barreto",
            summary: "Un hash costruito su un cifrario a blocchi da 512 bit simile ad AES.",
            steps: [
                {
                    title: "Padding",
                    text: "Un bit 1, degli 0, poi la lunghezza originale su 256 bit.",
                },
                { title: "Suddivisione in blocchi", text: "L'input viene diviso in blocchi da 512 bit." },
                {
                    title: "Cifratura",
                    text: "Ogni blocco viene cifrato con W, un cifrario a blocchi da 512 bit, usando come chiave lo stato corrente.",
                },
                {
                    title: "W",
                    text: "10 round su una matrice di 8 × 8 byte: sostituzione dei byte, scorrimento delle colonne, mescolamento delle righe, aggiunta della chiave.",
                },
                {
                    title: "Miyaguchi–Preneel",
                    text: "Il testo cifrato viene combinato in XOR con il blocco e con lo stato corrente per ottenere il nuovo stato.",
                },
                { title: "Output", text: "L'ultimo stato: 64 byte." },
            ],
            security: "Non si conoscono attacchi pratici.",
            uses: "La derivazione delle chiavi in VeraCrypt (una delle opzioni), i sistemi che seguono lo standard ISO/IEC.",
        },
        sm3: {
            by: "Amministrazione statale per la crittografia della Cina (OSCCA)",
            summary:
                "L'hash degli standard cinesi di crittografia commerciale; ha le dimensioni di SHA-256 ed è costruito in modo molto simile.",
            steps: [
                {
                    title: "Padding",
                    text: "Come in SHA-256: un bit 1, degli 0, poi la lunghezza originale su 64 bit, in big-endian.",
                },
                {
                    title: "Espansione",
                    text: "Le 16 parole vengono espanse a 132 (68 + 64).",
                },
                {
                    title: "Mescolamento",
                    text: "Uno stato di 8 parole viene mescolato in 64 round. I primi 16 round e gli ultimi 48 hanno funzioni bit a bit e costanti diverse.",
                },
                {
                    title: "Unione",
                    text: "Lo stato mescolato viene combinato in XOR con lo stato precedente al blocco (SHA-256 lo somma).",
                },
                { title: "Output", text: "Le 8 parole, in big-endian: 32 byte." },
            ],
            security: "Non si conoscono attacchi pratici.",
            uses: "La crittografia commerciale cinese, come le firme SM2 e TLCP, i pagamenti e i certificati in Cina.",
        },
        crc: {
            by: "W. Wesley Peterson (1961) — il principio del controllo di ridondanza ciclico",
            summary:
                "Il resto della divisione dell'input, letto come un polinomio binario, per un polinomio fissato. La larghezza, il polinomio, il valore iniziale, l'ordine dei bit e lo XOR finale definiscono un modello.",
            steps: [
                {
                    title: "Registro",
                    text: "Un registro largo quanto il valore (16, 32 o 64 bit) viene riempito con il valore iniziale.",
                },
                {
                    title: "Inserimento dei bit",
                    text: "I bit dell'input vengono fatti scorrere nel registro uno alla volta. Un modello riflesso prende per primo il bit meno significativo di ogni byte.",
                },
                {
                    title: "Divisione",
                    text: "Ogni volta che il bit che esce è 1, si applica il polinomio in XOR: è una divisione binaria senza riporti. In pratica, tabelle preparate in anticipo elaborano più byte alla volta.",
                },
                {
                    title: "Output",
                    text: "Il resto rimasto, combinato in XOR con il valore dello XOR finale.",
                },
            ],
            security:
                "Nessuna sicurezza: conoscendo il polinomio è facile creare un input con qualsiasi valore voluto. Però un CRC a n bit rileva ogni errore concentrato in n bit o meno.",
            uses: "Il rilevamento degli errori nelle comunicazioni e nell'archiviazione.",
        },
        adler32: {
            by: "Mark Adler (zlib)",
            summary: "Un checksum pensato per essere calcolato più velocemente di CRC-32.",
            steps: [
                { title: "Inizio", text: "All'inizio A vale 1 e B vale 0." },
                {
                    title: "Somma",
                    text: "Per ogni byte, si somma il byte ad A e il nuovo A a B, entrambi modulo 65521 (il più grande numero primo minore di 2¹⁶).",
                },
                { title: "Output", text: "B nei 16 bit più significativi e A nei 16 meno significativi: 32 bit." },
            ],
            security:
                "Nessuna sicurezza. Con input brevi i valori non sono distribuiti in modo uniforme, quindi rileva meno errori di CRC-32. In compenso è molto veloce.",
            uses: "Il formato zlib (il valore di controllo alla fine di un flusso), la base del checksum scorrevole (rolling checksum) di rsync.",
        },
        xxhash: {
            by: "Yann Collet (l'autore di LZ4 e Zstandard)",
            summary: "Hash non crittografici pensati per avvicinarsi alla velocità con cui si può leggere la memoria.",
            steps: [
                {
                    title: "Strisce",
                    text: "L'input viene tagliato in strisce (stripe): 16 byte per XXH32, 32 byte per XXH64, 64 byte per XXH3.",
                },
                {
                    title: "Corsie",
                    text: "Ogni striscia viene divisa in corsie (lane), una per accumulatore, ciascuna moltiplicata per un grande numero primo e ruotata. Le corsie non devono mai aspettarsi a vicenda, quindi la CPU le calcola contemporaneamente.",
                },
                {
                    title: "Unione",
                    text: "Gli accumulatori vengono ruotati e sommati fra loro, poi entrano i byte avanzati, troppo pochi per formare una striscia.",
                },
                {
                    title: "Diffusione",
                    text: "Moltiplicazioni, scorrimenti e XOR distribuiscono i bit in modo uniforme (effetto valanga).",
                },
            ],
            security:
                "Non sono crittograficamente sicuri: si possono creare di proposito input con lo stesso valore. L'obiettivo è avere poche collisioni accidentali a grande velocità.",
            uses: "I controlli dei frame in LZ4 e Zstandard, i database (RocksDB), le tabelle hash e la ricerca dei duplicati.",
        },
    },
    notes: {
        sha224: "SHA-256 con un altro valore iniziale, di cui si tengono solo i primi 224 bit del valore.",
        sha256: "La forma base della famiglia: parole da 32 bit, blocchi da 512 bit, 64 round.",
        sha384: "SHA-512 con un altro valore iniziale, di cui si tengono solo i primi 384 bit del valore.",
        sha512: "Parole da 64 bit, blocchi da 1024 bit, 80 round. Sui computer a 64 bit è spesso più veloce di SHA-256.",
        "sha512-224":
            "SHA-512 calcolato a partire da un altro valore iniziale, tenendo i primi 224 bit. Il valore iniziale si ottiene calcolando l'hash del testo «SHA-512/224».",
        "sha512-256":
            "Ottenuto allo stesso modo, tenendo i primi 256 bit. Lungo quanto SHA-256, ma più veloce sui computer a 64 bit e resistente all'estensione della lunghezza.",
        "sha3-224":
            "Un valore lungo quanto quello di SHA-224. Con una capacità di 448 bit, il suo rate è il più grande dei quattro.",
        "sha3-256": "Un valore lungo quanto quello di SHA-256; è il più usato della famiglia SHA-3.",
        "sha3-384": "Un valore lungo quanto quello di SHA-384.",
        "sha3-512":
            "Un valore lungo quanto quello di SHA-512. Con una capacità di 1024 bit, il suo rate è il più piccolo, ed è il più lento.",
        shake128:
            "Un output di lunghezza a scelta (una XOF); qui 256 bit. La sua capacità di 256 bit dà una sicurezza di 128 bit.",
        shake256: "Qui 512 bit. La sua capacità di 512 bit dà una sicurezza di 256 bit.",
        keccak224: "Ha le dimensioni di SHA3-224; cambia solo il padding.",
        keccak256: "Il keccak256 usato da Ethereum. Ha le dimensioni di SHA3-256; cambia solo il padding.",
        keccak384: "Ha le dimensioni di SHA3-384; cambia solo il padding.",
        keccak512: "Ha le dimensioni di SHA3-512; cambia solo il padding.",
        blake2b512: "Per i computer a 64 bit: parole da 64 bit, blocchi da 128 byte, 12 round.",
        blake2s256: "Per i computer a 32 bit e i dispositivi piccoli: parole da 32 bit, blocchi da 64 byte, 10 round.",
        ripemd160: "La forma base della famiglia. Alla fine le due linee vengono unite in modo incrociato in 160 bit.",
        ripemd256:
            "RIPEMD-128 reso largo il doppio. Le due linee non vengono unite alla fine; si scambiano invece una parola dopo ogni round. Il valore è più lungo, ma i progettisti dichiarano che la sicurezza è la stessa di RIPEMD-128.",
        ripemd320: "RIPEMD-160 allargato allo stesso modo. La sua sicurezza è la stessa di RIPEMD-160.",
        "crc16-arc": "Usato nel protocollo di comunicazione bisync di IBM e negli archivi ARC e LHA.",
        "crc16-ccitt-false":
            "«CCITT-FALSE» è un soprannome molto diffuso; il nome nel catalogo dei CRC è CRC-16/IBM-3740. Comune nei dispositivi embedded e negli apparati di comunicazione.",
        "crc16-modbus": "Il controllo degli errori in Modbus RTU, un protocollo industriale.",
        "crc16-xmodem": "I trasferimenti di file XMODEM e ZMODEM.",
        crc32: "zip, gzip, PNG, Ethernet. È ciò che di solito si intende con «CRC32».",
        crc32c: "iSCSI, ext4, Btrfs. Le CPU Intel lo calcolano direttamente con un'istruzione SSE4.2.",
        "crc64-xz": "Il valore di controllo del formato xz.",
        xxh32: "4 corsie da 32 bit, strisce da 16 byte. Il controllo dei frame di LZ4.",
        xxh64: "4 corsie da 64 bit, strisce da 32 byte; più veloce di XXH32 sui computer a 64 bit. Il controllo dei frame di Zstandard.",
        "xxh3-64":
            "8 accumulatori da 64 bit e un segreto di 192 byte, 64 byte alla volta. Molto veloce con SIMD, e veloce anche con input brevi.",
        "xxh3-128": "La versione a 128 bit di XXH3: quasi nessuna collisione accidentale anche fra miliardi di valori.",
    },
};
