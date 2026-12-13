// The algorithms explained, in Swedish — the keys and the placeholders follow en.ts.

import type { Explanation } from "./en";

export const sv: Explanation = {
    labels: {
        list: "Algoritmer",
        kindOf: "{kind} · {bits} · {family}-familjen",
        useIt: "Använd för beräkning",
        structure: "Struktur",
        block: "Block",
        blockValue: "{bits} bitar ({bytes} byte)",
        byteAtATime: "En byte i taget",
        rounds: "Rundor",
        roundsValue: "{rounds}",
        roundsSteps: "{rounds} rundor × {steps} steg",
        state: "Tillstånd",
        stateValue: "{words} ord om {bits} bitar",
        rateCapacity: "Takt · kapacitet",
        rateCapacityValue: "{rate} bitar · {capacity} bitar",
        polynomial: "Polynom",
        init: "Startvärde",
        bitOrder: "Bitordning",
        reflected: "Minst signifikanta biten först (speglad)",
        notReflected: "Mest signifikanta biten först",
        xorout: "Slutlig XOR",
        published: "Publicerad",
        year: "{year}",
        by: "Konstruerad av",
        standard: "Specificerad i",
        howItWorks: "Så går beräkningen till",
        security: "Säkerhet",
        uses: "Användning",
        family: "Samma familj",
    },
    overview: {
        title: "Vad är en hash?",
        intro: [
            "En hashfunktion tar indata av valfri längd och ger alltid ett värde av samma längd. Samma indata ger alltid samma värde, och indata som skiljer sig med en enda bit ger ett helt annat.",
            "Därför fungerar ett hashvärde som en fils fingeravtryck. Om värdet för en nedladdad fil stämmer med värdet på nedladdningssidan har filen inte ändrats på vägen.",
            "Det går inte att återskapa indata ur hashvärdet. En hash är inte kryptering.",
        ],
        kindsTitle: "Tre typer",
        kinds: {
            cryptographic:
                "Ingen ska med avsikt kunna skapa andra indata med samma värde. Används för signaturer, certifikat och kontroll av filer.",
            checksum:
                "Fångar snabbt fel som uppstår av en slump vid överföring eller lagring. De hindrar inte den som ändrar data med avsikt.",
            fast: "Används där hastigheten är viktig – hashtabeller, sökning efter dubbletter, cachenycklar. Inte kryptografiskt säkra.",
        },
        adviceTitle: "Vilken ska man välja?",
        advice: {
            download: {
                title: "Kontrollera en nedladdad fil",
                text: "Välj den algoritm som sidan anger. Om den inte anger någon:",
            },
            new: { title: "Spara ett nytt värde", text: "Allmänt använda och säkra i dag:" },
            errors: { title: "Bara fånga slumpmässiga fel", text: "Samma värde som i zip och PNG:" },
            fast: { title: "Jämföra många filer snabbt", text: "Inte för säkerhet, men mycket snabba:" },
            avoid: {
                title: "Bör undvikas",
                text: "Kollisioner har tagits fram i praktiken. Använd dem bara för att jämföra med gamla värden:",
            },
            passwords: {
                title: "Lagra lösenord",
                text: "Ingen av dessa passar för det. Använd en lösenordshash som med avsikt gjorts långsam, till exempel bcrypt, scrypt eller Argon2.",
            },
        },
    },
    structures: {
        iterated: {
            name: "Upprepad kompression + kontrollsumma",
            caption:
                "Blocken går in i kompressionsfunktionen f ett efter ett, och sedan ett block till: en kontrollsumma av hela indata.",
        },
        "merkle-damgard": {
            name: "Merkle–Damgård",
            caption:
                "Blocken går in i kompressionsfunktionen f ett efter ett. Funktionen f tar det hittillsvarande tillståndet och ett block och ger det nya tillståndet. Det sista blocket innehåller indatas längd.",
        },
        haifa: {
            name: "HAIFA (Merkle–Damgård med räknare)",
            caption:
                "Funktionen f tar också emot t, antalet byte hittills, och det sista blocket markeras som det sista. Längden skrivs inte in separat.",
        },
        sponge: {
            name: "Svampkonstruktion",
            caption:
                "Varje block XOR:as in i tillståndets främre del r (takten, eng. rate), varefter tillståndet blandas med permutationen f (absorbering). Efter det sista blocket läses värdet ut ur r (urkramning). Indata rör aldrig den bakre delen c (kapaciteten) direkt.",
        },
        tree: {
            name: "Träd",
            caption:
                "Varje segment på 1 KiB komprimeras för sig, och deras värden slås ihop parvis, nivå för nivå, tills ett enda återstår. Segmenten kan beräknas samtidigt.",
        },
        crc: {
            name: "Polynomdivision",
            caption:
                "Indatas bitar skiftas in i ett register; varje gång den utskiftade biten är 1 XOR:as polynomet in. Resten som blir kvar till slut är värdet.",
        },
        sums: {
            name: "Två summor",
            caption:
                "A summerar alla byte och B summerar alla värden på A (båda modulo 65521). Värdet är B följt av A.",
        },
        lanes: {
            name: "Banor",
            caption:
                "Indata delas i remsor som fördelas på flera ackumulatorer och blandas med multiplikation och rotation. Till slut slås ackumulatorerna ihop och bitarna sprids jämnt.",
        },
    },
    families: {
        md2: {
            by: "Ronald Rivest (MIT)",
            summary: "En tidig hashfunktion gjord för 8-bitarsdatorer; den beräknar allt en byte i taget.",
            steps: [
                {
                    title: "Utfyllnad",
                    text: "För att längden ska bli en multipel av 16 byte läggs n byte med värdet n till, där n är antalet som saknas (1 till 16).",
                },
                {
                    title: "Kontrollsumma",
                    text: "En kontrollsumma på 16 byte beräknas över hela indata och läggs till som ytterligare ett block.",
                },
                {
                    title: "Blandning",
                    text: "Det hittillsvarande tillståndet på 16 byte och blocket bildar ett arbetsområde på 48 byte, och under 18 rundor ersätts varje byte i det via en substitutionstabell på 256 byte som bygger på siffrorna i π.",
                },
                { title: "Utdata", text: "Tillståndets 16 första byte är värdet." },
            ],
            security:
                "Kollisioner har hittats i kompressionsfunktionen, och urbildsattacker (eng. preimage attacks) är kända. RFC 6149 gav den statusen ”historisk” 2011. Använd den bara för att jämföra med gamla värden.",
            uses: "PEM-krypterad e-post i början av 1990-talet och signaturer i gamla X.509-certifikat.",
        },
        md4: {
            by: "Ronald Rivest (MIT)",
            summary:
                "En hashfunktion gjord för att vara snabb på 32-bitarsdatorer; MD5, SHA-1 och RIPEMD följde alla dess form.",
            steps: [
                {
                    title: "Utfyllnad",
                    text: "En 1-bit läggs till, sedan nollor tills längden är 64 bitar kortare än en multipel av 512 bitar, och till sist den ursprungliga längden i bitar som 64 bitar, little-endian.",
                },
                { title: "Uppdelning i block", text: "Indata delas i block om 512 bitar (16 ord)." },
                {
                    title: "Blandning",
                    text: "Ett tillstånd på 4 ord (A, B, C, D) blandas i 3 rundor × 16 steg. Varje runda har sin egen bitfunktion (val, majoritet, XOR); varje steg adderar ett ord ur blocket och roterar åt vänster. Den andra och den tredje rundan adderar också konstanter från √2 och √3.",
                },
                { title: "Addition", text: "Det blandade tillståndet adderas till tillståndet före blocket." },
                { title: "Utdata", text: "De 4 orden, little-endian: 16 byte." },
            ],
            security:
                "Hans Dobbertin hittade en kollision 1995; numera är kollisioner så lätta att ta fram att de kan räknas ut för hand. RFC 6150 gav den statusen ”historisk” 2011.",
            uses: "Lösenordshashar i Windows NTLM, filhashar i eDonkey och eMule (ed2k).",
        },
        md5: {
            by: "Ronald Rivest (MIT)",
            summary: "En försiktigare variant av MD4, länge den mest använda hashfunktionen.",
            steps: [
                {
                    title: "Utfyllnad",
                    text: "Som i MD4 – en 1-bit, nollor och den ursprungliga längden som 64 bitar, little-endian.",
                },
                { title: "Uppdelning i block", text: "Indata delas i block om 512 bitar (16 ord)." },
                {
                    title: "Blandning",
                    text: "Ett tillstånd på 4 ord blandas i 4 rundor × 16 steg. Varje steg adderar en bitfunktion (F, G, H, I), ett ord ur blocket och en konstant som bildas med sinusfunktionen, ⌊|sin i| × 2³²⌋, roterar och adderar sedan grannordet.",
                },
                { title: "Addition", text: "Det blandade tillståndet adderas till tillståndet före blocket." },
                { title: "Utdata", text: "De 4 orden, little-endian: 16 byte." },
            ],
            security:
                "Wang Xiaoyun med flera publicerade kollisioner 2004; en vanlig dator tar numera fram en på sekunder till minuter. År 2008 använde forskare en MD5-kollision för att skapa ett falskt certifikat för en certifikatutfärdare, och 2012 förfalskade skadeprogrammet Flame en Microsoft-signatur på samma sätt. Den visar fortfarande om en fil har skadats av en slump, men inte om någon har ändrat den med avsikt.",
            uses: "Kontrollsummor på nedladdningssidor, identifiering av filer i äldre system, cachenycklar.",
        },
        sha1: {
            by: "USA:s nationella säkerhetsmyndighet (NSA); en NIST-standard",
            summary: "Internetsäkerhetens standardhash i nästan tjugo år från slutet av 1990-talet.",
            steps: [
                {
                    title: "Utfyllnad",
                    text: "En 1-bit, nollor och sedan den ursprungliga längden som 64 bitar, big-endian.",
                },
                { title: "Uppdelning i block", text: "Indata delas i block om 512 bitar (16 ord)." },
                {
                    title: "Expansion",
                    text: "De 16 orden utökas till 80 med XOR och en rotation på 1 bit. Just den rotationen är skillnaden mot föregångaren SHA-0.",
                },
                {
                    title: "Blandning",
                    text: "Ett tillstånd på 5 ord (A–E) blandas i 80 steg. Bitfunktionen och konstanten byts var 20:e steg.",
                },
                { title: "Addition", text: "Det blandade tillståndet adderas till tillståndet före blocket." },
                { title: "Utdata", text: "De 5 orden, big-endian: 20 byte." },
            ],
            security:
                "Google och CWI publicerade en verklig kollision (två PDF-filer med olika innehåll) 2017, och en kollision med fritt valda inledningar följde 2020. NIST avvecklar SHA-1 helt senast 2030.",
            uses: "Commit-id:n i Git (SHA-1 med tillagd kollisionsdetektering), hashvärden för delarna i BitTorrent v1, gamla certifikat.",
        },
        sha2: {
            by: "USA:s nationella säkerhetsmyndighet (NSA); en NIST-standard",
            summary:
                "Den i dag mest använda familjen av kryptografiska hashfunktioner, i två former: SHA-256-formen med 32-bitarsord och SHA-512-formen med 64-bitarsord.",
            steps: [
                {
                    title: "Utfyllnad",
                    text: "En 1-bit, nollor och sedan den ursprungliga längden, big-endian (64 bitar i SHA-256-formen, 128 bitar i SHA-512-formen).",
                },
                {
                    title: "Uppdelning i block",
                    text: "Block om 512 bitar i SHA-256-formen och 1024 bitar i SHA-512-formen – 16 ord i båda fallen.",
                },
                {
                    title: "Expansion",
                    text: "De 16 orden utökas till 64 (80 i SHA-512-formen) med rotationer, skift och XOR.",
                },
                {
                    title: "Blandning",
                    text: "Ett tillstånd på 8 ord (a–h) blandas runda för runda genom addition av funktionerna val (Ch) och majoritet (Maj), XOR av tre rotationer (Σ), ett ord ur blocket och en rundkonstant som kommer från kubikrötterna ur de första primtalen.",
                },
                { title: "Addition", text: "Det blandade tillståndet adderas till tillståndet före blocket." },
                {
                    title: "Utdata",
                    text: "De 8 orden, big-endian; de kortare versionerna behåller bara början.",
                },
            ],
            security:
                "Ingen praktisk attack är känd. Men utifrån enbart ett värde går det att beräkna värdet för samma indata med mer tillagt i slutet (längdutökning, eng. length extension), så en hemlighet som sätts framför indata får inte användas för autentisering – använd HMAC. SHA-384, SHA-512/224 och SHA-512/256, som skär bort en stor del av värdet, står emot den attacken.",
            uses: "Kontroll av nedladdningar, TLS-certifikat och kodsignering, Bitcoin (SHA-256 två gånger), Linux-paket, det nya repository-formatet i Git.",
        },
        sha3: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche (Keccak-teamet)",
            summary:
                "Keccak, som utsågs i NIST:s tävling 2012, gjord till standard. Uppbyggd helt annorlunda än SHA-2, så att ett problem som upptäcks i SHA-2 inte också drabbar den.",
            steps: [
                {
                    title: "Utfyllnad",
                    text: "Separationsbitar läggs till (01 för SHA-3, 1111 för SHAKE), sedan 1, nollor och 1 upp till en multipel av takten r.",
                },
                {
                    title: "Absorbering",
                    text: "Varje block (r bitar) XOR:as in i den främre delen av ett tillstånd på 1600 bitar (5 × 5 banor om 64 bitar), som sedan blandas av permutationen Keccak-f.",
                },
                {
                    title: "Keccak-f",
                    text: "24 rundor med fem steg vardera – θ (sprider kolumnernas paritet), ρ (roterar banorna), π (flyttar om banorna), χ (det enda icke-linjära steget) och ι (en rundkonstant).",
                },
                {
                    title: "Urkramning",
                    text: "Värdet läses från den främre delen av tillståndet. Om mer behövs blandas tillståndet igen och mer läses ut – så ger SHAKE så mycket som efterfrågas.",
                },
            ],
            security:
                "Ingen praktisk attack är känd. Tillståndets bakre del, c, kommer aldrig ut, så längdutökning fungerar inte heller.",
            uses: "Postkvantstandarderna ML-KEM och ML-DSA (som använder SHAKE och SHA-3), nya protokoll och ny hårdvara.",
        },
        keccak: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche (Keccak-teamet)",
            summary:
                "Den ursprungliga Keccak som lämnades in till SHA-3-tävlingen. Den skiljer sig från SHA-3 med en byte i utfyllnaden.",
            steps: [
                {
                    title: "Utfyllnad",
                    text: "Inga separationsbitar – bara 1, nollor och 1 (som byte 0x01 … 0x80). SHA-3 börjar i stället med 0x06.",
                },
                {
                    title: "Absorbering, blandning, urkramning",
                    text: "Precis som i SHA-3 – ett tillstånd på 1600 bitar, 24 rundor av permutationen Keccak-f.",
                },
            ],
            security: "Samma som för SHA-3. Ingen praktisk attack är känd.",
            uses: "Ethereum – adresser, transaktionshashar och keccak256 i smarta kontrakt är Keccak-256, inte SHA3-256. Därför skiljer sig värdena åt.",
        },
        blake2: {
            by: "Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn · Christian Winnerlein",
            summary: "BLAKE, en SHA-3-finalist, gjord snabbare: lika säker som SHA-2 och snabbare än MD5.",
            steps: [
                {
                    title: "Startvärde",
                    text: "Startvärdet från SHA-2, XOR:at med ett parameterblock (utdatalängden, nyckellängden och så vidare).",
                },
                {
                    title: "Uppdelning i block",
                    text: "128 byte för BLAKE2b, 64 byte för BLAKE2s. Det sista blocket fylls ut med nollor; ingen längd skrivs in.",
                },
                {
                    title: "Förberedelse",
                    text: "Tillståndets 8 ord och startvärdets 8 bildar ett arbetsområde på 16 ord, som XOR:as med t, antalet byte hittills, och – i det sista blocket – en markering om att det är det sista.",
                },
                {
                    title: "Blandning",
                    text: "Varje runda kör funktionen G (additioner, rotationer och XOR från strömchiffret ChaCha) 4 gånger på kolumnerna och 4 gånger på diagonalerna. Blockets ord går in i en ordning som är bestämd för varje runda.",
                },
                {
                    title: "Utdata",
                    text: "Arbetsområdets två halvor XOR:as in i tillståndet, som till slut skrivs ut little-endian.",
                },
            ],
            security:
                "Ingen praktisk attack är känd. Ett läge som tar en nyckel direkt gör den till en MAC utan HMAC (här beräknas den som HMAC, liksom de andra).",
            uses: "Inuti lösenordshashen Argon2, VPN-protokollet WireGuard (BLAKE2s), standardhashen i libsodium.",
        },
        blake3: {
            by: "Jack O'Connor · Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn",
            summary:
                "BLAKE2s ombyggd till ett träd, så att en allt större del beräknas samtidigt på flera kärnor och med SIMD ju längre indata är.",
            steps: [
                {
                    title: "Segment",
                    text: "Indata delas i segment på 1 KiB; varje segments 16 block om 64 byte komprimeras ett efter ett.",
                },
                {
                    title: "Kompression",
                    text: "Kompressionsfunktionen från BLAKE2s, nedkortad till 7 rundor, som får blockets längd, segmentets nummer samt start- och slutmarkeringar.",
                },
                {
                    title: "Träd",
                    text: "Segmentens värden (8 ord vardera) komprimeras parvis till föräldranoder, nivå för nivå tills en enda återstår.",
                },
                {
                    title: "Utdata",
                    text: "Värdet läses från rotnoden. Fortsatt läsning med en stigande räknare ger ett så långt värde som behövs (här 256 bitar).",
                },
            ],
            security:
                "Ingen praktisk attack är känd. Rundorna kortades ned till 7, men de kända attackerna når betydligt färre rundor än så.",
            uses: "Kontrollsummor i OpenZFS, byggcachar som ccache, snabb kontroll av stora filer.",
        },
        ripemd: {
            by: "Hans Dobbertin · Antoon Bosselaers · Bart Preneel (det europeiska RIPE-projektet)",
            summary:
                "En hashfunktion som utformades i öppenhet av europeiska akademiker; den delar tillståndet i två linjer som blandas var för sig.",
            steps: [
                {
                    title: "Utfyllnad",
                    text: "Som i MD4 – en 1-bit, nollor och den ursprungliga längden som 64 bitar, little-endian.",
                },
                {
                    title: "Två linjer",
                    text: "För varje block kopieras tillståndet till två linjer som blandas sida vid sida med olika bitfunktioner, olika ordning på orden och olika konstanter.",
                },
                {
                    title: "Blandning",
                    text: "5 rundor × 16 steg på varje linje för RIPEMD-160 och RIPEMD-320, 4 rundor × 16 steg för RIPEMD-256.",
                },
                {
                    title: "Sammanslagning",
                    text: "RIPEMD-160 adderar de två linjernas resultat korsvis till ett tillstånd på 5 ord.",
                },
                { title: "Utdata", text: "Tillståndet, little-endian." },
            ],
            security:
                "Ingen praktisk attack mot RIPEMD-160 är känd. Men med ett värde på 160 bitar är marginalen mot kollisioner (omkring 2⁸⁰ beräkningar) i minsta laget med dagens mått.",
            uses: "Bitcoin-adresser (SHA-256-värdet av en publik nyckel, kört genom RIPEMD-160 – HASH160), äldre OpenPGP.",
        },
        whirlpool: {
            by: "Vincent Rijmen (en av konstruktörerna bakom AES) · Paulo S. L. M. Barreto",
            summary: "En hashfunktion byggd på ett 512-bitars blockchiffer som liknar AES.",
            steps: [
                {
                    title: "Utfyllnad",
                    text: "En 1-bit, nollor och sedan den ursprungliga längden som 256 bitar.",
                },
                { title: "Uppdelning i block", text: "Indata delas i block om 512 bitar." },
                {
                    title: "Kryptering",
                    text: "Varje block krypteras med W, ett 512-bitars blockchiffer, med det hittillsvarande tillståndet som nyckel.",
                },
                {
                    title: "W",
                    text: "10 rundor på en matris med 8 × 8 byte – byte substitueras, kolumner skiftas, rader blandas och nyckeln adderas.",
                },
                {
                    title: "Miyaguchi–Preneel",
                    text: "Chiffertexten XOR:as med blocket och det hittillsvarande tillståndet och bildar det nya tillståndet.",
                },
                { title: "Utdata", text: "Det sista tillståndet: 64 byte." },
            ],
            security: "Ingen praktisk attack är känd.",
            uses: "Nyckelhärledning i VeraCrypt (ett av alternativen), system som följer ISO/IEC-standarden.",
        },
        sm3: {
            by: "Kinas statliga kryptografimyndighet (OSCCA)",
            summary:
                "Hashfunktionen i Kinas standarder för kommersiell kryptografi; lika stor som SHA-256 och uppbyggd på ungefär samma sätt.",
            steps: [
                {
                    title: "Utfyllnad",
                    text: "Som i SHA-256 – en 1-bit, nollor och den ursprungliga längden som 64 bitar, big-endian.",
                },
                {
                    title: "Expansion",
                    text: "De 16 orden utökas till 132 (68 + 64).",
                },
                {
                    title: "Blandning",
                    text: "Ett tillstånd på 8 ord blandas i 64 rundor. De första 16 rundorna och de sista 48 har olika bitfunktioner och konstanter.",
                },
                {
                    title: "Sammanslagning",
                    text: "Det blandade tillståndet XOR:as in i tillståndet före blocket (SHA-256 adderar det).",
                },
                { title: "Utdata", text: "De 8 orden, big-endian: 32 byte." },
            ],
            security: "Ingen praktisk attack är känd.",
            uses: "Kinesisk kommersiell kryptografi som SM2-signaturer och TLCP, betalningar och certifikat i Kina.",
        },
        crc: {
            by: "W. Wesley Peterson (1961) — principen för cyklisk redundanskontroll",
            summary:
                "Resten när indata, lästa som ett binärt polynom, divideras med ett fast polynom. Bredden, polynomet, startvärdet, bitordningen och slutlig XOR utgör tillsammans en modell.",
            steps: [
                {
                    title: "Register",
                    text: "Ett register lika brett som värdet (16, 32 eller 64 bitar) fylls med startvärdet.",
                },
                {
                    title: "Inskiftning",
                    text: "Indatas bitar skiftas in en i taget. En speglad modell tar den minst signifikanta biten i varje byte först.",
                },
                {
                    title: "Division",
                    text: "Varje gång den utskiftade biten är 1 XOR:as polynomet in – binär division utan minnessiffror. I praktiken tar förberäknade tabeller flera byte åt gången.",
                },
                {
                    title: "Utdata",
                    text: "Den rest som blir kvar, XOR:ad med värdet för slutlig XOR.",
                },
            ],
            security:
                "Ingen säkerhet alls: den som känner till polynomet kan lätt skapa indata med vilket värde som helst. Men en n-bitars CRC fångar varje fel som är begränsat till n bitar eller färre.",
            uses: "Feldetektering vid kommunikation och lagring.",
        },
        adler32: {
            by: "Mark Adler (zlib)",
            summary: "En kontrollsumma gjord för att gå snabbare att beräkna än CRC-32.",
            steps: [
                { title: "Start", text: "A börjar på 1 och B på 0." },
                {
                    title: "Addition",
                    text: "För varje byte adderas byten till A och det nya A till B, båda modulo 65521 (det största primtalet under 2¹⁶).",
                },
                { title: "Utdata", text: "B som de övre 16 bitarna och A som de nedre 16: 32 bitar." },
            ],
            security:
                "Ingen säkerhet alls. För korta indata sprids värdena inte jämnt, så den fångar färre fel än CRC-32. I gengäld är den mycket snabb.",
            uses: "Formatet zlib (kontrollvärdet i slutet av en ström), grunden för den rullande kontrollsumman i rsync.",
        },
        xxhash: {
            by: "Yann Collet (skaparen av LZ4 och Zstandard)",
            summary:
                "Icke-kryptografiska hashfunktioner gjorda för att arbeta nära den hastighet som minnet kan läsas med.",
            steps: [
                {
                    title: "Remsor",
                    text: "Indata delas i remsor – 16 byte för XXH32, 32 byte för XXH64, 64 byte för XXH3.",
                },
                {
                    title: "Banor",
                    text: "Varje remsa delas i banor, en per ackumulator, som var och en multipliceras med ett stort primtal och roteras. Banorna väntar aldrig på varandra, så processorn beräknar dem samtidigt.",
                },
                {
                    title: "Sammanslagning",
                    text: "Ackumulatorerna roteras och adderas, och sedan tas de byte in som blev över och inte räckte till en remsa.",
                },
                {
                    title: "Spridning",
                    text: "Multiplikationer, skift och XOR sprider bitarna jämnt (lavineffekt).",
                },
            ],
            security:
                "Inte kryptografiskt säkra: indata med samma värde kan skapas med avsikt. Målet är få slumpmässiga kollisioner vid hög hastighet.",
            uses: "Ramkontroll i LZ4 och Zstandard, databaser (RocksDB), hashtabeller och sökning efter dubbletter.",
        },
    },
    notes: {
        sha224: "SHA-256 med ett annat startvärde, där bara de första 224 bitarna av värdet behålls.",
        sha256: "Familjens grundform – 32-bitarsord, 512-bitarsblock, 64 rundor.",
        sha384: "SHA-512 med ett annat startvärde, där bara de första 384 bitarna av värdet behålls.",
        sha512: "64-bitarsord, 1024-bitarsblock, 80 rundor. På 64-bitarsdatorer är den ofta snabbare än SHA-256.",
        "sha512-224":
            "SHA-512 beräknad från ett annat startvärde, där de första 224 bitarna behålls. Startvärdet tas fram genom att hasha texten ”SHA-512/224”.",
        "sha512-256":
            "Tas fram på samma sätt, men de första 256 bitarna behålls. Lika lång som SHA-256, men snabbare på 64-bitarsdatorer och motståndskraftig mot längdutökning.",
        "sha3-224":
            "Ett värde lika långt som SHA-224:s. Med en kapacitet på 448 bitar är dess takt den största av de fyra.",
        "sha3-256": "Ett värde lika långt som SHA-256:s – den mest använda SHA-3-varianten.",
        "sha3-384": "Ett värde lika långt som SHA-384:s.",
        "sha3-512":
            "Ett värde lika långt som SHA-512:s. Med en kapacitet på 1024 bitar är dess takt den minsta, och den är långsammast.",
        shake128: "Utdata av valfri längd (en XOF); här 256 bitar. Kapaciteten på 256 bitar ger 128 bitars säkerhet.",
        shake256: "Här 512 bitar. Kapaciteten på 512 bitar ger 256 bitars säkerhet.",
        keccak224: "Samma storlek som SHA3-224; bara utfyllnaden skiljer sig.",
        keccak256: "Den keccak256 som Ethereum använder. Samma storlek som SHA3-256; bara utfyllnaden skiljer sig.",
        keccak384: "Samma storlek som SHA3-384; bara utfyllnaden skiljer sig.",
        keccak512: "Samma storlek som SHA3-512; bara utfyllnaden skiljer sig.",
        blake2b512: "För 64-bitarsdatorer – 64-bitarsord, block om 128 byte, 12 rundor.",
        blake2s256: "För 32-bitarsdatorer och små enheter – 32-bitarsord, block om 64 byte, 10 rundor.",
        ripemd160: "Familjens grundform. De två linjerna slås ihop korsvis på slutet till 160 bitar.",
        ripemd256:
            "RIPEMD-128 gjord dubbelt så bred. De två linjerna slås inte ihop på slutet; i stället byter de ett ord med varandra efter varje runda. Värdet är längre, men konstruktörerna anger att säkerheten är densamma som för RIPEMD-128.",
        ripemd320: "RIPEMD-160 breddad på samma sätt. Säkerheten är densamma som för RIPEMD-160.",
        "crc16-arc": "Används i IBM:s bisync-kommunikation och i arkivformaten ARC och LHA.",
        "crc16-ccitt-false":
            "”CCITT-FALSE” är ett utbrett smeknamn; i CRC-katalogen heter den CRC-16/IBM-3740. Vanlig i inbyggda system och kommunikationsutrustning.",
        "crc16-modbus": "Felkontroll i Modbus RTU, ett industriprotokoll.",
        "crc16-xmodem": "Filöverföring med XMODEM och ZMODEM.",
        crc32: "zip, gzip, PNG, Ethernet. Det är den som vanligen avses med ”CRC32”.",
        crc32c: "iSCSI, ext4, Btrfs. Intel-processorer beräknar den direkt med en SSE4.2-instruktion.",
        "crc64-xz": "Kontrollvärdet i xz-formatet.",
        xxh32: "4 banor om 32 bitar, remsor om 16 byte. Ramkontrollen i LZ4.",
        xxh64: "4 banor om 64 bitar, remsor om 32 byte; snabbare än XXH32 på 64-bitarsdatorer. Ramkontrollen i Zstandard.",
        "xxh3-64":
            "8 ackumulatorer om 64 bitar och en hemlighet på 192 byte, 64 byte åt gången. Mycket snabb med SIMD, och snabb även på korta indata.",
        "xxh3-128": "128-bitarsversionen av XXH3 – nästan inga slumpmässiga kollisioner ens bland miljarder värden.",
    },
};
