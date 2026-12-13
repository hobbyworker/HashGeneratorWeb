// The algorithms explained, in Dutch — the keys and the placeholders follow en.ts.

import type { Explanation } from "./en";

export const nl: Explanation = {
    labels: {
        list: "Algoritmes",
        kindOf: "{kind} · {bits} · {family}-familie",
        useIt: "Gebruik voor de berekening",
        structure: "Structuur",
        block: "Blok",
        blockValue: "{bits} bits ({bytes} bytes)",
        byteAtATime: "Byte voor byte",
        rounds: "Rondes",
        roundsValue: "{rounds}",
        roundsSteps: "{rounds} rondes × {steps} stappen",
        state: "Toestand",
        stateValue: "{words} woorden van {bits} bits",
        rateCapacity: "Rate · capaciteit",
        rateCapacityValue: "{rate} bits · {capacity} bits",
        polynomial: "Polynoom",
        init: "Beginwaarde",
        bitOrder: "Bitvolgorde",
        reflected: "Minst significante bit eerst (gespiegeld)",
        notReflected: "Meest significante bit eerst",
        xorout: "Afsluitende XOR",
        published: "Gepubliceerd",
        year: "{year}",
        by: "Ontworpen door",
        standard: "Vastgelegd in",
        howItWorks: "Zo wordt het berekend",
        security: "Veiligheid",
        uses: "Waar het wordt gebruikt",
        family: "Dezelfde familie",
    },
    overview: {
        title: "Wat een hash is",
        intro: [
            "Een hashfunctie neemt invoer van willekeurige lengte en geeft altijd een waarde van dezelfde lengte. Dezelfde invoer geeft altijd dezelfde waarde, en invoer die maar één bit verschilt, geeft een totaal andere.",
            "Daarom werkt een hashwaarde als de vingerafdruk van een bestand. Komt de waarde van een gedownload bestand overeen met de waarde op de downloadpagina, dan is het bestand onderweg niet veranderd.",
            "De invoer is niet uit de hashwaarde terug te halen. Een hash is geen versleuteling.",
        ],
        kindsTitle: "Drie soorten",
        kinds: {
            cryptographic:
                "Niemand mag met opzet een andere invoer met dezelfde waarde kunnen maken. Gebruikt voor digitale handtekeningen, certificaten en het controleren van bestanden.",
            checksum:
                "Vangen snel fouten op die per ongeluk ontstaan bij overdracht of opslag. Ze houden niemand tegen die de gegevens met opzet verandert.",
            fast: "Gebruikt waar snelheid telt – hashtabellen, duplicaten zoeken, cachesleutels. Niet cryptografisch veilig.",
        },
        adviceTitle: "Welke kies je?",
        advice: {
            download: {
                title: "Een gedownload bestand controleren",
                text: "Kies het algoritme dat de pagina noemt. Noemt die er geen:",
            },
            new: { title: "Een nieuwe waarde vastleggen", text: "Nu veel gebruikt en veilig:" },
            errors: { title: "Alleen toevallige fouten opvangen", text: "Dezelfde waarde als bij zip en PNG:" },
            fast: { title: "Veel bestanden snel vergelijken", text: "Niet voor beveiliging, maar wel heel snel:" },
            avoid: {
                title: "Te vermijden",
                text: "Voor deze algoritmes zijn daadwerkelijk botsingen gemaakt. Gebruik ze alleen om met oude waarden te vergelijken:",
            },
            passwords: {
                title: "Wachtwoorden opslaan",
                text: "Geen van deze algoritmes is daarvoor geschikt. Gebruik een wachtwoordhash die met opzet traag is gemaakt, zoals bcrypt, scrypt of Argon2.",
            },
        },
    },
    structures: {
        iterated: {
            name: "Herhaalde compressie + controlesom",
            caption:
                "De blokken gaan een voor een door de compressiefunctie f, en daarna nog één blok: een controlesom van de hele invoer.",
        },
        "merkle-damgard": {
            name: "Merkle–Damgård",
            caption:
                "De blokken gaan een voor een door de compressiefunctie f. f neemt de toestand tot dusver en een blok en geeft de nieuwe toestand. Het laatste blok bevat de lengte van de invoer.",
        },
        haifa: {
            name: "HAIFA (Merkle–Damgård met een teller)",
            caption:
                "f krijgt ook t mee, het aantal tot dusver verwerkte bytes, en het laatste blok wordt als laatste gemarkeerd. De lengte wordt niet apart weggeschreven.",
        },
        sponge: {
            name: "Sponsconstructie (sponge)",
            caption:
                "Elk blok wordt met XOR gecombineerd met het voorste deel r (de rate) van de toestand, waarna de permutatie f de toestand mengt (absorberen). Na het laatste blok wordt de waarde uit r gelezen (uitknijpen, Engels: squeezing). De invoer raakt het achterste deel c (de capaciteit) nooit rechtstreeks.",
        },
        tree: {
            name: "Boom",
            caption:
                "Elk stuk (chunk) van 1 KiB wordt apart gecomprimeerd, en de waarden worden twee aan twee samengevoegd, laag na laag, tot er één over is. De chunks kunnen tegelijk worden berekend.",
        },
        crc: {
            name: "Polynoomdeling",
            caption:
                "De bits van de invoer worden een register in geschoven; telkens als de uitgeschoven bit 1 is, wordt het register met XOR gecombineerd met het polynoom. De rest die aan het eind overblijft, is de waarde.",
        },
        sums: {
            name: "Twee sommen",
            caption:
                "A telt de bytes op en B telt de waarden van A op (elk modulo 65521). De waarde is B gevolgd door A.",
        },
        lanes: {
            name: "Banen (lanes)",
            caption:
                "De invoer wordt in stroken (stripes) geknipt, over meerdere accumulatoren verdeeld en gemengd door vermenigvuldiging en rotatie. Aan het eind worden de accumulatoren samengevoegd en de bits gelijkmatig verspreid.",
        },
    },
    families: {
        md2: {
            by: "Ronald Rivest (MIT)",
            summary: "Een vroege hash voor 8-bits computers; alles wordt byte voor byte berekend.",
            steps: [
                {
                    title: "Padding",
                    text: "Om de lengte een veelvoud van 16 bytes te maken, worden n bytes met de waarde n toegevoegd, waarbij n het aantal ontbrekende bytes is (1 tot en met 16).",
                },
                {
                    title: "Controlesom",
                    text: "Over de hele invoer wordt een controlesom van 16 bytes berekend en als extra blok toegevoegd.",
                },
                {
                    title: "Mengen",
                    text: "De toestand tot dusver (16 bytes) en het blok vormen een werkgebied van 48 bytes. 18 rondes lang wordt elke byte daarvan vervangen via een substitutietabel van 256 bytes die uit de cijfers van π is gemaakt.",
                },
                { title: "Uitvoer", text: "De eerste 16 bytes van de toestand zijn de waarde." },
            ],
            security:
                "In de compressiefunctie zijn botsingen gevonden, en er zijn preimage-aanvallen bekend. Sinds RFC 6149 (2011) heeft MD2 de status ‘historisch’. Gebruik MD2 alleen om met oude waarden te vergelijken.",
            uses: "PEM-mailversleuteling uit het begin van de jaren negentig en handtekeningen van oude X.509-certificaten.",
        },
        md4: {
            by: "Ronald Rivest (MIT)",
            summary:
                "Een hash die snel moest zijn op 32-bits computers; MD5, SHA-1 en RIPEMD volgen allemaal deze opzet.",
            steps: [
                {
                    title: "Padding",
                    text: "Er wordt een 1-bit toegevoegd, dan nullen tot de lengte 64 bits onder een veelvoud van 512 bits ligt, en dan de oorspronkelijke lengte in bits als 64-bits getal, little-endian.",
                },
                {
                    title: "Opdelen in blokken",
                    text: "De invoer wordt in blokken van 512 bits (16 woorden) geknipt.",
                },
                {
                    title: "Mengen",
                    text: "Een toestand van 4 woorden (A, B, C, D) wordt gemengd in 3 rondes × 16 stappen. Elke ronde heeft een eigen bitfunctie (keuze, meerderheid, XOR); elke stap telt er een woord van het blok bij op en roteert naar links. De tweede en de derde ronde tellen er ook constanten uit √2 en √3 bij op.",
                },
                {
                    title: "Optellen",
                    text: "De gemengde toestand wordt opgeteld bij de toestand van vóór het blok.",
                },
                { title: "Uitvoer", text: "De 4 woorden, little-endian: 16 bytes." },
            ],
            security:
                "Hans Dobbertin vond in 1995 een botsing; inmiddels zijn botsingen zo eenvoudig te vinden dat ze met de hand te berekenen zijn. Sinds RFC 6150 (2011) heeft MD4 de status ‘historisch’.",
            uses: "NTLM-wachtwoordhashes van Windows, bestandshashes van eDonkey en eMule (ed2k).",
        },
        md5: {
            by: "Ronald Rivest (MIT)",
            summary: "Een voorzichtigere versie van MD4, lange tijd de meest gebruikte hash.",
            steps: [
                {
                    title: "Padding",
                    text: "Zoals bij MD4 – een 1-bit, nullen, de oorspronkelijke lengte als 64-bits getal, little-endian.",
                },
                {
                    title: "Opdelen in blokken",
                    text: "De invoer wordt in blokken van 512 bits (16 woorden) geknipt.",
                },
                {
                    title: "Mengen",
                    text: "Een toestand van 4 woorden wordt gemengd in 4 rondes × 16 stappen. In elke stap worden een bitfunctie (F, G, H, I), een woord van het blok en een constante uit de sinusfunctie, ⌊|sin i| × 2³²⌋, opgeteld; daarna wordt er geroteerd en wordt het naburige woord erbij opgeteld.",
                },
                {
                    title: "Optellen",
                    text: "De gemengde toestand wordt opgeteld bij de toestand van vóór het blok.",
                },
                { title: "Uitvoer", text: "De 4 woorden, little-endian: 16 bytes." },
            ],
            security:
                "Wang Xiaoyun en anderen publiceerden in 2004 botsingen; een gewone computer maakt er nu een in seconden tot minuten. In 2008 maakten onderzoekers met een MD5-botsing een vervalst certificaat van een certificaatautoriteit, en in 2012 vervalste de malware Flame op dezelfde manier een handtekening van Microsoft. Aan een MD5-waarde zie je nog wel of een bestand per ongeluk is beschadigd, maar niet of iemand het met opzet heeft veranderd.",
            uses: "Controlesommen op downloadpagina's, bestanden herkennen in oudere systemen, cachesleutels.",
        },
        sha1: {
            by: "De Amerikaanse National Security Agency (NSA); een NIST-standaard",
            summary: "Vanaf eind jaren negentig bijna twintig jaar lang de standaardhash van internetbeveiliging.",
            steps: [
                {
                    title: "Padding",
                    text: "Een 1-bit, nullen, dan de oorspronkelijke lengte als 64-bits getal, big-endian.",
                },
                {
                    title: "Opdelen in blokken",
                    text: "De invoer wordt in blokken van 512 bits (16 woorden) geknipt.",
                },
                {
                    title: "Uitbreiden",
                    text: "De 16 woorden worden met XOR en een rotatie over 1 bit uitgebreid tot 80. Die ene rotatie is het verschil met de voorganger SHA-0.",
                },
                {
                    title: "Mengen",
                    text: "Een toestand van 5 woorden (A–E) wordt gemengd in 80 stappen. De bitfunctie en de constante wisselen om de 20 stappen.",
                },
                {
                    title: "Optellen",
                    text: "De gemengde toestand wordt opgeteld bij de toestand van vóór het blok.",
                },
                { title: "Uitvoer", text: "De 5 woorden, big-endian: 20 bytes." },
            ],
            security:
                "Google en het CWI publiceerden in 2017 een echte botsing (twee PDF-bestanden met verschillende inhoud), en in 2020 volgde een botsing met vrij gekozen beginstukken. Het NIST faseert SHA-1 uiterlijk in 2030 volledig uit.",
            uses: "Commit-ID's in Git (SHA-1 met extra botsingsdetectie), hashes van de stukken in BitTorrent v1, oude certificaten.",
        },
        sha2: {
            by: "De Amerikaanse National Security Agency (NSA); een NIST-standaard",
            summary:
                "De meest gebruikte familie cryptografische hashes van dit moment, in twee vormen: die van SHA-256 met 32-bits woorden en die van SHA-512 met 64-bits woorden.",
            steps: [
                {
                    title: "Padding",
                    text: "Een 1-bit, nullen, dan de oorspronkelijke lengte, big-endian (64 bits in de vorm van SHA-256, 128 bits in die van SHA-512).",
                },
                {
                    title: "Opdelen in blokken",
                    text: "Blokken van 512 bits in de vorm van SHA-256, van 1024 bits in die van SHA-512 – in beide gevallen 16 woorden.",
                },
                {
                    title: "Uitbreiden",
                    text: "De 16 woorden worden met rotaties, verschuivingen en XOR uitgebreid tot 64 (80 in de vorm van SHA-512).",
                },
                {
                    title: "Mengen",
                    text: "Een toestand van 8 woorden (a–h) wordt ronde na ronde gemengd. Daarbij worden opgeteld: de keuzefunctie (Ch) en de meerderheidsfunctie (Maj), XOR's van drie rotaties (Σ), een woord van het blok en een rondeconstante uit de derdemachtswortels van de eerste priemgetallen.",
                },
                {
                    title: "Optellen",
                    text: "De gemengde toestand wordt opgeteld bij de toestand van vóór het blok.",
                },
                {
                    title: "Uitvoer",
                    text: "De 8 woorden, big-endian; de kortere versies houden alleen het begin.",
                },
            ],
            security:
                "Er is geen praktische aanval bekend. Maar met alleen een waarde is de waarde te berekenen van dezelfde invoer met iets erachter (lengte-extensie, Engels: length extension). Een geheim dat vóór de invoer wordt gezet, mag daarom niet worden gebruikt om te authenticeren – gebruik daarvoor HMAC. SHA-384, SHA-512/224 en SHA-512/256, die een groot deel van de waarde weglaten, zijn bestand tegen deze aanval.",
            uses: "Downloads controleren, TLS-certificaten en het ondertekenen van code, Bitcoin (twee keer SHA-256), Linux-pakketten, het nieuwe repository-formaat van Git.",
        },
        sha3: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche (het Keccak-team)",
            summary:
                "Keccak, in 2012 gekozen in de wedstrijd van het NIST en tot standaard gemaakt. Heel anders opgebouwd dan SHA-2, zodat een probleem in SHA-2 niet ook SHA-3 aan het wankelen brengt.",
            steps: [
                {
                    title: "Padding",
                    text: "Er worden scheidingsbits toegevoegd (01 bij SHA-3, 1111 bij SHAKE), dan 1, nullen en 1 tot een veelvoud van de rate r.",
                },
                {
                    title: "Absorberen",
                    text: "Elk blok (r bits) wordt met XOR gecombineerd met het voorste deel van een toestand van 1600 bits (5 × 5 banen van 64 bits, Engels: lanes), die daarna door de permutatie Keccak-f wordt gemengd.",
                },
                {
                    title: "Keccak-f",
                    text: "24 rondes van elk vijf stappen – θ (verspreidt de pariteit van de kolommen), ρ (roteert de banen), π (verplaatst de banen), χ (de enige niet-lineaire stap) en ι (een rondeconstante).",
                },
                {
                    title: "Uitknijpen (squeezing)",
                    text: "De waarde wordt uit het voorste deel van de toestand gelezen. Is er meer nodig, dan wordt de toestand opnieuw gemengd en wordt er verder gelezen – zo geeft SHAKE zoveel als er wordt gevraagd.",
                },
            ],
            security:
                "Er is geen praktische aanval bekend. Het achterste deel van de toestand, c, komt nooit naar buiten, dus lengte-extensie werkt ook niet.",
            uses: "De post-kwantumstandaarden ML-KEM en ML-DSA (die SHAKE en SHA-3 gebruiken), nieuwe protocollen en hardware.",
        },
        keccak: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche (het Keccak-team)",
            summary:
                "Het oorspronkelijke Keccak, zoals ingediend voor de SHA-3-wedstrijd. Het verschilt van SHA-3 in één byte van de padding.",
            steps: [
                {
                    title: "Padding",
                    text: "Geen scheidingsbits – alleen 1, nullen en 1 (in bytes 0x01 … 0x80). SHA-3 begint in plaats daarvan met 0x06.",
                },
                {
                    title: "Absorberen, mengen, uitknijpen",
                    text: "Precies zoals bij SHA-3 – een toestand van 1600 bits, 24 rondes van de permutatie Keccak-f.",
                },
            ],
            security: "Hetzelfde als bij SHA-3. Er is geen praktische aanval bekend.",
            uses: "Ethereum – adressen, transactiehashes en de keccak256 van smart contracts zijn Keccak-256, niet SHA3-256. Daarom verschillen de waarden.",
        },
        blake2: {
            by: "Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn · Christian Winnerlein",
            summary:
                "BLAKE, een finalist van de SHA-3-wedstrijd, sneller gemaakt: even veilig als SHA-2 en sneller dan MD5.",
            steps: [
                {
                    title: "Beginwaarde",
                    text: "De beginwaarde van SHA-2, met XOR gecombineerd met een parameterblok (de uitvoerlengte, de sleutellengte enzovoort).",
                },
                {
                    title: "Opdelen in blokken",
                    text: "128 bytes bij BLAKE2b, 64 bytes bij BLAKE2s. Het laatste blok wordt met nullen aangevuld; er wordt geen lengte weggeschreven.",
                },
                {
                    title: "Voorbereiden",
                    text: "De 8 woorden van de toestand en de 8 van de beginwaarde vormen een werkgebied van 16 woorden. Dat wordt met XOR gecombineerd met t, het aantal tot dusver verwerkte bytes, en – bij het laatste blok – met een markering dat dit het laatste blok is.",
                },
                {
                    title: "Mengen",
                    text: "Elke ronde voert de functie G (optellingen, rotaties en XOR's uit het stroomcijfer ChaCha) 4 keer uit op de kolommen en 4 keer op de diagonalen. De woorden van het blok gaan erin in een volgorde die per ronde vastligt.",
                },
                {
                    title: "Uitvoer",
                    text: "De twee helften van het werkgebied worden met XOR gecombineerd met de toestand, die aan het eind little-endian wordt weggeschreven.",
                },
            ],
            security:
                "Er is geen praktische aanval bekend. Een modus die rechtstreeks een sleutel aanneemt, maakt van BLAKE2 ook zonder HMAC een MAC (hier wordt net als bij de andere algoritmes HMAC berekend).",
            uses: "Binnenin de wachtwoordhash Argon2, de VPN WireGuard (BLAKE2s), de standaardhash van libsodium.",
        },
        blake3: {
            by: "Jack O'Connor · Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn",
            summary:
                "BLAKE2s omgebouwd tot een boom: hoe langer de invoer, hoe meer ervan tegelijk wordt berekend op meerdere processorkernen en met SIMD.",
            steps: [
                {
                    title: "Chunks",
                    text: "De invoer wordt in chunks van 1 KiB geknipt; in elke chunk worden 16 blokken van 64 bytes een voor een gecomprimeerd.",
                },
                {
                    title: "Comprimeren",
                    text: "De compressiefunctie van BLAKE2s, ingekort tot 7 rondes; die krijgt ook de lengte van het blok, het nummer van de chunk en markeringen voor begin en eind mee.",
                },
                {
                    title: "Boom",
                    text: "De waarden van de chunks (elk 8 woorden) worden twee aan twee gecomprimeerd tot bovenliggende knopen, laag na laag, tot er één over is.",
                },
                {
                    title: "Uitvoer",
                    text: "De waarde wordt uit de wortelknoop gelezen. Verder lezen met een oplopende teller geeft een waarde die zo lang is als nodig (hier 256 bits).",
                },
            ],
            security:
                "Er is geen praktische aanval bekend. Het aantal rondes is teruggebracht tot 7, maar de bekende aanvallen komen lang niet zo ver.",
            uses: "Controlesommen in OpenZFS, buildcaches zoals ccache, grote bestanden snel controleren.",
        },
        ripemd: {
            by: "Hans Dobbertin · Antoon Bosselaers · Bart Preneel (het Europese RIPE-project)",
            summary:
                "Een hash die in alle openheid door Europese academici is ontworpen; de toestand wordt in twee lijnen gesplitst die apart worden gemengd.",
            steps: [
                {
                    title: "Padding",
                    text: "Zoals bij MD4 – een 1-bit, nullen, de oorspronkelijke lengte als 64-bits getal, little-endian.",
                },
                {
                    title: "Twee lijnen",
                    text: "Voor elk blok wordt de toestand naar twee lijnen gekopieerd, die naast elkaar worden gemengd met verschillende bitfuncties, woordvolgordes en constanten.",
                },
                {
                    title: "Mengen",
                    text: "5 rondes × 16 stappen per lijn bij RIPEMD-160 en RIPEMD-320, 4 rondes × 16 stappen bij RIPEMD-256.",
                },
                {
                    title: "Samenvoegen",
                    text: "RIPEMD-160 telt de uitkomsten van de twee lijnen kruiselings op tot een toestand van 5 woorden.",
                },
                { title: "Uitvoer", text: "De toestand, little-endian." },
            ],
            security:
                "Tegen RIPEMD-160 is geen praktische aanval bekend. Maar met een waarde van 160 bits is de marge tegen botsingen (ongeveer 2⁸⁰ berekeningen) naar huidige maatstaven aan de krappe kant.",
            uses: "Bitcoin-adressen (de SHA-256 van een publieke sleutel, daarna door RIPEMD-160 gehaald – HASH160), ouder OpenPGP.",
        },
        whirlpool: {
            by: "Vincent Rijmen (medeontwerper van AES) · Paulo S. L. M. Barreto",
            summary: "Een hash die is gebouwd op een 512-bits blokcijfer dat op AES lijkt.",
            steps: [
                {
                    title: "Padding",
                    text: "Een 1-bit, nullen, dan de oorspronkelijke lengte als 256-bits getal.",
                },
                { title: "Opdelen in blokken", text: "De invoer wordt in blokken van 512 bits geknipt." },
                {
                    title: "Versleutelen",
                    text: "Elk blok wordt versleuteld met W, een 512-bits blokcijfer, met de toestand tot dusver als sleutel.",
                },
                {
                    title: "W",
                    text: "10 rondes op een matrix van 8 × 8 bytes – bytes vervangen, kolommen verschuiven, rijen mengen, de sleutel optellen.",
                },
                {
                    title: "Miyaguchi–Preneel",
                    text: "De cijfertekst wordt met XOR gecombineerd met het blok en de toestand tot dusver; dat geeft de nieuwe toestand.",
                },
                { title: "Uitvoer", text: "De laatste toestand: 64 bytes." },
            ],
            security: "Er is geen praktische aanval bekend.",
            uses: "Sleutelafleiding in VeraCrypt (een van de keuzes), systemen die de ISO/IEC-norm volgen.",
        },
        sm3: {
            by: "De Chinese Staatsadministratie voor Cryptografie (OSCCA)",
            summary:
                "De hash van de Chinese normen voor commerciële cryptografie; even groot als SHA-256 en grotendeels op dezelfde manier opgebouwd.",
            steps: [
                {
                    title: "Padding",
                    text: "Zoals bij SHA-256 – een 1-bit, nullen, de oorspronkelijke lengte als 64-bits getal, big-endian.",
                },
                {
                    title: "Uitbreiden",
                    text: "De 16 woorden worden uitgebreid tot 132 (68 + 64).",
                },
                {
                    title: "Mengen",
                    text: "Een toestand van 8 woorden wordt gemengd in 64 rondes. De eerste 16 rondes en de laatste 48 hebben verschillende bitfuncties en constanten.",
                },
                {
                    title: "Samenvoegen",
                    text: "De gemengde toestand wordt met XOR gecombineerd met de toestand van vóór het blok (SHA-256 telt hem erbij op).",
                },
                { title: "Uitvoer", text: "De 8 woorden, big-endian: 32 bytes." },
            ],
            security: "Er is geen praktische aanval bekend.",
            uses: "Chinese commerciële cryptografie zoals SM2-handtekeningen en TLCP, betalingen en certificaten in China.",
        },
        crc: {
            by: "W. Wesley Peterson (1961) — het principe van de cyclische redundantiecontrole",
            summary:
                "De rest die overblijft als de invoer, gelezen als binair polynoom, door een vast polynoom wordt gedeeld. De breedte, het polynoom, de beginwaarde, de bitvolgorde en de afsluitende XOR vormen samen een model.",
            steps: [
                {
                    title: "Register",
                    text: "Een register zo breed als de waarde (16, 32 of 64 bits) wordt gevuld met de beginwaarde.",
                },
                {
                    title: "Inschuiven",
                    text: "De bits van de invoer worden er een voor een in geschoven. Een gespiegeld model neemt van elke byte de minst significante bit eerst.",
                },
                {
                    title: "Delen",
                    text: "Telkens als de uitgeschoven bit 1 is, wordt het register met XOR gecombineerd met het polynoom – binair delen zonder overdracht. In de praktijk verwerken vooraf gemaakte tabellen meerdere bytes tegelijk.",
                },
                {
                    title: "Uitvoer",
                    text: "De rest die overblijft, met XOR gecombineerd met de afsluitende XOR-waarde.",
                },
            ],
            security:
                "Helemaal geen veiligheid: wie het polynoom kent, maakt eenvoudig invoer met elke gewenste waarde. Maar een CRC van n bits vangt elke fout op die binnen een stuk van n bits of minder blijft.",
            uses: "Fouten opsporen bij communicatie en opslag.",
        },
        adler32: {
            by: "Mark Adler (zlib)",
            summary: "Een controlesom die sneller te berekenen moest zijn dan CRC-32.",
            steps: [
                { title: "Begin", text: "A begint op 1 en B op 0." },
                {
                    title: "Optellen",
                    text: "Voor elke byte wordt de byte bij A opgeteld en de nieuwe A bij B, beide modulo 65521 (het grootste priemgetal onder 2¹⁶).",
                },
                { title: "Uitvoer", text: "B als de bovenste 16 bits en A als de onderste 16: 32 bits." },
            ],
            security:
                "Helemaal geen veiligheid. Bij korte invoer zijn de waarden niet gelijkmatig verspreid, dus vangt Adler-32 minder fouten op dan CRC-32. Daar staat tegenover dat het heel snel is.",
            uses: "Het zlib-formaat (de controlewaarde aan het eind van een stream), de basis van de rollende controlesom van rsync.",
        },
        xxhash: {
            by: "Yann Collet (de maker van LZ4 en Zstandard)",
            summary: "Niet-cryptografische hashes die bijna zo snel moeten zijn als het geheugen kan worden gelezen.",
            steps: [
                {
                    title: "Stroken (stripes)",
                    text: "De invoer wordt in stroken geknipt – 16 bytes bij XXH32, 32 bytes bij XXH64, 64 bytes bij XXH3.",
                },
                {
                    title: "Banen (lanes)",
                    text: "Elke strook wordt in banen gesplitst, één per accumulator; elke baan wordt met een groot priemgetal vermenigvuldigd en geroteerd. De banen wachten nooit op elkaar, dus de CPU berekent ze tegelijk.",
                },
                {
                    title: "Samenvoegen",
                    text: "De accumulatoren worden geroteerd en opgeteld; daarna gaan de overgebleven bytes erin, die te weinig zijn voor een strook.",
                },
                {
                    title: "Verspreiden",
                    text: "Vermenigvuldigingen, verschuivingen en XOR's verspreiden de bits gelijkmatig (lawine-effect).",
                },
            ],
            security:
                "Niet cryptografisch veilig: invoer met dezelfde waarde kan met opzet worden gemaakt. Het doel is weinig toevallige botsingen bij hoge snelheid.",
            uses: "Framecontroles in LZ4 en Zstandard, databases (RocksDB), hashtabellen en duplicaten zoeken.",
        },
    },
    notes: {
        sha224: "SHA-256 met een andere beginwaarde; van de waarde blijven alleen de eerste 224 bits over.",
        sha256: "De basisvorm van de familie – 32-bits woorden, blokken van 512 bits, 64 rondes.",
        sha384: "SHA-512 met een andere beginwaarde; van de waarde blijven alleen de eerste 384 bits over.",
        sha512: "64-bits woorden, blokken van 1024 bits, 80 rondes. Op 64-bits computers vaak sneller dan SHA-256.",
        "sha512-224":
            "SHA-512, berekend vanaf een andere beginwaarde; de eerste 224 bits blijven over. De beginwaarde wordt gemaakt door de tekst ‘SHA-512/224’ te hashen.",
        "sha512-256":
            "Op dezelfde manier gemaakt; de eerste 256 bits blijven over. Even lang als SHA-256, maar sneller op 64-bits computers en bestand tegen lengte-extensie.",
        "sha3-224":
            "Een waarde even lang als die van SHA-224. Met een capaciteit van 448 bits is de rate de grootste van de vier.",
        "sha3-256": "Een waarde even lang als die van SHA-256 – de meest gebruikte variant van SHA-3.",
        "sha3-384": "Een waarde even lang als die van SHA-384.",
        "sha3-512":
            "Een waarde even lang als die van SHA-512. Met een capaciteit van 1024 bits is de rate de kleinste, en deze variant is de traagste.",
        shake128:
            "Uitvoer met een vrij te kiezen lengte (een XOF); hier 256 bits. De capaciteit van 256 bits geeft een veiligheid van 128 bits.",
        shake256: "Hier 512 bits. De capaciteit van 512 bits geeft een veiligheid van 256 bits.",
        keccak224: "Even groot als SHA3-224; alleen de padding verschilt.",
        keccak256: "De keccak256 die Ethereum gebruikt. Even groot als SHA3-256; alleen de padding verschilt.",
        keccak384: "Even groot als SHA3-384; alleen de padding verschilt.",
        keccak512: "Even groot als SHA3-512; alleen de padding verschilt.",
        blake2b512: "Voor 64-bits computers – 64-bits woorden, blokken van 128 bytes, 12 rondes.",
        blake2s256: "Voor 32-bits computers en kleine apparaten – 32-bits woorden, blokken van 64 bytes, 10 rondes.",
        ripemd160:
            "De basisvorm van de familie. De twee lijnen worden aan het eind kruiselings samengevoegd tot 160 bits.",
        ripemd256:
            "RIPEMD-128, twee keer zo breed gemaakt. De twee lijnen worden aan het eind niet samengevoegd; in plaats daarvan wisselen ze na elke ronde één woord uit. De waarde is langer, maar volgens de ontwerpers is de veiligheid dezelfde als die van RIPEMD-128.",
        ripemd320: "RIPEMD-160, op dezelfde manier verbreed. De veiligheid is dezelfde als die van RIPEMD-160.",
        "crc16-arc": "Gebruikt in de bisync-communicatie van IBM en in ARC- en LHA-archieven.",
        "crc16-ccitt-false":
            "‘CCITT-FALSE’ is een wijdverbreide bijnaam; in de CRC-catalogus heet het model CRC-16/IBM-3740. Gangbaar in embedded systemen en communicatieapparatuur.",
        "crc16-modbus": "Foutcontrole in Modbus RTU, een industrieel protocol.",
        "crc16-xmodem": "Bestandsoverdracht met XMODEM en ZMODEM.",
        crc32: "zip, gzip, PNG, Ethernet. Dit wordt meestal bedoeld met ‘CRC32’.",
        crc32c: "iSCSI, ext4, Btrfs. Intel-CPU's berekenen de waarde rechtstreeks met een SSE4.2-instructie.",
        "crc64-xz": "De controlewaarde van het xz-formaat.",
        xxh32: "4 banen van 32 bits, stroken van 16 bytes. De framecontrole van LZ4.",
        xxh64: "4 banen van 64 bits, stroken van 32 bytes; op 64-bits computers sneller dan XXH32. De framecontrole van Zstandard.",
        "xxh3-64":
            "8 accumulatoren van 64 bits en een geheim (secret) van 192 bytes, 64 bytes per keer. Heel snel met SIMD, en ook snel bij korte invoer.",
        "xxh3-128":
            "De 128-bits versie van XXH3 – vrijwel geen toevallige botsingen, zelfs niet tussen miljarden waarden.",
    },
};
