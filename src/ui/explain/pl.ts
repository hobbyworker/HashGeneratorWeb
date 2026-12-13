// The algorithms explained, in Polish — the keys and the placeholders follow en.ts.

import type { Explanation } from "./en";

export const pl: Explanation = {
    labels: {
        list: "Algorytmy",
        kindOf: "{kind} · {bits} · rodzina {family}",
        useIt: "Używaj do obliczeń",
        structure: "Budowa",
        block: "Blok",
        blockValue: "{bits}-bitowy ({bytes}-bajtowy)",
        byteAtATime: "Bajt po bajcie",
        rounds: "Rundy",
        roundsValue: "{rounds}",
        roundsSteps: "{rounds} × {steps} (rundy × kroki)",
        state: "Stan",
        stateValue: "Słowa {bits}-bitowe: {words}",
        rateCapacity: "Szybkość · pojemność",
        rateCapacityValue: "{rate} · {capacity} (w bitach)",
        polynomial: "Wielomian",
        init: "Wartość początkowa",
        bitOrder: "Kolejność bitów",
        reflected: "Od najmniej znaczącego (odbita)",
        notReflected: "Od najbardziej znaczącego",
        xorout: "Końcowy XOR",
        published: "Rok publikacji",
        year: "{year}",
        by: "Autorstwo",
        standard: "Specyfikacja",
        howItWorks: "Przebieg obliczeń",
        security: "Bezpieczeństwo",
        uses: "Zastosowania",
        family: "Ta sama rodzina",
    },
    overview: {
        title: "Czym jest skrót",
        intro: [
            "Funkcja skrótu przyjmuje dane wejściowe dowolnej długości i zawsze zwraca wartość tej samej długości. Te same dane zawsze dają tę samą wartość, a dane różniące się choćby jednym bitem — zupełnie inną.",
            "Dlatego wartość skrótu działa jak odcisk palca pliku. Jeśli wartość dla pobranego pliku zgadza się z wartością podaną na stronie pobierania, plik nie zmienił się po drodze.",
            "Danych wejściowych nie da się odtworzyć z wartości skrótu. Skrót to nie szyfrowanie.",
        ],
        kindsTitle: "Trzy rodzaje",
        kinds: {
            cryptographic:
                "Nikt nie powinien być w stanie celowo utworzyć innych danych wejściowych o tej samej wartości. Służą do podpisów, certyfikatów i sprawdzania plików.",
            checksum:
                "Szybko wykrywają błędy, które powstają przypadkiem podczas przesyłania lub przechowywania. Nie powstrzymają kogoś, kto zmienia dane celowo.",
            fast: "Stosowane tam, gdzie liczy się szybkość — w tablicach mieszających, przy wyszukiwaniu duplikatów, jako klucze pamięci podręcznej. Nie są kryptograficznie bezpieczne.",
        },
        adviceTitle: "Co wybrać",
        advice: {
            download: {
                title: "Sprawdzanie pobranego pliku",
                text: "Wybierz algorytm podany na stronie. Jeśli żadnego nie podano:",
            },
            new: { title: "Zapisywanie nowej wartości", text: "Powszechnie używane i obecnie bezpieczne:" },
            errors: { title: "Tylko wykrywanie przypadkowych błędów", text: "Ta sama wartość co w zip i PNG:" },
            fast: { title: "Szybkie porównywanie wielu plików", text: "Nie do zabezpieczeń, ale bardzo szybkie:" },
            avoid: {
                title: "Czego unikać",
                text: "Kolizje faktycznie już znaleziono. Używaj tylko do porównywania ze starymi wartościami:",
            },
            passwords: {
                title: "Przechowywanie haseł",
                text: "Żaden z tych algorytmów się do tego nie nadaje. Użyj celowo powolnej funkcji skrótu do haseł, takiej jak bcrypt, scrypt lub Argon2.",
            },
        },
    },
    structures: {
        iterated: {
            name: "Iterowana kompresja + suma kontrolna",
            caption:
                "Bloki trafiają kolejno do funkcji kompresji f, a na końcu jeszcze jeden blok: suma kontrolna całych danych wejściowych.",
        },
        "merkle-damgard": {
            name: "Merkle–Damgård",
            caption:
                "Bloki trafiają kolejno do funkcji kompresji f. Funkcja f przyjmuje dotychczasowy stan i blok, a zwraca nowy stan. Ostatni blok zawiera długość danych wejściowych.",
        },
        haifa: {
            name: "HAIFA (Merkle–Damgård z licznikiem)",
            caption:
                "Funkcja f przyjmuje także t, czyli liczbę dotychczas przetworzonych bajtów, a ostatni blok jest oznaczony jako ostatni. Długości nie zapisuje się osobno.",
        },
        sponge: {
            name: "Gąbka",
            caption:
                "Każdy blok jest XOR-owany z przednią częścią stanu, r (szybkość, ang. rate), po czym stan miesza permutacja f (wchłanianie). Po ostatnim bloku wartość odczytuje się z r (wyciskanie). Dane wejściowe nigdy nie stykają się bezpośrednio z tylną częścią, c (pojemność, ang. capacity).",
        },
        tree: {
            name: "Drzewo",
            caption:
                "Każdy fragment o rozmiarze 1 KiB jest kompresowany osobno, a uzyskane wartości łączy się parami, coraz wyżej, aż zostanie jedna. Fragmenty można obliczać jednocześnie.",
        },
        crc: {
            name: "Dzielenie wielomianów",
            caption:
                "Bity danych wejściowych są wsuwane do rejestru; gdy wysunięty bit ma wartość 1, rejestr jest XOR-owany z wielomianem. Reszta, która zostaje na końcu, jest wartością.",
        },
        sums: {
            name: "Dwie sumy",
            caption:
                "W A sumowane są bajty, a w B — kolejne wartości A (obie sumy modulo 65521). Wartość to B, a po nim A.",
        },
        lanes: {
            name: "Tory",
            caption:
                "Dane wejściowe są cięte na paski (stripes), rozdzielane między kilka akumulatorów i mieszane mnożeniem oraz rotacją. Na końcu akumulatory są łączone, a bity równomiernie rozpraszane.",
        },
    },
    families: {
        md2: {
            by: "Ronald Rivest (MIT)",
            summary: "Wczesna funkcja skrótu stworzona dla komputerów 8-bitowych; wszystko oblicza bajt po bajcie.",
            steps: [
                {
                    title: "Dopełnienie",
                    text: "Aby długość była wielokrotnością 16 bajtów, dodaje się n bajtów o wartości n, gdzie n to liczba brakujących bajtów (od 1 do 16).",
                },
                {
                    title: "Suma kontrolna",
                    text: "Z całych danych wejściowych oblicza się 16-bajtową sumę kontrolną i dodaje ją jako jeszcze jeden blok.",
                },
                {
                    title: "Mieszanie",
                    text: "Dotychczasowy 16-bajtowy stan i blok tworzą 48-bajtowy obszar roboczy; przez 18 rund każdy jego bajt jest zastępowany za pomocą 256-bajtowej tablicy podstawień, utworzonej z cyfr liczby π.",
                },
                { title: "Wynik", text: "Wartością jest pierwsze 16 bajtów stanu." },
            ],
            security:
                "W jego funkcji kompresji znaleziono kolizje, znane są też ataki na przeciwobraz (preimage). W 2011 r. dokument RFC 6149 nadał mu status historyczny. Używaj go tylko do porównywania ze starymi wartościami.",
            uses: "Szyfrowanie poczty PEM z początku lat 90. oraz podpisy starych certyfikatów X.509.",
        },
        md4: {
            by: "Ronald Rivest (MIT)",
            summary:
                "Funkcja skrótu zaprojektowana z myślą o szybkim działaniu na komputerach 32-bitowych; MD5, SHA-1 i RIPEMD przejęły jej schemat.",
            steps: [
                {
                    title: "Dopełnienie",
                    text: "Dodaje się bit 1, potem zera, aż długości będzie brakować 64 bitów do wielokrotności 512 bitów, a na końcu pierwotną długość w bitach, zapisaną na 64 bitach w porządku little-endian.",
                },
                {
                    title: "Podział na bloki",
                    text: "Dane wejściowe są dzielone na bloki po 512 bitów (16 słów).",
                },
                {
                    title: "Mieszanie",
                    text: "Stan złożony z 4 słów (A, B, C, D) jest mieszany w 3 rundach po 16 kroków. Każda runda ma własną funkcję bitową (wybór, większość, XOR); każdy krok dodaje słowo bloku i wykonuje rotację w lewo. Druga i trzecia runda dodają też stałe wyprowadzone z √2 i √3.",
                },
                { title: "Dodawanie", text: "Wymieszany stan jest dodawany do stanu sprzed bloku." },
                { title: "Wynik", text: "4 słowa w porządku little-endian: 16 bajtów." },
            ],
            security:
                "Hans Dobbertin znalazł kolizję w 1995 r.; dziś kolizje są na tyle łatwe, że można je obliczyć ręcznie. W 2011 r. dokument RFC 6150 nadał mu status historyczny.",
            uses: "Skróty haseł NTLM w systemie Windows, skróty plików w sieciach eDonkey i eMule (ed2k).",
        },
        md5: {
            by: "Ronald Rivest (MIT)",
            summary: "Staranniej dopracowana wersja MD4, przez długi czas najpowszechniej używana funkcja skrótu.",
            steps: [
                {
                    title: "Dopełnienie",
                    text: "Jak w MD4 — bit 1, zera, pierwotna długość na 64 bitach w porządku little-endian.",
                },
                {
                    title: "Podział na bloki",
                    text: "Dane wejściowe są dzielone na bloki po 512 bitów (16 słów).",
                },
                {
                    title: "Mieszanie",
                    text: "Stan złożony z 4 słów jest mieszany w 4 rundach po 16 kroków. Każdy krok dodaje funkcję bitową (F, G, H, I), słowo bloku i stałą wyznaczoną z funkcji sinus, ⌊|sin i| × 2³²⌋, wykonuje rotację i dodaje sąsiednie słowo.",
                },
                { title: "Dodawanie", text: "Wymieszany stan jest dodawany do stanu sprzed bloku." },
                { title: "Wynik", text: "4 słowa w porządku little-endian: 16 bajtów." },
            ],
            security:
                "Wang Xiaoyun i współpracownicy opublikowali kolizje w 2004 r.; dziś zwykły komputer tworzy kolizję w czasie od kilku sekund do kilku minut. W 2008 r. badacze wykorzystali kolizję MD5 do utworzenia fałszywego certyfikatu urzędu certyfikacji, a w 2012 r. złośliwe oprogramowanie Flame w ten sam sposób sfałszowało podpis firmy Microsoft. MD5 nadal pokazuje, czy plik został przypadkowo uszkodzony, ale nie to, czy ktoś celowo go zmienił.",
            uses: "Sumy kontrolne na stronach pobierania, identyfikowanie plików w starszych systemach, klucze pamięci podręcznej.",
        },
        sha1: {
            by: "Amerykańska Agencja Bezpieczeństwa Narodowego (NSA); standard NIST",
            summary:
                "Standardowa funkcja skrótu w zabezpieczeniach internetu przez niemal dwadzieścia lat, od końca lat 90.",
            steps: [
                {
                    title: "Dopełnienie",
                    text: "Bit 1, zera, a potem pierwotna długość na 64 bitach w porządku big-endian.",
                },
                {
                    title: "Podział na bloki",
                    text: "Dane wejściowe są dzielone na bloki po 512 bitów (16 słów).",
                },
                {
                    title: "Rozszerzanie",
                    text: "16 słów jest rozszerzanych do 80 za pomocą XOR i rotacji o 1 bit. Ta jedna rotacja odróżnia SHA-1 od wcześniejszego SHA-0.",
                },
                {
                    title: "Mieszanie",
                    text: "Stan złożony z 5 słów (A–E) jest mieszany w 80 krokach. Funkcja bitowa i stała zmieniają się co 20 kroków.",
                },
                { title: "Dodawanie", text: "Wymieszany stan jest dodawany do stanu sprzed bloku." },
                { title: "Wynik", text: "5 słów w porządku big-endian: 20 bajtów." },
            ],
            security:
                "W 2017 r. Google i CWI opublikowały rzeczywistą kolizję (dwa pliki PDF o różnej treści), a w 2020 r. pojawiła się kolizja z dowolnie wybranymi początkami. NIST planuje całkowicie wycofać SHA-1 do 2030 r.",
            uses: "Identyfikatory commitów w Git (SHA-1 z dodanym wykrywaniem kolizji), skróty części w BitTorrent v1, stare certyfikaty.",
        },
        sha2: {
            by: "Amerykańska Agencja Bezpieczeństwa Narodowego (NSA); standard NIST",
            summary:
                "Najpowszechniej dziś używana rodzina kryptograficznych funkcji skrótu, w dwóch odmianach: SHA-256 ze słowami 32-bitowymi i SHA-512 ze słowami 64-bitowymi.",
            steps: [
                {
                    title: "Dopełnienie",
                    text: "Bit 1, zera, a potem pierwotna długość w porządku big-endian (na 64 bitach w odmianie SHA-256, na 128 bitach w odmianie SHA-512).",
                },
                {
                    title: "Podział na bloki",
                    text: "Bloki po 512 bitów w odmianie SHA-256 i po 1024 bity w odmianie SHA-512 — w obu przypadkach 16 słów.",
                },
                {
                    title: "Rozszerzanie",
                    text: "16 słów jest rozszerzanych do 64 (do 80 w odmianie SHA-512) za pomocą rotacji, przesunięć i XOR.",
                },
                {
                    title: "Mieszanie",
                    text: "Stan złożony z 8 słów (a–h) jest mieszany runda po rundzie; dodawane są funkcje wyboru (Ch) i większości (Maj), XOR trzech rotacji (Σ), słowo bloku oraz stała rundy wyprowadzona z pierwiastków sześciennych początkowych liczb pierwszych.",
                },
                { title: "Dodawanie", text: "Wymieszany stan jest dodawany do stanu sprzed bloku." },
                {
                    title: "Wynik",
                    text: "8 słów w porządku big-endian; krótsze warianty zachowują tylko początek.",
                },
            ],
            security:
                "Nie jest znany żaden praktyczny atak. Jednak z samej wartości można obliczyć wartość dla danych wejściowych z dopisanym dalszym ciągiem (rozszerzenie długości, ang. length extension), dlatego do uwierzytelniania nie wolno używać sekretu umieszczonego przed danymi — należy użyć HMAC. SHA-384, SHA-512/224 i SHA-512/256, które odcinają dużą część wartości, są na ten atak odporne.",
            uses: "Sprawdzanie pobranych plików, certyfikaty TLS i podpisywanie kodu, Bitcoin (dwukrotne SHA-256), pakiety systemu Linux, nowy format repozytoriów Git.",
        },
        sha3: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche (zespół Keccak)",
            summary:
                "Keccak, wybrany w 2012 r. w konkursie NIST i przekształcony w standard. Zbudowany zupełnie inaczej niż SHA-2, więc problem znaleziony w SHA-2 nie zachwiałby również nim.",
            steps: [
                {
                    title: "Dopełnienie",
                    text: "Dodaje się bity rozdzielające (01 dla SHA-3, 1111 dla SHAKE), a potem 1, zera i 1 — do wielokrotności szybkości r.",
                },
                {
                    title: "Wchłanianie",
                    text: "Każdy blok (r bitów) jest XOR-owany z przednią częścią 1600-bitowego stanu (5 × 5 torów po 64 bity; ang. lanes), który następnie miesza permutacja Keccak-f.",
                },
                {
                    title: "Keccak-f",
                    text: "24 rundy po pięć kroków — θ (rozprowadza parzystość kolumn), ρ (wykonuje rotację torów), π (przestawia tory), χ (jedyny krok nieliniowy) oraz ι (stała rundy).",
                },
                {
                    title: "Wyciskanie",
                    text: "Wartość odczytuje się z przedniej części stanu. Jeśli potrzeba więcej, stan jest ponownie mieszany i odczytuje się ciąg dalszy — w ten sposób SHAKE daje tyle, ile zażądano.",
                },
            ],
            security:
                "Nie jest znany żaden praktyczny atak. Tylna część stanu, c, nigdy nie trafia na wyjście, więc rozszerzenie długości też nie działa.",
            uses: "Standardy postkwantowe ML-KEM i ML-DSA (korzystają z SHAKE i SHA-3), nowe protokoły i sprzęt.",
        },
        keccak: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche (zespół Keccak)",
            summary: "Pierwotny Keccak zgłoszony do konkursu SHA-3. Od SHA-3 różni się jednym bajtem dopełnienia.",
            steps: [
                {
                    title: "Dopełnienie",
                    text: "Bez bitów rozdzielających — tylko 1, zera i 1 (w bajtach 0x01 … 0x80). SHA-3 zaczyna natomiast od 0x06.",
                },
                {
                    title: "Wchłanianie, mieszanie, wyciskanie",
                    text: "Dokładnie jak w SHA-3 — stan 1600-bitowy, 24 rundy permutacji Keccak-f.",
                },
            ],
            security: "Takie samo jak w SHA-3. Nie jest znany żaden praktyczny atak.",
            uses: "Ethereum — adresy, skróty transakcji i funkcja keccak256 w inteligentnych kontraktach to Keccak-256, a nie SHA3-256. Dlatego obie wartości się różnią.",
        },
        blake2: {
            by: "Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn · Christian Winnerlein",
            summary:
                "Przyspieszona wersja BLAKE, finalisty konkursu SHA-3: tak bezpieczna jak SHA-2 i szybsza niż MD5.",
            steps: [
                {
                    title: "Wartość początkowa",
                    text: "Wartość początkowa SHA-2, XOR-owana z blokiem parametrów (długość wyniku, długość klucza i inne).",
                },
                {
                    title: "Podział na bloki",
                    text: "128 bajtów w BLAKE2b, 64 bajty w BLAKE2s. Ostatni blok jest uzupełniany zerami; długości się nie zapisuje.",
                },
                {
                    title: "Przygotowanie",
                    text: "8 słów stanu i 8 słów wartości początkowej tworzy 16-słowowy obszar roboczy, XOR-owany z t, czyli liczbą dotychczas przetworzonych bajtów, oraz — w ostatnim bloku — ze znacznikiem, że jest on ostatni.",
                },
                {
                    title: "Mieszanie",
                    text: "W każdej rundzie funkcja G (dodawania, rotacje i operacje XOR z szyfru strumieniowego ChaCha) jest wykonywana 4 razy na kolumnach i 4 razy na przekątnych. Słowa bloku są pobierane w kolejności ustalonej dla każdej rundy.",
                },
                {
                    title: "Wynik",
                    text: "Dwie połowy obszaru roboczego są XOR-owane ze stanem, który na końcu jest zapisywany w porządku little-endian.",
                },
            ],
            security:
                "Nie jest znany żaden praktyczny atak. Tryb, który przyjmuje klucz bezpośrednio, pozwala używać go jako MAC bez HMAC (tutaj obliczany jest HMAC, tak jak w pozostałych algorytmach).",
            uses: "Wewnątrz funkcji skrótu haseł Argon2, w sieci VPN WireGuard (BLAKE2s), jako domyślna funkcja skrótu w libsodium.",
        },
        blake3: {
            by: "Jack O'Connor · Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn",
            summary:
                "BLAKE2s przekształcony w drzewo: im dłuższe dane wejściowe, tym większą ich część można obliczać jednocześnie na wielu rdzeniach i z użyciem SIMD.",
            steps: [
                {
                    title: "Fragmenty",
                    text: "Dane wejściowe są dzielone na fragmenty po 1 KiB; w każdym fragmencie 16 bloków po 64 bajty jest kompresowanych jeden po drugim.",
                },
                {
                    title: "Kompresja",
                    text: "Funkcja kompresji BLAKE2s skrócona do 7 rund; otrzymuje długość bloku, numer fragmentu oraz znaczniki początku i końca.",
                },
                {
                    title: "Drzewo",
                    text: "Wartości fragmentów (po 8 słów) są kompresowane parami w węzły nadrzędne, coraz wyżej, aż zostanie jeden.",
                },
                {
                    title: "Wynik",
                    text: "Wartość odczytuje się z korzenia. Dalsze odczytywanie z rosnącym licznikiem daje wartość dowolnej potrzebnej długości (tutaj 256 bitów).",
                },
            ],
            security:
                "Nie jest znany żaden praktyczny atak. Liczbę rund zmniejszono do 7, ale znane ataki sięgają znacznie mniejszej liczby rund.",
            uses: "Sumy kontrolne w OpenZFS, pamięci podręczne kompilacji, takie jak ccache, szybkie sprawdzanie dużych plików.",
        },
        ripemd: {
            by: "Hans Dobbertin · Antoon Bosselaers · Bart Preneel (europejski projekt RIPE)",
            summary:
                "Funkcja skrótu zaprojektowana w otwartym procesie przez europejskich naukowców; dzieli stan na dwie linie, mieszane osobno.",
            steps: [
                {
                    title: "Dopełnienie",
                    text: "Jak w MD4 — bit 1, zera, pierwotna długość na 64 bitach w porządku little-endian.",
                },
                {
                    title: "Dwie linie",
                    text: "Dla każdego bloku stan jest kopiowany do dwóch linii, mieszanych równolegle przy użyciu różnych funkcji bitowych, kolejności słów i stałych.",
                },
                {
                    title: "Mieszanie",
                    text: "5 rund po 16 kroków w każdej linii w RIPEMD-160 i RIPEMD-320, 4 rundy po 16 kroków w RIPEMD-256.",
                },
                {
                    title: "Łączenie",
                    text: "RIPEMD-160 dodaje wyniki obu linii na krzyż, tworząc stan złożony z 5 słów.",
                },
                { title: "Wynik", text: "Stan w porządku little-endian." },
            ],
            security:
                "Nie jest znany żaden praktyczny atak na RIPEMD-160. Jednak przy wartości 160-bitowej jego zapas odporności na kolizje (około 2⁸⁰ obliczeń) jest jak na dzisiejsze standardy dość mały.",
            uses: "Adresy Bitcoin (wartość SHA-256 klucza publicznego przepuszczona przez RIPEMD-160 — HASH160), starsze wersje OpenPGP.",
        },
        whirlpool: {
            by: "Vincent Rijmen (współtwórca AES) · Paulo S. L. M. Barreto",
            summary: "Funkcja skrótu zbudowana na 512-bitowym szyfrze blokowym przypominającym AES.",
            steps: [
                {
                    title: "Dopełnienie",
                    text: "Bit 1, zera, a potem pierwotna długość na 256 bitach.",
                },
                { title: "Podział na bloki", text: "Dane wejściowe są dzielone na bloki po 512 bitów." },
                {
                    title: "Szyfrowanie",
                    text: "Każdy blok jest szyfrowany 512-bitowym szyfrem blokowym W, a kluczem jest dotychczasowy stan.",
                },
                {
                    title: "W",
                    text: "10 rund na macierzy 8 × 8 bajtów — podstawianie bajtów, przesuwanie kolumn, mieszanie wierszy, dodawanie klucza.",
                },
                {
                    title: "Miyaguchi–Preneel",
                    text: "Szyfrogram jest XOR-owany z blokiem i dotychczasowym stanem, co daje nowy stan.",
                },
                { title: "Wynik", text: "Ostatni stan: 64 bajty." },
            ],
            security: "Nie jest znany żaden praktyczny atak.",
            uses: "Wyprowadzanie kluczy w VeraCrypt (jedna z opcji), systemy zgodne ze standardem ISO/IEC.",
        },
        sm3: {
            by: "Chińska Państwowa Administracja Kryptografii (OSCCA)",
            summary:
                "Funkcja skrótu z chińskich standardów kryptografii komercyjnej; ma te same rozmiary co SHA-256 i bardzo podobną budowę.",
            steps: [
                {
                    title: "Dopełnienie",
                    text: "Jak w SHA-256 — bit 1, zera, pierwotna długość na 64 bitach w porządku big-endian.",
                },
                {
                    title: "Rozszerzanie",
                    text: "16 słów jest rozszerzanych do 132 (68 + 64).",
                },
                {
                    title: "Mieszanie",
                    text: "Stan złożony z 8 słów jest mieszany w 64 rundach. Pierwsze 16 rund i ostatnie 48 mają różne funkcje bitowe i stałe.",
                },
                {
                    title: "Łączenie",
                    text: "Wymieszany stan jest XOR-owany ze stanem sprzed bloku (SHA-256 go dodaje).",
                },
                { title: "Wynik", text: "8 słów w porządku big-endian: 32 bajty." },
            ],
            security: "Nie jest znany żaden praktyczny atak.",
            uses: "Chińska kryptografia komercyjna, na przykład podpisy SM2 i TLCP, płatności i certyfikaty w Chinach.",
        },
        crc: {
            by: "W. Wesley Peterson (1961) — zasada cyklicznego kodu nadmiarowego",
            summary:
                "Reszta z dzielenia danych wejściowych, odczytanych jako wielomian binarny, przez ustalony wielomian. Szerokość, wielomian, wartość początkowa, kolejność bitów i końcowy XOR tworzą razem model.",
            steps: [
                {
                    title: "Rejestr",
                    text: "Rejestr o szerokości wartości (16, 32 lub 64 bity) jest wypełniany wartością początkową.",
                },
                {
                    title: "Wsuwanie",
                    text: "Bity danych wejściowych są wsuwane po jednym. Model odbity (reflected) pobiera z każdego bajtu najpierw najmniej znaczący bit.",
                },
                {
                    title: "Dzielenie",
                    text: "Gdy wysunięty bit ma wartość 1, rejestr jest XOR-owany z wielomianem — to dzielenie binarne bez przeniesień. W praktyce przygotowane wcześniej tablice pozwalają przetwarzać kilka bajtów naraz.",
                },
                {
                    title: "Wynik",
                    text: "Pozostała reszta, XOR-owana z wartością końcowego XOR.",
                },
            ],
            security:
                "Nie zapewnia żadnego bezpieczeństwa: znając wielomian, łatwo utworzyć dane wejściowe o dowolnej wybranej wartości. Jednak n-bitowy CRC wykrywa każdy błąd, który mieści się w obrębie najwyżej n bitów.",
            uses: "Wykrywanie błędów w komunikacji i przechowywaniu danych.",
        },
        adler32: {
            by: "Mark Adler (zlib)",
            summary: "Suma kontrolna zaprojektowana tak, by obliczać ją szybciej niż CRC-32.",
            steps: [
                { title: "Początek", text: "Na początku A ma wartość 1, a B — wartość 0." },
                {
                    title: "Dodawanie",
                    text: "Każdy bajt jest dodawany do A, a nowa wartość A — do B; obie sumy modulo 65521 (największa liczba pierwsza mniejsza od 2¹⁶).",
                },
                { title: "Wynik", text: "B jako starsze 16 bitów i A jako młodsze 16 bitów: razem 32 bity." },
            ],
            security:
                "Nie zapewnia żadnego bezpieczeństwa. Przy krótkich danych wejściowych wartości nie rozkładają się równomiernie, więc wykrywa mniej błędów niż CRC-32. Jest za to bardzo szybki.",
            uses: "Format zlib (wartość kontrolna na końcu strumienia), podstawa kroczącej sumy kontrolnej w rsync.",
        },
        xxhash: {
            by: "Yann Collet (twórca LZ4 i Zstandard)",
            summary:
                "Niekryptograficzne funkcje skrótu zaprojektowane tak, by działały z szybkością zbliżoną do szybkości odczytu pamięci.",
            steps: [
                {
                    title: "Paski",
                    text: "Dane wejściowe są cięte na paski — po 16 bajtów w XXH32, 32 bajty w XXH64, 64 bajty w XXH3.",
                },
                {
                    title: "Tory",
                    text: "Każdy pasek jest dzielony na tory (lanes), po jednym na akumulator; każdy tor jest mnożony przez dużą liczbę pierwszą i poddawany rotacji. Tory nigdy na siebie nie czekają, więc procesor oblicza je jednocześnie.",
                },
                {
                    title: "Łączenie",
                    text: "Akumulatory są poddawane rotacji i sumowane, po czym dołączane są pozostałe bajty, których było za mało na pasek.",
                },
                {
                    title: "Rozpraszanie",
                    text: "Mnożenia, przesunięcia i operacje XOR równomiernie rozpraszają bity (efekt lawinowy).",
                },
            ],
            security:
                "Nie są kryptograficznie bezpieczne: dane wejściowe o tej samej wartości można utworzyć celowo. Celem jest mała liczba przypadkowych kolizji przy bardzo dużej szybkości.",
            uses: "Kontrola integralności ramek w LZ4 i Zstandard, bazy danych (RocksDB), tablice mieszające i wyszukiwanie duplikatów.",
        },
    },
    notes: {
        sha224: "SHA-256 z inną wartością początkową; z wartości zachowuje się tylko pierwsze 224 bity.",
        sha256: "Podstawowa odmiana rodziny — słowa 32-bitowe, bloki 512-bitowe, 64 rundy.",
        sha384: "SHA-512 z inną wartością początkową; z wartości zachowuje się tylko pierwsze 384 bity.",
        sha512: "Słowa 64-bitowe, bloki 1024-bitowe, 80 rund. Na komputerach 64-bitowych często szybszy niż SHA-256.",
        "sha512-224":
            "SHA-512 obliczany od innej wartości początkowej, z zachowaniem pierwszych 224 bitów. Wartość początkową uzyskuje się, obliczając skrót tekstu „SHA-512/224”.",
        "sha512-256":
            "Tworzony tak samo, z zachowaniem pierwszych 256 bitów. Tej samej długości co SHA-256, ale szybszy na komputerach 64-bitowych i odporny na rozszerzenie długości.",
        "sha3-224":
            "Wartość tej samej długości co w SHA-224. Przy pojemności 448 bitów jego szybkość r jest największa z całej czwórki.",
        "sha3-256": "Wartość tej samej długości co w SHA-256 — najczęściej używany wariant SHA-3.",
        "sha3-384": "Wartość tej samej długości co w SHA-384.",
        "sha3-512":
            "Wartość tej samej długości co w SHA-512. Przy pojemności 1024 bitów jego szybkość r jest najmniejsza, a sam algorytm — najwolniejszy.",
        shake128:
            "Wynik o dowolnej wybranej długości (XOF); tutaj 256 bitów. Pojemność 256 bitów daje bezpieczeństwo 128-bitowe.",
        shake256: "Tutaj 512 bitów. Pojemność 512 bitów daje bezpieczeństwo 256-bitowe.",
        keccak224: "Te same rozmiary co w SHA3-224; różni się tylko dopełnienie.",
        keccak256: "Funkcja keccak256 używana w Ethereum. Te same rozmiary co w SHA3-256; różni się tylko dopełnienie.",
        keccak384: "Te same rozmiary co w SHA3-384; różni się tylko dopełnienie.",
        keccak512: "Te same rozmiary co w SHA3-512; różni się tylko dopełnienie.",
        blake2b512: "Dla komputerów 64-bitowych — słowa 64-bitowe, bloki 128-bajtowe, 12 rund.",
        blake2s256: "Dla komputerów 32-bitowych i małych urządzeń — słowa 32-bitowe, bloki 64-bajtowe, 10 rund.",
        ripemd160: "Podstawowa odmiana rodziny. Na końcu dwie linie są łączone na krzyż w 160 bitów.",
        ripemd256:
            "RIPEMD-128 o podwojonej szerokości. Dwie linie nie są łączone na końcu; zamiast tego po każdej rundzie wymieniają się jednym słowem. Wartość jest dłuższa, ale według projektantów bezpieczeństwo jest takie samo jak w RIPEMD-128.",
        ripemd320: "RIPEMD-160 poszerzony w ten sam sposób. Bezpieczeństwo jest takie samo jak w RIPEMD-160.",
        "crc16-arc": "Używany w protokole komunikacyjnym bisync firmy IBM oraz w archiwach ARC i LHA.",
        "crc16-ccitt-false":
            "„CCITT-FALSE” to rozpowszechniona nazwa zwyczajowa; w katalogu CRC nosi on nazwę CRC-16/IBM-3740. Często spotykany w systemach wbudowanych i urządzeniach komunikacyjnych.",
        "crc16-modbus": "Kontrola błędów w Modbus RTU, protokole przemysłowym.",
        "crc16-xmodem": "Przesyłanie plików w protokołach XMODEM i ZMODEM.",
        crc32: "zip, gzip, PNG, Ethernet. Zwykle to właśnie ten wariant kryje się pod nazwą „CRC32”.",
        crc32c: "iSCSI, ext4, Btrfs. Procesory Intel obliczają go bezpośrednio instrukcją SSE4.2.",
        "crc64-xz": "Wartość kontrolna formatu xz.",
        xxh32: "4 tory po 32 bity, paski 16-bajtowe. Kontrola integralności ramek w LZ4.",
        xxh64: "4 tory po 64 bity, paski 32-bajtowe; na komputerach 64-bitowych szybszy niż XXH32. Kontrola integralności ramek w Zstandard.",
        "xxh3-64":
            "8 akumulatorów po 64 bity i 192-bajtowy sekret, przetwarzanie po 64 bajty naraz. Bardzo szybki z SIMD, a także przy krótkich danych wejściowych.",
        "xxh3-128": "128-bitowa wersja XXH3 — prawie żadnych przypadkowych kolizji nawet wśród miliardów wartości.",
    },
};
