// The algorithms explained, in German — the keys and the placeholders follow en.ts.

import type { Explanation } from "./en";

export const de: Explanation = {
    labels: {
        list: "Algorithmen",
        kindOf: "{kind} · {bits} · {family}-Familie",
        useIt: "Zur Berechnung verwenden",
        structure: "Struktur",
        block: "Block",
        blockValue: "{bits} Bit ({bytes} Byte)",
        byteAtATime: "Byte für Byte",
        rounds: "Runden",
        roundsValue: "{rounds}",
        roundsSteps: "{rounds} Runden × {steps} Schritte",
        state: "Zustand",
        stateValue: "{words} Wörter zu je {bits} Bit",
        rateCapacity: "Rate · Kapazität",
        rateCapacityValue: "{rate} Bit · {capacity} Bit",
        polynomial: "Polynom",
        init: "Startwert",
        bitOrder: "Bitreihenfolge",
        reflected: "Niederwertigstes Bit zuerst (reflektiert)",
        notReflected: "Höchstwertiges Bit zuerst",
        xorout: "Abschließendes XOR",
        published: "Veröffentlicht",
        year: "{year}",
        by: "Entworfen von",
        standard: "Spezifiziert in",
        howItWorks: "Ablauf der Berechnung",
        security: "Sicherheit",
        uses: "Verwendung",
        family: "Dieselbe Familie",
    },
    overview: {
        title: "Was ein Hash ist",
        intro: [
            "Eine Hashfunktion nimmt eine Eingabe beliebiger Länge entgegen und liefert immer einen Wert derselben Länge. Dieselbe Eingabe ergibt immer denselben Wert, und eine Eingabe, die sich nur in einem einzigen Bit unterscheidet, ergibt einen völlig anderen.",
            "Deshalb dient ein Hashwert als Fingerabdruck einer Datei. Stimmt der Wert einer heruntergeladenen Datei mit dem Wert auf der Download-Seite überein, hat sich die Datei unterwegs nicht verändert.",
            "Aus dem Hashwert lässt sich die Eingabe nicht zurückgewinnen. Hashen ist keine Verschlüsselung.",
        ],
        kindsTitle: "Drei Arten",
        kinds: {
            cryptographic:
                "Niemand soll absichtlich eine andere Eingabe mit demselben Wert erzeugen können. Verwendet für Signaturen, Zertifikate und das Prüfen von Dateien.",
            checksum:
                "Erkennen schnell Fehler, die bei Übertragung oder Speicherung zufällig entstehen. Gegen jemanden, der die Daten absichtlich verändert, schützen sie nicht.",
            fast: "Verwendet, wo es auf Geschwindigkeit ankommt – Hashtabellen, Duplikatsuche, Cache-Schlüssel. Kryptografisch nicht sicher.",
        },
        adviceTitle: "Welchen Algorithmus wählen?",
        advice: {
            download: {
                title: "Eine heruntergeladene Datei prüfen",
                text: "Wähle den Algorithmus, den die Seite nennt. Nennt sie keinen:",
            },
            new: { title: "Einen neuen Wert festhalten", text: "Heute weit verbreitet und sicher:" },
            errors: { title: "Nur zufällige Fehler erkennen", text: "Derselbe Wert wie bei zip und PNG:" },
            fast: { title: "Viele Dateien schnell vergleichen", text: "Nicht für Sicherheit, aber sehr schnell:" },
            avoid: {
                title: "Zu vermeiden",
                text: "Hier wurden tatsächlich Kollisionen erzeugt. Verwende diese Algorithmen nur zum Abgleich mit alten Werten:",
            },
            passwords: {
                title: "Passwörter speichern",
                text: "Dafür eignet sich keiner dieser Algorithmen. Verwende eine absichtlich langsame Passwort-Hashfunktion wie bcrypt, scrypt oder Argon2.",
            },
        },
    },
    structures: {
        iterated: {
            name: "Iterierte Kompression + Prüfsumme",
            caption:
                "Die Blöcke gehen nacheinander in die Kompressionsfunktion f, danach noch ein weiterer Block: eine Prüfsumme der gesamten Eingabe.",
        },
        "merkle-damgard": {
            name: "Merkle–Damgård",
            caption:
                "Die Blöcke gehen nacheinander in die Kompressionsfunktion f. f nimmt den bisherigen Zustand und einen Block und liefert den neuen Zustand. Der letzte Block enthält die Länge der Eingabe.",
        },
        haifa: {
            name: "HAIFA (Merkle–Damgård mit Zähler)",
            caption:
                "f erhält zusätzlich t, die Zahl der bisher verarbeiteten Bytes, und der letzte Block wird als letzter markiert. Die Länge wird nicht gesondert geschrieben.",
        },
        sponge: {
            name: "Schwammkonstruktion (Sponge)",
            caption:
                "Jeder Block wird per XOR mit dem vorderen Teil r (der Rate) des Zustands verknüpft, danach mischt die Permutation f den Zustand (Aufsaugen, engl. absorbing). Nach dem letzten Block wird der Wert aus r gelesen (Auspressen, engl. squeezing). Den hinteren Teil c (die Kapazität) berührt die Eingabe nie direkt.",
        },
        tree: {
            name: "Baum",
            caption:
                "Jeder Abschnitt (Chunk) von 1 KiB wird für sich komprimiert, und die Werte werden paarweise zusammengefasst, Ebene für Ebene, bis nur einer übrig ist. Die Chunks lassen sich gleichzeitig berechnen.",
        },
        crc: {
            name: "Polynomdivision",
            caption:
                "Die Bits der Eingabe werden in ein Register geschoben; immer wenn das herausgeschobene Bit 1 ist, wird das Register per XOR mit dem Polynom verknüpft. Der Rest, der am Ende übrig bleibt, ist der Wert.",
        },
        sums: {
            name: "Zwei Summen",
            caption:
                "A summiert die Bytes, B summiert die Werte von A (jeweils modulo 65521). Der Wert ist B, gefolgt von A.",
        },
        lanes: {
            name: "Bahnen (Lanes)",
            caption:
                "Die Eingabe wird in Streifen (Stripes) geschnitten, auf mehrere Akkumulatoren verteilt und durch Multiplikation und Rotation gemischt. Am Ende werden die Akkumulatoren zusammengeführt und die Bits gleichmäßig verteilt.",
        },
    },
    families: {
        md2: {
            by: "Ronald Rivest (MIT)",
            summary: "Eine frühe Hashfunktion für 8-Bit-Computer; sie rechnet durchgehend Byte für Byte.",
            steps: [
                {
                    title: "Padding",
                    text: "Damit die Länge ein Vielfaches von 16 Byte wird, werden n Bytes mit dem Wert n angehängt; n ist die Zahl der fehlenden Bytes (1 bis 16).",
                },
                {
                    title: "Prüfsumme",
                    text: "Über die gesamte Eingabe wird eine 16-Byte-Prüfsumme berechnet und als weiterer Block angehängt.",
                },
                {
                    title: "Mischen",
                    text: "Der bisherige 16-Byte-Zustand und der Block bilden einen 48-Byte-Arbeitsbereich. 18 Runden lang wird jedes seiner Bytes über eine 256-Byte-Substitutionstabelle ersetzt, die aus den Ziffern von π gebildet ist.",
                },
                { title: "Ausgabe", text: "Die ersten 16 Byte des Zustands sind der Wert." },
            ],
            security:
                "In der Kompressionsfunktion wurden Kollisionen gefunden, und Urbild-Angriffe (Preimage-Angriffe) sind bekannt. Seit RFC 6149 (2011) gilt MD2 als historisch. Verwende MD2 nur zum Abgleich mit alten Werten.",
            uses: "PEM-Mailverschlüsselung der frühen 1990er-Jahre und Signaturen alter X.509-Zertifikate.",
        },
        md4: {
            by: "Ronald Rivest (MIT)",
            summary:
                "Eine Hashfunktion, die auf 32-Bit-Computern schnell laufen sollte; MD5, SHA-1 und RIPEMD folgen alle ihrem Aufbau.",
            steps: [
                {
                    title: "Padding",
                    text: "Ein 1-Bit wird angehängt, dann Nullen, bis die Länge 64 Bit unter einem Vielfachen von 512 Bit liegt, dann die ursprüngliche Länge in Bit als 64-Bit-Zahl, Little-Endian.",
                },
                {
                    title: "Aufteilen in Blöcke",
                    text: "Die Eingabe wird in Blöcke von 512 Bit (16 Wörter) geteilt.",
                },
                {
                    title: "Mischen",
                    text: "Ein Zustand aus 4 Wörtern (A, B, C, D) wird in 3 Runden × 16 Schritten gemischt. Jede Runde hat ihre eigene Bitfunktion (Auswahl, Mehrheit, XOR); jeder Schritt addiert ein Wort des Blocks und rotiert nach links. Die zweite und die dritte Runde addieren außerdem Konstanten aus √2 und √3.",
                },
                { title: "Addieren", text: "Der gemischte Zustand wird zum Zustand vor dem Block addiert." },
                { title: "Ausgabe", text: "Die 4 Wörter, Little-Endian: 16 Byte." },
            ],
            security:
                "Hans Dobbertin fand 1995 eine Kollision; inzwischen sind Kollisionen so leicht zu finden, dass sie sich von Hand berechnen lassen. Seit RFC 6150 (2011) gilt MD4 als historisch.",
            uses: "NTLM-Passwort-Hashes von Windows, Datei-Hashes von eDonkey und eMule (ed2k).",
        },
        md5: {
            by: "Ronald Rivest (MIT)",
            summary: "Eine vorsichtigere Fassung von MD4, lange Zeit die am weitesten verbreitete Hashfunktion.",
            steps: [
                {
                    title: "Padding",
                    text: "Wie bei MD4 – ein 1-Bit, Nullen, die ursprüngliche Länge als 64-Bit-Zahl, Little-Endian.",
                },
                {
                    title: "Aufteilen in Blöcke",
                    text: "Die Eingabe wird in Blöcke von 512 Bit (16 Wörter) geteilt.",
                },
                {
                    title: "Mischen",
                    text: "Ein Zustand aus 4 Wörtern wird in 4 Runden × 16 Schritten gemischt. Jeder Schritt addiert eine Bitfunktion (F, G, H, I), ein Wort des Blocks und eine Konstante aus der Sinusfunktion, ⌊|sin i| × 2³²⌋, rotiert und addiert das Nachbarwort.",
                },
                { title: "Addieren", text: "Der gemischte Zustand wird zum Zustand vor dem Block addiert." },
                { title: "Ausgabe", text: "Die 4 Wörter, Little-Endian: 16 Byte." },
            ],
            security:
                "Wang Xiaoyun und andere veröffentlichten 2004 Kollisionen; ein gewöhnlicher Computer erzeugt heute eine in Sekunden bis Minuten. 2008 erzeugten Forscher mit einer MD5-Kollision ein gefälschtes Zertifikat einer Zertifizierungsstelle, und 2012 fälschte die Schadsoftware Flame auf dieselbe Weise eine Signatur von Microsoft. MD5 zeigt weiterhin, ob eine Datei versehentlich beschädigt wurde, aber nicht, ob jemand sie absichtlich verändert hat.",
            uses: "Prüfsummen auf Download-Seiten, Identifizieren von Dateien in älteren Systemen, Cache-Schlüssel.",
        },
        sha1: {
            by: "National Security Agency (NSA) der USA; ein NIST-Standard",
            summary:
                "Von den späten 1990er-Jahren an fast zwanzig Jahre lang die Standard-Hashfunktion der Internetsicherheit.",
            steps: [
                {
                    title: "Padding",
                    text: "Ein 1-Bit, Nullen, dann die ursprüngliche Länge als 64-Bit-Zahl, Big-Endian.",
                },
                {
                    title: "Aufteilen in Blöcke",
                    text: "Die Eingabe wird in Blöcke von 512 Bit (16 Wörter) geteilt.",
                },
                {
                    title: "Erweitern",
                    text: "Die 16 Wörter werden mit XOR und einer Rotation um 1 Bit auf 80 erweitert. Diese eine Rotation ist der Unterschied zum Vorgänger SHA-0.",
                },
                {
                    title: "Mischen",
                    text: "Ein Zustand aus 5 Wörtern (A–E) wird in 80 Schritten gemischt. Bitfunktion und Konstante wechseln alle 20 Schritte.",
                },
                { title: "Addieren", text: "Der gemischte Zustand wird zum Zustand vor dem Block addiert." },
                { title: "Ausgabe", text: "Die 5 Wörter, Big-Endian: 20 Byte." },
            ],
            security:
                "Google und das CWI veröffentlichten 2017 eine echte Kollision (zwei PDF-Dateien mit unterschiedlichem Inhalt), 2020 folgte eine Kollision mit frei gewählten Anfängen. Das NIST zieht SHA-1 bis 2030 vollständig zurück.",
            uses: "Commit-IDs in Git (SHA-1 mit zusätzlicher Kollisionserkennung), Hashes der Teilstücke in BitTorrent v1, alte Zertifikate.",
        },
        sha2: {
            by: "National Security Agency (NSA) der USA; ein NIST-Standard",
            summary:
                "Die heute am weitesten verbreitete Familie kryptografischer Hashfunktionen, in zwei Formen: die SHA-256-Form mit 32-Bit-Wörtern und die SHA-512-Form mit 64-Bit-Wörtern.",
            steps: [
                {
                    title: "Padding",
                    text: "Ein 1-Bit, Nullen, dann die ursprüngliche Länge, Big-Endian (64 Bit in der SHA-256-Form, 128 Bit in der SHA-512-Form).",
                },
                {
                    title: "Aufteilen in Blöcke",
                    text: "Blöcke von 512 Bit in der SHA-256-Form, von 1024 Bit in der SHA-512-Form – in beiden Fällen 16 Wörter.",
                },
                {
                    title: "Erweitern",
                    text: "Die 16 Wörter werden mit Rotationen, Verschiebungen und XOR auf 64 erweitert (80 in der SHA-512-Form).",
                },
                {
                    title: "Mischen",
                    text: "Ein Zustand aus 8 Wörtern (a–h) wird Runde für Runde gemischt. Addiert werden die Auswahlfunktion (Ch) und die Mehrheitsfunktion (Maj), XOR-Verknüpfungen dreier Rotationen (Σ), ein Wort des Blocks und eine Rundenkonstante aus den Kubikwurzeln der ersten Primzahlen.",
                },
                { title: "Addieren", text: "Der gemischte Zustand wird zum Zustand vor dem Block addiert." },
                {
                    title: "Ausgabe",
                    text: "Die 8 Wörter, Big-Endian; die kürzeren Varianten behalten nur den Anfang.",
                },
            ],
            security:
                "Es ist kein praktikabler Angriff bekannt. Allerdings lässt sich allein aus einem Wert der Wert der um weitere Daten verlängerten Eingabe berechnen (Längenerweiterung, engl. length extension). Ein Geheimnis, das der Eingabe vorangestellt wird, taugt deshalb nicht zur Authentifizierung – verwende dafür HMAC. SHA-384, SHA-512/224 und SHA-512/256, die einen großen Teil des Werts abschneiden, widerstehen diesem Angriff.",
            uses: "Prüfen von Downloads, TLS-Zertifikate und Code-Signaturen, Bitcoin (zweimal SHA-256), Linux-Pakete, das neue Repository-Format von Git.",
        },
        sha3: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche (das Keccak-Team)",
            summary:
                "Keccak, 2012 im Wettbewerb des NIST ausgewählt und zum Standard gemacht. Völlig anders aufgebaut als SHA-2, sodass ein Problem in SHA-2 nicht auch SHA-3 erschüttern würde.",
            steps: [
                {
                    title: "Padding",
                    text: "Trennbits werden angehängt (01 bei SHA-3, 1111 bei SHAKE), dann 1, Nullen und 1 bis zu einem Vielfachen der Rate r.",
                },
                {
                    title: "Aufsaugen (Absorbing)",
                    text: "Jeder Block (r Bit) wird per XOR mit dem vorderen Teil eines 1600-Bit-Zustands (5 × 5 Bahnen zu je 64 Bit, engl. lanes) verknüpft, den anschließend die Permutation Keccak-f mischt.",
                },
                {
                    title: "Keccak-f",
                    text: "24 Runden mit je fünf Schritten – θ (verteilt die Parität der Spalten), ρ (rotiert die Bahnen), π (ordnet die Bahnen um), χ (der einzige nichtlineare Schritt) und ι (eine Rundenkonstante).",
                },
                {
                    title: "Auspressen (Squeezing)",
                    text: "Der Wert wird aus dem vorderen Teil des Zustands gelesen. Wird mehr gebraucht, wird der Zustand erneut gemischt und weitergelesen – so liefert SHAKE so viel wie verlangt.",
                },
            ],
            security:
                "Es ist kein praktikabler Angriff bekannt. Der hintere Teil des Zustands, c, wird nie ausgegeben, daher funktioniert auch die Längenerweiterung nicht.",
            uses: "Die Post-Quanten-Standards ML-KEM und ML-DSA (die SHAKE und SHA-3 verwenden), neue Protokolle und Hardware.",
        },
        keccak: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche (das Keccak-Team)",
            summary:
                "Das ursprüngliche Keccak, wie es zum SHA-3-Wettbewerb eingereicht wurde. Es unterscheidet sich von SHA-3 in einem Byte des Paddings.",
            steps: [
                {
                    title: "Padding",
                    text: "Keine Trennbits – nur 1, Nullen und 1 (in Bytes 0x01 … 0x80). SHA-3 beginnt stattdessen mit 0x06.",
                },
                {
                    title: "Aufsaugen, Mischen, Auspressen",
                    text: "Genau wie bei SHA-3 – ein 1600-Bit-Zustand, 24 Runden der Permutation Keccak-f.",
                },
            ],
            security: "Wie bei SHA-3. Es ist kein praktikabler Angriff bekannt.",
            uses: "Ethereum – Adressen, Transaktions-Hashes und das keccak256 der Smart Contracts sind Keccak-256, nicht SHA3-256. Deshalb unterscheiden sich die Werte.",
        },
        blake2: {
            by: "Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn · Christian Winnerlein",
            summary: "BLAKE, ein SHA-3-Finalist, schneller gemacht: so sicher wie SHA-2 und schneller als MD5.",
            steps: [
                {
                    title: "Startwert",
                    text: "Der Startwert von SHA-2, per XOR mit einem Parameterblock verknüpft (Ausgabelänge, Schlüssellänge und so weiter).",
                },
                {
                    title: "Aufteilen in Blöcke",
                    text: "128 Byte bei BLAKE2b, 64 Byte bei BLAKE2s. Der letzte Block wird mit Nullen aufgefüllt; eine Länge wird nicht geschrieben.",
                },
                {
                    title: "Vorbereiten",
                    text: "Die 8 Wörter des Zustands und die 8 des Startwerts bilden einen Arbeitsbereich aus 16 Wörtern. Per XOR kommen t, die Zahl der bisher verarbeiteten Bytes, und – beim letzten Block – die Markierung als letzter Block hinzu.",
                },
                {
                    title: "Mischen",
                    text: "Jede Runde wendet die Funktion G (Additionen, Rotationen und XOR-Verknüpfungen aus der Stromchiffre ChaCha) 4-mal auf die Spalten und 4-mal auf die Diagonalen an. Die Wörter des Blocks gehen in einer Reihenfolge ein, die für jede Runde festgelegt ist.",
                },
                {
                    title: "Ausgabe",
                    text: "Die beiden Hälften des Arbeitsbereichs werden per XOR mit dem Zustand verknüpft; am Ende wird der Zustand Little-Endian geschrieben.",
                },
            ],
            security:
                "Es ist kein praktikabler Angriff bekannt. Ein Modus, der direkt einen Schlüssel annimmt, macht BLAKE2 auch ohne HMAC zu einem MAC (hier wird wie bei den anderen Algorithmen HMAC berechnet).",
            uses: "Im Inneren der Passwort-Hashfunktion Argon2, im VPN WireGuard (BLAKE2s), als Standard-Hashfunktion von libsodium.",
        },
        blake3: {
            by: "Jack O'Connor · Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn",
            summary:
                "BLAKE2s, zu einem Baum umgebaut: Je länger die Eingabe, desto mehr davon wird gleichzeitig auf mehreren Kernen und mit SIMD berechnet.",
            steps: [
                {
                    title: "Chunks",
                    text: "Die Eingabe wird in Chunks von 1 KiB geteilt; in jedem Chunk werden 16 Blöcke zu je 64 Byte nacheinander komprimiert.",
                },
                {
                    title: "Komprimieren",
                    text: "Die Kompressionsfunktion von BLAKE2s, auf 7 Runden gekürzt; sie erhält zusätzlich die Länge des Blocks, die Nummer des Chunks sowie Markierungen für Anfang und Ende.",
                },
                {
                    title: "Baum",
                    text: "Die Werte der Chunks (je 8 Wörter) werden paarweise zu Elternknoten komprimiert, Ebene für Ebene, bis nur einer übrig ist.",
                },
                {
                    title: "Ausgabe",
                    text: "Der Wert wird aus dem Wurzelknoten gelesen. Wer mit steigendem Zähler weiterliest, erhält einen Wert beliebiger Länge (hier 256 Bit).",
                },
            ],
            security:
                "Es ist kein praktikabler Angriff bekannt. Die Rundenzahl wurde auf 7 gekürzt, doch die bekannten Angriffe erreichen deutlich weniger Runden.",
            uses: "Prüfsummen in OpenZFS, Build-Caches wie ccache, schnelles Prüfen großer Dateien.",
        },
        ripemd: {
            by: "Hans Dobbertin · Antoon Bosselaers · Bart Preneel (das europäische RIPE-Projekt)",
            summary:
                "Eine von europäischen Wissenschaftlern in einem offenen Verfahren entworfene Hashfunktion; sie teilt den Zustand in zwei Stränge, die getrennt gemischt werden.",
            steps: [
                {
                    title: "Padding",
                    text: "Wie bei MD4 – ein 1-Bit, Nullen, die ursprüngliche Länge als 64-Bit-Zahl, Little-Endian.",
                },
                {
                    title: "Zwei Stränge",
                    text: "Für jeden Block wird der Zustand in zwei Stränge kopiert, die nebeneinander mit unterschiedlichen Bitfunktionen, Wortreihenfolgen und Konstanten gemischt werden.",
                },
                {
                    title: "Mischen",
                    text: "5 Runden × 16 Schritte je Strang bei RIPEMD-160 und RIPEMD-320, 4 Runden × 16 Schritte bei RIPEMD-256.",
                },
                {
                    title: "Zusammenführen",
                    text: "RIPEMD-160 addiert die Ergebnisse der beiden Stränge über Kreuz zu einem Zustand aus 5 Wörtern.",
                },
                { title: "Ausgabe", text: "Der Zustand, Little-Endian." },
            ],
            security:
                "Gegen RIPEMD-160 ist kein praktikabler Angriff bekannt. Mit einem 160-Bit-Wert ist die Reserve gegen Kollisionen (etwa 2⁸⁰ Berechnungen) nach heutigen Maßstäben aber eher knapp.",
            uses: "Bitcoin-Adressen (der SHA-256-Wert eines öffentlichen Schlüssels, anschließend durch RIPEMD-160 geschickt – HASH160), älteres OpenPGP.",
        },
        whirlpool: {
            by: "Vincent Rijmen (Mitentwickler von AES) · Paulo S. L. M. Barreto",
            summary: "Eine Hashfunktion auf der Grundlage einer 512-Bit-Blockchiffre, die AES ähnelt.",
            steps: [
                {
                    title: "Padding",
                    text: "Ein 1-Bit, Nullen, dann die ursprüngliche Länge als 256-Bit-Zahl.",
                },
                { title: "Aufteilen in Blöcke", text: "Die Eingabe wird in Blöcke von 512 Bit geteilt." },
                {
                    title: "Verschlüsseln",
                    text: "Jeder Block wird mit W, einer 512-Bit-Blockchiffre, verschlüsselt; der bisherige Zustand dient als Schlüssel.",
                },
                {
                    title: "W",
                    text: "10 Runden auf einer 8 × 8-Matrix aus Bytes – Bytes ersetzen, Spalten verschieben, Zeilen mischen, Schlüssel addieren.",
                },
                {
                    title: "Miyaguchi–Preneel",
                    text: "Der Geheimtext wird per XOR mit dem Block und dem bisherigen Zustand verknüpft; das ergibt den neuen Zustand.",
                },
                { title: "Ausgabe", text: "Der letzte Zustand: 64 Byte." },
            ],
            security: "Es ist kein praktikabler Angriff bekannt.",
            uses: "Schlüsselableitung in VeraCrypt (eine der Wahlmöglichkeiten), Systeme, die der ISO/IEC-Norm folgen.",
        },
        sm3: {
            by: "Staatliche Kryptografieverwaltung Chinas (OSCCA)",
            summary:
                "Die Hashfunktion der chinesischen Standards für kommerzielle Kryptografie; so groß wie SHA-256 und sehr ähnlich aufgebaut.",
            steps: [
                {
                    title: "Padding",
                    text: "Wie bei SHA-256 – ein 1-Bit, Nullen, die ursprüngliche Länge als 64-Bit-Zahl, Big-Endian.",
                },
                {
                    title: "Erweitern",
                    text: "Die 16 Wörter werden auf 132 erweitert (68 + 64).",
                },
                {
                    title: "Mischen",
                    text: "Ein Zustand aus 8 Wörtern wird in 64 Runden gemischt. Die ersten 16 Runden und die letzten 48 haben unterschiedliche Bitfunktionen und Konstanten.",
                },
                {
                    title: "Zusammenführen",
                    text: "Der gemischte Zustand wird per XOR mit dem Zustand vor dem Block verknüpft (SHA-256 addiert ihn).",
                },
                { title: "Ausgabe", text: "Die 8 Wörter, Big-Endian: 32 Byte." },
            ],
            security: "Es ist kein praktikabler Angriff bekannt.",
            uses: "Chinesische kommerzielle Kryptografie wie SM2-Signaturen und TLCP, Zahlungsverkehr und Zertifikate in China.",
        },
        crc: {
            by: "W. Wesley Peterson (1961) — das Prinzip der zyklischen Redundanzprüfung",
            summary:
                "Der Rest, der bleibt, wenn die als binäres Polynom gelesene Eingabe durch ein festes Polynom geteilt wird. Breite, Polynom, Startwert, Bitreihenfolge und abschließendes XOR bilden zusammen ein Modell.",
            steps: [
                {
                    title: "Register",
                    text: "Ein Register von der Breite des Werts (16, 32 oder 64 Bit) wird mit dem Startwert gefüllt.",
                },
                {
                    title: "Hineinschieben",
                    text: "Die Bits der Eingabe werden einzeln hineingeschoben. Ein reflektiertes Modell nimmt von jedem Byte das niederwertigste Bit zuerst.",
                },
                {
                    title: "Dividieren",
                    text: "Immer wenn das herausgeschobene Bit 1 ist, wird das Register per XOR mit dem Polynom verknüpft – eine binäre Division ohne Übertrag. In der Praxis verarbeiten vorab berechnete Tabellen mehrere Bytes auf einmal.",
                },
                {
                    title: "Ausgabe",
                    text: "Der verbleibende Rest, per XOR mit dem abschließenden XOR-Wert verknüpft.",
                },
            ],
            security:
                "Keinerlei Sicherheit: Wer das Polynom kennt, erzeugt leicht eine Eingabe mit jedem gewünschten Wert. Ein n-Bit-CRC erkennt aber jeden Fehler, der sich auf einen Abschnitt von höchstens n Bit beschränkt.",
            uses: "Fehlererkennung bei Datenübertragung und Speicherung.",
        },
        adler32: {
            by: "Mark Adler (zlib)",
            summary: "Eine Prüfsumme, die sich schneller berechnen lassen sollte als CRC-32.",
            steps: [
                { title: "Start", text: "A beginnt bei 1 und B bei 0." },
                {
                    title: "Addieren",
                    text: "Für jedes Byte wird das Byte zu A und das neue A zu B addiert, beides modulo 65521 (die größte Primzahl unter 2¹⁶).",
                },
                { title: "Ausgabe", text: "B als die oberen 16 Bit und A als die unteren 16: 32 Bit." },
            ],
            security:
                "Keinerlei Sicherheit. Bei kurzen Eingaben sind die Werte nicht gleichmäßig verteilt, daher erkennt Adler-32 weniger Fehler als CRC-32. Dafür ist es sehr schnell.",
            uses: "Das zlib-Format (der Prüfwert am Ende eines Datenstroms), Grundlage der rollenden Prüfsumme von rsync.",
        },
        xxhash: {
            by: "Yann Collet (Entwickler von LZ4 und Zstandard)",
            summary:
                "Nicht kryptografische Hashfunktionen, die annähernd so schnell laufen sollen, wie sich Speicher lesen lässt.",
            steps: [
                {
                    title: "Streifen (Stripes)",
                    text: "Die Eingabe wird in Streifen geschnitten – 16 Byte bei XXH32, 32 Byte bei XXH64, 64 Byte bei XXH3.",
                },
                {
                    title: "Bahnen (Lanes)",
                    text: "Jeder Streifen wird in Bahnen geteilt, eine je Akkumulator; jede wird mit einer großen Primzahl multipliziert und rotiert. Die Bahnen warten nie aufeinander, daher berechnet die CPU sie gleichzeitig.",
                },
                {
                    title: "Zusammenführen",
                    text: "Die Akkumulatoren werden rotiert und addiert, dann gehen die übrigen Bytes ein, die für einen Streifen nicht reichen.",
                },
                {
                    title: "Verteilen",
                    text: "Multiplikationen, Verschiebungen und XOR-Verknüpfungen verteilen die Bits gleichmäßig (Lawineneffekt).",
                },
            ],
            security:
                "Kryptografisch nicht sicher: Eingaben mit demselben Wert lassen sich absichtlich erzeugen. Das Ziel sind wenige zufällige Kollisionen bei hoher Geschwindigkeit.",
            uses: "Frame-Prüfsummen in LZ4 und Zstandard, Datenbanken (RocksDB), Hashtabellen und Duplikatsuche.",
        },
    },
    notes: {
        sha224: "SHA-256 mit anderem Startwert; vom Wert bleiben nur die ersten 224 Bit.",
        sha256: "Die Grundform der Familie – 32-Bit-Wörter, 512-Bit-Blöcke, 64 Runden.",
        sha384: "SHA-512 mit anderem Startwert; vom Wert bleiben nur die ersten 384 Bit.",
        sha512: "64-Bit-Wörter, 1024-Bit-Blöcke, 80 Runden. Auf 64-Bit-Computern oft schneller als SHA-256.",
        "sha512-224":
            "SHA-512, mit anderem Startwert berechnet; es bleiben die ersten 224 Bit. Der Startwert entsteht durch Hashen des Texts „SHA-512/224“.",
        "sha512-256":
            "Auf dieselbe Weise gebildet; es bleiben die ersten 256 Bit. So lang wie SHA-256, aber auf 64-Bit-Computern schneller und widerstandsfähig gegen Längenerweiterung.",
        "sha3-224":
            "Ein Wert so lang wie der von SHA-224. Bei einer Kapazität von 448 Bit ist die Rate die größte der vier.",
        "sha3-256": "Ein Wert so lang wie der von SHA-256 – die meistgenutzte Variante von SHA-3.",
        "sha3-384": "Ein Wert so lang wie der von SHA-384.",
        "sha3-512":
            "Ein Wert so lang wie der von SHA-512. Bei einer Kapazität von 1024 Bit ist die Rate die kleinste, und diese Variante ist die langsamste.",
        shake128:
            "Eine Ausgabe frei wählbarer Länge (eine XOF); hier 256 Bit. Die Kapazität von 256 Bit ergibt 128 Bit Sicherheit.",
        shake256: "Hier 512 Bit. Die Kapazität von 512 Bit ergibt 256 Bit Sicherheit.",
        keccak224: "So groß wie SHA3-224; nur das Padding unterscheidet sich.",
        keccak256: "Das keccak256, das Ethereum verwendet. So groß wie SHA3-256; nur das Padding unterscheidet sich.",
        keccak384: "So groß wie SHA3-384; nur das Padding unterscheidet sich.",
        keccak512: "So groß wie SHA3-512; nur das Padding unterscheidet sich.",
        blake2b512: "Für 64-Bit-Computer – 64-Bit-Wörter, 128-Byte-Blöcke, 12 Runden.",
        blake2s256: "Für 32-Bit-Computer und kleine Geräte – 32-Bit-Wörter, 64-Byte-Blöcke, 10 Runden.",
        ripemd160:
            "Die Grundform der Familie. Die beiden Stränge werden am Ende über Kreuz zu 160 Bit zusammengeführt.",
        ripemd256:
            "RIPEMD-128 in doppelter Breite. Die beiden Stränge werden am Ende nicht zusammengeführt; stattdessen tauschen sie nach jeder Runde ein Wort. Der Wert ist länger, doch nach Angabe der Entwickler ist die Sicherheit dieselbe wie bei RIPEMD-128.",
        ripemd320: "RIPEMD-160, auf dieselbe Weise verbreitert. Die Sicherheit ist dieselbe wie bei RIPEMD-160.",
        "crc16-arc": "Verwendet in der Bisync-Übertragung von IBM und in ARC- und LHA-Archiven.",
        "crc16-ccitt-false":
            "„CCITT-FALSE“ ist ein verbreiteter Spitzname; im CRC-Katalog heißt das Modell CRC-16/IBM-3740. Häufig in eingebetteten Systemen und Kommunikationsgeräten.",
        "crc16-modbus": "Fehlerprüfung in Modbus RTU, einem Industrieprotokoll.",
        "crc16-xmodem": "Dateiübertragungen mit XMODEM und ZMODEM.",
        crc32: "zip, gzip, PNG, Ethernet. Das ist meist gemeint, wenn von „CRC32“ die Rede ist.",
        crc32c: "iSCSI, ext4, Btrfs. Intel-CPUs berechnen den Wert direkt mit einem SSE4.2-Befehl.",
        "crc64-xz": "Der Prüfwert des xz-Formats.",
        xxh32: "4 Bahnen zu je 32 Bit, Streifen von 16 Byte. Die Frame-Prüfsumme von LZ4.",
        xxh64: "4 Bahnen zu je 64 Bit, Streifen von 32 Byte; auf 64-Bit-Computern schneller als XXH32. Die Frame-Prüfsumme von Zstandard.",
        "xxh3-64":
            "8 Akkumulatoren zu je 64 Bit und ein 192 Byte langes Geheimnis (Secret), jeweils 64 Byte auf einmal. Sehr schnell mit SIMD, auch bei kurzen Eingaben.",
        "xxh3-128":
            "Die 128-Bit-Variante von XXH3 – selbst unter Milliarden von Werten praktisch keine zufälligen Kollisionen.",
    },
};
