// The algorithms explained, in Turkish — the keys and the placeholders follow en.ts.

import type { Explanation } from "./en";

export const tr: Explanation = {
    labels: {
        list: "Algoritmalar",
        kindOf: "{kind} · {bits} · {family} ailesi",
        useIt: "Hesaplamada kullan",
        structure: "Yapı",
        block: "Blok",
        blockValue: "{bits} bit ({bytes} bayt)",
        byteAtATime: "Her seferinde bir bayt",
        rounds: "Tur sayısı",
        roundsValue: "{rounds}",
        roundsSteps: "{rounds} tur × {steps} adım",
        state: "Durum",
        stateValue: "{bits} bitlik {words} sözcük",
        rateCapacity: "Oran · kapasite",
        rateCapacityValue: "{rate} bit · {capacity} bit",
        polynomial: "Polinom",
        init: "Başlangıç değeri",
        bitOrder: "Bit sırası",
        reflected: "Önce en az anlamlı bit (yansıtılmış)",
        notReflected: "Önce en anlamlı bit",
        xorout: "Son XOR",
        published: "Yayım yılı",
        year: "{year}",
        by: "Tasarlayan",
        standard: "Tanımlandığı belge",
        howItWorks: "Nasıl hesaplanır",
        security: "Güvenlik",
        uses: "Nerede kullanılır",
        family: "Aynı aile",
    },
    overview: {
        title: "Hash nedir?",
        intro: [
            "Bir hash fonksiyonu, uzunluğu ne olursa olsun bir girdiyi alır ve her zaman aynı uzunlukta bir değer verir. Aynı girdi her zaman aynı değeri verir; tek bir biti farklı olan bir girdi ise bambaşka bir değer verir.",
            "Hash değeri bu yüzden bir dosyanın parmak izi gibi iş görür. İndirilen bir dosyanın değeri indirme sayfasındaki değerle eşleşiyorsa dosya yolda değişmemiştir.",
            "Girdi, hash değerinden geri elde edilemez. Hash, şifreleme değildir.",
        ],
        kindsTitle: "Üç tür",
        kinds: {
            cryptographic:
                "Hiç kimse aynı değeri veren başka bir girdiyi kasıtlı olarak üretememelidir. İmzalarda, sertifikalarda ve dosya doğrulamada kullanılır.",
            checksum:
                "Aktarım veya saklama sırasında kazara oluşan hataları hızlıca yakalar. Veriyi kasıtlı olarak değiştiren birini durdurmaz.",
            fast: "Hızın önemli olduğu yerlerde kullanılır: hash tabloları, yinelenenleri bulma, önbellek anahtarları. Kriptografik olarak güvenli değildir.",
        },
        adviceTitle: "Hangisini seçmeli?",
        advice: {
            download: {
                title: "İndirilen bir dosyayı doğrulama",
                text: "Sayfanın belirttiği algoritmayı seçin. Sayfa bir algoritma belirtmiyorsa:",
            },
            new: { title: "Yeni bir değer kaydetme", text: "Bugün yaygın olarak kullanılan ve güvenli olanlar:" },
            errors: { title: "Yalnızca kazara oluşan hataları yakalama", text: "zip ve PNG ile aynı değer:" },
            fast: {
                title: "Çok sayıda dosyayı hızlıca karşılaştırma",
                text: "Güvenlik için değil, ama çok hızlı:",
            },
            avoid: {
                title: "Kaçınılması gerekenler",
                text: "Bunlarda gerçekten çakışma üretildi. Yalnızca eski değerlerle karşılaştırmak için kullanın:",
            },
            passwords: {
                title: "Parola saklama",
                text: "Bunların hiçbiri buna uygun değildir. Kasıtlı olarak yavaş tasarlanmış bir parola hash fonksiyonu kullanın; örneğin bcrypt, scrypt veya Argon2.",
            },
        },
    },
    structures: {
        iterated: {
            name: "Yinelemeli sıkıştırma + sağlama toplamı",
            caption:
                "Bloklar sıkıştırma fonksiyonu f'ye birbiri ardına girer, ardından bir blok daha girer: tüm girdinin sağlama toplamı.",
        },
        "merkle-damgard": {
            name: "Merkle–Damgård",
            caption:
                "Bloklar sıkıştırma fonksiyonu f'ye birbiri ardına girer. f fonksiyonu o ana kadarki durumu ve bir bloğu alıp yeni durumu verir. Son blok girdinin uzunluğunu içerir.",
        },
        haifa: {
            name: "HAIFA (sayaçlı Merkle–Damgård)",
            caption:
                "f fonksiyonu ayrıca o ana kadarki bayt sayısı olan t'yi de alır ve son blok, son olduğunu gösteren bir işaret taşır. Uzunluk ayrıca yazılmaz.",
        },
        sponge: {
            name: "Sünger",
            caption:
                "Her blok, durumun ön kısmı olan r'ye (oran, İng. rate) XOR'lanır, ardından durum f permütasyonuyla karıştırılır (emme). Son bloktan sonra değer r'den okunur (sıkma). Girdi, arka kısım olan c'ye (kapasite) hiçbir zaman doğrudan dokunmaz.",
        },
        tree: {
            name: "Ağaç",
            caption:
                "1 KiB boyutundaki her parça kendi başına sıkıştırılır; değerleri ikişer ikişer birleştirilir ve tek bir değer kalana kadar yukarı doğru böyle sürer. Parçalar aynı anda hesaplanabilir.",
        },
        crc: {
            name: "Polinom bölmesi",
            caption:
                "Girdinin bitleri bir yazmaca kaydırılır; dışarı kayan bit her 1 olduğunda polinom XOR'lanır. En sonda elde edilen kalan, değerin kendisidir.",
        },
        sums: {
            name: "İki toplam",
            caption:
                "A baytları toplar, B ise A'nın aldığı değerleri toplar (ikisi de mod 65521). Değer, B'nin ardına A eklenerek oluşur.",
        },
        lanes: {
            name: "Kulvarlar",
            caption:
                "Girdi şeritlere bölünür, birkaç akümülatöre dağıtılır ve çarpma ile döndürme yoluyla karıştırılır. Sonunda akümülatörler birleştirilir ve bitler eşit biçimde yayılır.",
        },
    },
    families: {
        md2: {
            by: "Ronald Rivest (MIT)",
            summary:
                "8 bitlik bilgisayarlar için yapılmış erken dönem bir hash fonksiyonu; her şeyi bayt bayt hesaplar.",
            steps: [
                {
                    title: "Dolgu",
                    text: "Uzunluğu 16 baytın bir katına tamamlamak için, eksik bayt sayısı n olmak üzere (1 ile 16 arası), değeri n olan n bayt eklenir.",
                },
                {
                    title: "Sağlama toplamı",
                    text: "Tüm girdinin 16 baytlık sağlama toplamı hesaplanır ve bir blok daha olarak eklenir.",
                },
                {
                    title: "Karıştırma",
                    text: "O ana kadarki 16 baytlık durum ile blok, 48 baytlık bir çalışma alanı oluşturur; 18 tur boyunca bu alanın her baytı, π'nin basamaklarından üretilmiş 256 baytlık bir yerine koyma tablosu üzerinden değiştirilir.",
                },
                { title: "Çıktı", text: "Durumun ilk 16 baytı değerdir." },
            ],
            security:
                "Sıkıştırma fonksiyonunda çakışmalar bulunmuştur ve ön görüntü (preimage) saldırıları bilinmektedir. 2011'de RFC 6149 ile “tarihî” statüsüne alındı. Yalnızca eski değerlerle karşılaştırmak için kullanın.",
            uses: "1990'ların başındaki PEM e-posta şifrelemesi ve eski X.509 sertifikalarının imzaları.",
        },
        md4: {
            by: "Ronald Rivest (MIT)",
            summary:
                "32 bitlik bilgisayarlarda hızlı çalışması için yapılmış bir hash fonksiyonu; MD5, SHA-1 ve RIPEMD'nin hepsi onun biçimini izledi.",
            steps: [
                {
                    title: "Dolgu",
                    text: "Bir 1 biti eklenir; ardından uzunluk 512 bitin bir katından 64 bit eksik olana kadar 0'lar, sonra da bit cinsinden özgün uzunluk 64 bit olarak, little-endian biçimde eklenir.",
                },
                { title: "Bloklara bölme", text: "Girdi 512 bitlik (16 sözcük) bloklara bölünür." },
                {
                    title: "Karıştırma",
                    text: "4 sözcüklük bir durum (A, B, C, D) 3 tur × 16 adımda karıştırılır. Her turun kendi bit fonksiyonu vardır (seçim, çoğunluk, XOR); her adım bloğun bir sözcüğünü ekler ve sola döndürür. İkinci ve üçüncü turlar ayrıca √2 ve √3'ten gelen sabitleri ekler.",
                },
                { title: "Toplama", text: "Karıştırılan durum, bloktan önceki duruma eklenir." },
                { title: "Çıktı", text: "4 sözcük, little-endian: 16 bayt." },
            ],
            security:
                "Hans Dobbertin 1995'te bir çakışma buldu; çakışmalar artık elle hesaplanabilecek kadar kolaydır. 2011'de RFC 6150 ile “tarihî” statüsüne alındı.",
            uses: "Windows NTLM parola hash değerleri, eDonkey ve eMule dosya hash değerleri (ed2k).",
        },
        md5: {
            by: "Ronald Rivest (MIT)",
            summary: "MD4'ün daha özenli bir sürümü; uzun süre en yaygın kullanılan hash fonksiyonu oldu.",
            steps: [
                {
                    title: "Dolgu",
                    text: "MD4'teki gibi — bir 1 biti, 0'lar, 64 bit olarak özgün uzunluk, little-endian.",
                },
                { title: "Bloklara bölme", text: "Girdi 512 bitlik (16 sözcük) bloklara bölünür." },
                {
                    title: "Karıştırma",
                    text: "4 sözcüklük bir durum 4 tur × 16 adımda karıştırılır. Her adım bir bit fonksiyonunu (F, G, H, I), bloğun bir sözcüğünü ve sinüs fonksiyonundan üretilen bir sabiti, ⌊|sin i| × 2³²⌋, ekler; döndürür ve komşu sözcüğü ekler.",
                },
                { title: "Toplama", text: "Karıştırılan durum, bloktan önceki duruma eklenir." },
                { title: "Çıktı", text: "4 sözcük, little-endian: 16 bayt." },
            ],
            security:
                "Wang Xiaoyun ve arkadaşları 2004'te çakışmalar yayımladı; sıradan bir bilgisayar artık saniyeler ila dakikalar içinde bir çakışma üretir. 2008'de araştırmacılar bir MD5 çakışmasını kullanarak sahte bir sertifika otoritesi sertifikası üretti; 2012'de Flame kötü amaçlı yazılımı aynı yolla bir Microsoft imzasını taklit etti. Bir dosyanın kazara bozulup bozulmadığını yine gösterir, ancak birinin onu kasıtlı olarak değiştirip değiştirmediğini göstermez.",
            uses: "İndirme sayfalarındaki sağlama toplamları, eski sistemlerde dosyaları tanımlama, önbellek anahtarları.",
        },
        sha1: {
            by: "ABD Ulusal Güvenlik Ajansı (NSA); bir NIST standardı",
            summary:
                "1990'ların sonundan itibaren yaklaşık yirmi yıl boyunca internet güvenliğinin standart hash fonksiyonu.",
            steps: [
                {
                    title: "Dolgu",
                    text: "Bir 1 biti, 0'lar, ardından 64 bit olarak özgün uzunluk, big-endian.",
                },
                { title: "Bloklara bölme", text: "Girdi 512 bitlik (16 sözcük) bloklara bölünür." },
                {
                    title: "Genişletme",
                    text: "16 sözcük, XOR ve 1 bitlik bir döndürmeyle 80 sözcüğe genişletilir. Kendisinden önceki SHA-0'dan farkı bu tek döndürmedir.",
                },
                {
                    title: "Karıştırma",
                    text: "5 sözcüklük bir durum (A–E) 80 adımda karıştırılır. Bit fonksiyonu ve sabit her 20 adımda bir değişir.",
                },
                { title: "Toplama", text: "Karıştırılan durum, bloktan önceki duruma eklenir." },
                { title: "Çıktı", text: "5 sözcük, big-endian: 20 bayt." },
            ],
            security:
                "Google ve CWI 2017'de gerçek bir çakışma (içerikleri farklı iki PDF) yayımladı; 2020'de bunu, başlangıçları serbestçe seçilen bir çakışma izledi. NIST, SHA-1'i 2030'a kadar tümüyle kullanımdan kaldırıyor.",
            uses: "Git commit kimlikleri (çakışma algılama eklenmiş SHA-1), BitTorrent v1 parça hash değerleri, eski sertifikalar.",
        },
        sha2: {
            by: "ABD Ulusal Güvenlik Ajansı (NSA); bir NIST standardı",
            summary:
                "Bugün en yaygın kullanılan kriptografik hash fonksiyonu ailesi; iki biçimi vardır: 32 bitlik sözcüklerle SHA-256 biçimi ve 64 bitlik sözcüklerle SHA-512 biçimi.",
            steps: [
                {
                    title: "Dolgu",
                    text: "Bir 1 biti, 0'lar, ardından özgün uzunluk, big-endian (SHA-256 biçiminde 64 bit, SHA-512 biçiminde 128 bit).",
                },
                {
                    title: "Bloklara bölme",
                    text: "SHA-256 biçiminde 512 bitlik, SHA-512 biçiminde 1024 bitlik bloklar — ikisinde de 16 sözcük.",
                },
                {
                    title: "Genişletme",
                    text: "16 sözcük; döndürme, kaydırma ve XOR ile 64 sözcüğe (SHA-512 biçiminde 80) genişletilir.",
                },
                {
                    title: "Karıştırma",
                    text: "8 sözcüklük bir durum (a–h) tur tur karıştırılır; her turda seçim (Ch) ve çoğunluk (Maj) fonksiyonları, üç döndürmenin XOR'u (Σ), bloğun bir sözcüğü ve ilk asal sayıların küp köklerinden gelen bir tur sabiti eklenir.",
                },
                { title: "Toplama", text: "Karıştırılan durum, bloktan önceki duruma eklenir." },
                {
                    title: "Çıktı",
                    text: "8 sözcük, big-endian; kısa sürümler yalnızca baş kısmı tutar.",
                },
            ],
            security:
                "Bilinen pratik bir saldırı yoktur. Ancak yalnızca değerden yola çıkarak, girdinin sonuna ekleme yapılmış hâlinin değeri hesaplanabilir (uzunluk uzatma, İng. length extension); bu yüzden girdinin önüne konan bir sır kimlik doğrulama için kullanılmamalıdır — HMAC kullanın. Değerin büyük bölümünü kesip atan SHA-384, SHA-512/224 ve SHA-512/256 bu saldırıya dayanıklıdır.",
            uses: "İndirilen dosyaların doğrulanması, TLS sertifikaları ve kod imzalama, Bitcoin (iki kez SHA-256), Linux paketleri, Git'in yeni depo biçimi.",
        },
        sha3: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche (Keccak ekibi)",
            summary:
                "NIST'in 2012'deki yarışmasında seçilen Keccak'ın standart hâline getirilmiş biçimi. SHA-2'den tümüyle farklı kurulmuştur; böylece SHA-2'de bulunacak bir sorun onu da sarsmaz.",
            steps: [
                {
                    title: "Dolgu",
                    text: "Ayırma bitleri eklenir (SHA-3 için 01, SHAKE için 1111); ardından oran r'nin bir katına ulaşana kadar 1, 0'lar ve 1 eklenir.",
                },
                {
                    title: "Emme",
                    text: "Her blok (r bit), 1600 bitlik bir durumun (64 bitlik 5 × 5 kulvar) ön kısmına XOR'lanır; ardından Keccak-f permütasyonu durumu karıştırır.",
                },
                {
                    title: "Keccak-f",
                    text: "Her biri beş adımdan oluşan 24 tur — θ (sütunların eşliğini yayar), ρ (kulvarları döndürür), π (kulvarların yerini değiştirir), χ (doğrusal olmayan tek adım) ve ι (bir tur sabiti).",
                },
                {
                    title: "Sıkma",
                    text: "Değer durumun ön kısmından okunur. Daha fazlası gerekirse durum yeniden karıştırılır ve okumaya devam edilir — SHAKE istenen uzunlukta çıktıyı böyle verir.",
                },
            ],
            security:
                "Bilinen pratik bir saldırı yoktur. Durumun arka kısmı olan c hiçbir zaman dışarı çıkmadığı için uzunluk uzatma da işe yaramaz.",
            uses: "Kuantum sonrası standartlar ML-KEM ve ML-DSA (SHAKE ve SHA-3 kullanırlar), yeni protokoller ve donanımlar.",
        },
        keccak: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche (Keccak ekibi)",
            summary: "SHA-3 yarışmasına sunulan özgün Keccak. SHA-3'ten farkı dolgudaki tek bir bayttır.",
            steps: [
                {
                    title: "Dolgu",
                    text: "Ayırma biti yoktur — yalnızca 1, 0'lar ve 1 (bayt olarak 0x01 … 0x80). SHA-3 ise 0x06 ile başlar.",
                },
                {
                    title: "Emme, karıştırma, sıkma",
                    text: "Tam olarak SHA-3'teki gibi — 1600 bitlik bir durum, Keccak-f permütasyonunun 24 turu.",
                },
            ],
            security: "SHA-3 ile aynıdır. Bilinen pratik bir saldırı yoktur.",
            uses: "Ethereum — adresler, işlem hash değerleri ve akıllı sözleşmelerdeki keccak256, SHA3-256 değil Keccak-256'dır. Değerlerinin farklı olmasının nedeni budur.",
        },
        blake2: {
            by: "Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn · Christian Winnerlein",
            summary: "SHA-3 finalisti BLAKE'in hızlandırılmış hâli: SHA-2 kadar güvenli ve MD5'ten hızlı.",
            steps: [
                {
                    title: "Başlangıç değeri",
                    text: "SHA-2'nin başlangıç değeri, bir parametre bloğuyla (çıktı uzunluğu, anahtar uzunluğu vb.) XOR'lanır.",
                },
                {
                    title: "Bloklara bölme",
                    text: "BLAKE2b için 128 bayt, BLAKE2s için 64 bayt. Son blok 0'larla doldurulur; uzunluk yazılmaz.",
                },
                {
                    title: "Hazırlık",
                    text: "Durumun 8 sözcüğü ile başlangıç değerinin 8 sözcüğü 16 sözcüklük bir çalışma alanı oluşturur; bu alan, o ana kadarki bayt sayısı olan t ile ve — son blokta — bloğun son olduğunu gösteren bir işaretle XOR'lanır.",
                },
                {
                    title: "Karıştırma",
                    text: "Her tur, G fonksiyonunu (ChaCha akış şifresinden alınan toplama, döndürme ve XOR işlemleri) sütunlar üzerinde 4 kez, köşegenler üzerinde 4 kez çalıştırır. Bloğun sözcükleri her tur için belirlenmiş bir sırayla girer.",
                },
                {
                    title: "Çıktı",
                    text: "Çalışma alanının iki yarısı duruma XOR'lanır; durum en sonda little-endian olarak yazılır.",
                },
            ],
            security:
                "Bilinen pratik bir saldırı yoktur. Anahtarı doğrudan alan bir kipi, onu HMAC olmadan bir MAC yapar (burada diğerleri gibi HMAC olarak hesaplanır).",
            uses: "Argon2 parola hash fonksiyonunun içinde, WireGuard VPN'de (BLAKE2s), libsodium'un varsayılan hash fonksiyonu olarak.",
        },
        blake3: {
            by: "Jack O'Connor · Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn",
            summary:
                "BLAKE2s'in ağaca dönüştürülmüş hâli; böylece girdi uzadıkça daha büyük bir bölümü birden çok çekirdekte ve SIMD ile aynı anda hesaplanır.",
            steps: [
                {
                    title: "Parçalar",
                    text: "Girdi 1 KiB boyutunda parçalara bölünür; her parçanın 64 baytlık 16 bloğu birbiri ardına sıkıştırılır.",
                },
                {
                    title: "Sıkıştırma",
                    text: "BLAKE2s'in 7 tura indirilmiş sıkıştırma fonksiyonu; bloğun uzunluğunu, parçanın numarasını, başlangıç ve bitiş işaretlerini de alır.",
                },
                {
                    title: "Ağaç",
                    text: "Parçaların değerleri (her biri 8 sözcük) ikişer ikişer sıkıştırılarak üst düğümleri oluşturur; tek bir düğüm kalana kadar yukarı doğru böyle sürer.",
                },
                {
                    title: "Çıktı",
                    text: "Değer kök düğümden okunur. Artan bir sayaçla okumayı sürdürmek, gerektiği kadar uzun bir değer verir (burada 256 bit).",
                },
            ],
            security:
                "Bilinen pratik bir saldırı yoktur. Tur sayısı 7'ye indirildi, ancak bilinen saldırılar bundan çok daha az tura ulaşabiliyor.",
            uses: "OpenZFS sağlama toplamları, ccache gibi derleme önbellekleri, büyük dosyaların hızlıca doğrulanması.",
        },
        ripemd: {
            by: "Hans Dobbertin · Antoon Bosselaers · Bart Preneel (Avrupa'nın RIPE projesi)",
            summary:
                "Avrupalı akademisyenlerin açık bir süreçle tasarladığı bir hash fonksiyonu; durumu, ayrı ayrı karıştırılan iki kola böler.",
            steps: [
                {
                    title: "Dolgu",
                    text: "MD4'teki gibi — bir 1 biti, 0'lar, 64 bit olarak özgün uzunluk, little-endian.",
                },
                {
                    title: "İki kol",
                    text: "Her blok için durum iki kola kopyalanır; kollar farklı bit fonksiyonları, sözcük sıraları ve sabitlerle yan yana karıştırılır.",
                },
                {
                    title: "Karıştırma",
                    text: "RIPEMD-160 ve RIPEMD-320 için her kolda 5 tur × 16 adım, RIPEMD-256 için 4 tur × 16 adım.",
                },
                {
                    title: "Birleştirme",
                    text: "RIPEMD-160, iki kolun sonuçlarını çapraz biçimde toplayarak 5 sözcüklük bir durum elde eder.",
                },
                { title: "Çıktı", text: "Durum, little-endian." },
            ],
            security:
                "RIPEMD-160'a karşı bilinen pratik bir saldırı yoktur. Ancak 160 bitlik bir değerle, çakışmalara karşı güvenlik payı (yaklaşık 2⁸⁰ hesaplama) bugünün ölçülerine göre dar kalır.",
            uses: "Bitcoin adresleri (bir açık anahtarın SHA-256 değerinin RIPEMD-160'tan geçirilmesi — HASH160), eski OpenPGP.",
        },
        whirlpool: {
            by: "Vincent Rijmen (AES'in tasarımcılarından) · Paulo S. L. M. Barreto",
            summary: "AES'e benzeyen 512 bitlik bir blok şifre üzerine kurulu bir hash fonksiyonu.",
            steps: [
                {
                    title: "Dolgu",
                    text: "Bir 1 biti, 0'lar, ardından 256 bit olarak özgün uzunluk.",
                },
                { title: "Bloklara bölme", text: "Girdi 512 bitlik bloklara bölünür." },
                {
                    title: "Şifreleme",
                    text: "Her blok, o ana kadarki durum anahtar olarak kullanılarak 512 bitlik blok şifre W ile şifrelenir.",
                },
                {
                    title: "W",
                    text: "8 × 8'lik bir bayt matrisi üzerinde 10 tur — bayt yerine koyma, sütun kaydırma, satır karıştırma, anahtar ekleme.",
                },
                {
                    title: "Miyaguchi–Preneel",
                    text: "Şifreli metin, blok ve o ana kadarki durumla XOR'lanarak yeni durumu oluşturur.",
                },
                { title: "Çıktı", text: "Son durum: 64 bayt." },
            ],
            security: "Bilinen pratik bir saldırı yoktur.",
            uses: "VeraCrypt'te anahtar türetme (seçeneklerden biri), ISO/IEC standardını izleyen sistemler.",
        },
        sm3: {
            by: "Çin Devlet Kriptografi İdaresi (OSCCA)",
            summary:
                "Çin'in ticari kriptografi standartlarının hash fonksiyonu; SHA-256 ile aynı boyuttadır ve ona çok benzer biçimde kurulmuştur.",
            steps: [
                {
                    title: "Dolgu",
                    text: "SHA-256'daki gibi — bir 1 biti, 0'lar, 64 bit olarak özgün uzunluk, big-endian.",
                },
                {
                    title: "Genişletme",
                    text: "16 sözcük 132 sözcüğe (68 + 64) genişletilir.",
                },
                {
                    title: "Karıştırma",
                    text: "8 sözcüklük bir durum 64 turda karıştırılır. İlk 16 tur ile son 48 turun bit fonksiyonları ve sabitleri farklıdır.",
                },
                {
                    title: "Birleştirme",
                    text: "Karıştırılan durum, bloktan önceki duruma XOR'lanır (SHA-256 ise toplar).",
                },
                { title: "Çıktı", text: "8 sözcük, big-endian: 32 bayt." },
            ],
            security: "Bilinen pratik bir saldırı yoktur.",
            uses: "SM2 imzaları ve TLCP gibi Çin ticari kriptografisi, Çin'deki ödemeler ve sertifikalar.",
        },
        crc: {
            by: "W. Wesley Peterson (1961) — döngüsel artıklık denetiminin ilkesi",
            summary:
                "İkili bir polinom olarak okunan girdinin sabit bir polinoma bölümünden kalan. Genişlik, polinom, başlangıç değeri, bit sırası ve son XOR birlikte bir model oluşturur.",
            steps: [
                {
                    title: "Yazmaç",
                    text: "Değer kadar geniş bir yazmaç (16, 32 veya 64 bit) başlangıç değeriyle doldurulur.",
                },
                {
                    title: "İçeri kaydırma",
                    text: "Girdinin bitleri birer birer içeri kaydırılır. Yansıtılmış bir model her baytın en az anlamlı bitini önce alır.",
                },
                {
                    title: "Bölme",
                    text: "Dışarı kayan bit her 1 olduğunda polinom XOR'lanır — eldesiz ikili bölme. Uygulamada, önceden hazırlanmış tablolar bir seferde birkaç bayt işler.",
                },
                {
                    title: "Çıktı",
                    text: "Geriye kalan, son XOR değeriyle XOR'lanır.",
                },
            ],
            security:
                "Hiçbir güvenlik sağlamaz: polinomu bilen biri, istediği değeri veren bir girdiyi kolayca üretir. Buna karşılık n bitlik bir CRC, n bit veya daha dar bir aralığa sığan her hatayı yakalar.",
            uses: "İletişimde ve depolamada hata yakalama.",
        },
        adler32: {
            by: "Mark Adler (zlib)",
            summary: "CRC-32'den daha hızlı hesaplanması için yapılmış bir sağlama toplamı.",
            steps: [
                { title: "Başlangıç", text: "A 1'den, B 0'dan başlar." },
                {
                    title: "Toplama",
                    text: "Her bayt için bayt A'ya, yeni A da B'ye eklenir; ikisi de mod 65521 (2¹⁶'dan küçük en büyük asal sayı) alınır.",
                },
                { title: "Çıktı", text: "B üst 16 bit, A alt 16 bit olarak: 32 bit." },
            ],
            security:
                "Hiçbir güvenlik sağlamaz. Kısa girdilerde değerler eşit dağılmadığı için CRC-32'den daha az hata yakalar. Buna karşılık çok hızlıdır.",
            uses: "zlib biçimi (akışın sonundaki denetim değeri), rsync'in kayan sağlama toplamının temeli.",
        },
        xxhash: {
            by: "Yann Collet (LZ4 ve Zstandard'ın yaratıcısı)",
            summary:
                "Belleğin okunabildiği hıza yakın çalışacak biçimde yapılmış, kriptografik olmayan hash fonksiyonları.",
            steps: [
                {
                    title: "Şeritler",
                    text: "Girdi şeritlere bölünür — XXH32 için 16 bayt, XXH64 için 32 bayt, XXH3 için 64 bayt.",
                },
                {
                    title: "Kulvarlar",
                    text: "Her şerit, akümülatör başına bir tane olmak üzere kulvarlara ayrılır; her kulvar büyük bir asal sayıyla çarpılır ve döndürülür. Kulvarlar birbirini hiç beklemediği için işlemci onları aynı anda hesaplar.",
                },
                {
                    title: "Birleştirme",
                    text: "Akümülatörler döndürülüp birbirine eklenir; ardından bir şeride yetmeyip artan baytlar girer.",
                },
                {
                    title: "Yayma",
                    text: "Çarpmalar, kaydırmalar ve XOR'lar bitleri eşit biçimde yayar (çığ etkisi).",
                },
            ],
            security:
                "Kriptografik olarak güvenli değildir: aynı değeri veren girdiler kasıtlı olarak üretilebilir. Amaç, yüksek hızda az sayıda kazara çakışmadır.",
            uses: "LZ4 ve Zstandard'da çerçeve denetimi, veritabanları (RocksDB), hash tabloları ve yinelenenleri bulma.",
        },
    },
    notes: {
        sha224: "Başka bir başlangıç değeriyle SHA-256; değerin yalnızca ilk 224 biti tutulur.",
        sha256: "Ailenin temel biçimi — 32 bitlik sözcükler, 512 bitlik bloklar, 64 tur.",
        sha384: "Başka bir başlangıç değeriyle SHA-512; değerin yalnızca ilk 384 biti tutulur.",
        sha512: "64 bitlik sözcükler, 1024 bitlik bloklar, 80 tur. 64 bitlik bilgisayarlarda çoğu zaman SHA-256'dan hızlıdır.",
        "sha512-224":
            "Başka bir başlangıç değerinden hesaplanan SHA-512; ilk 224 bit tutulur. Başlangıç değeri, “SHA-512/224” metninin hash değeri alınarak üretilir.",
        "sha512-256":
            "Aynı yolla üretilir; ilk 256 bit tutulur. SHA-256 ile aynı uzunluktadır, ancak 64 bitlik bilgisayarlarda daha hızlıdır ve uzunluk uzatmaya dayanıklıdır.",
        "sha3-224":
            "SHA-224'ünkiyle aynı uzunlukta bir değer. 448 bitlik kapasitesiyle, oranı dördü içinde en büyük olandır.",
        "sha3-256": "SHA-256'nınkiyle aynı uzunlukta bir değer — SHA-3'ün en çok kullanılanı.",
        "sha3-384": "SHA-384'ünkiyle aynı uzunlukta bir değer.",
        "sha3-512":
            "SHA-512'ninkiyle aynı uzunlukta bir değer. 1024 bitlik kapasitesiyle oranı en küçük olandır; en yavaşı da odur.",
        shake128:
            "İstenen uzunlukta çıktı (bir XOF); burada 256 bit. 256 bitlik kapasitesi 128 bitlik güvenlik sağlar.",
        shake256: "Burada 512 bit. 512 bitlik kapasitesi 256 bitlik güvenlik sağlar.",
        keccak224: "SHA3-224 ile aynı boyutta; yalnızca dolgu farklıdır.",
        keccak256: "Ethereum'un kullandığı keccak256. SHA3-256 ile aynı boyutta; yalnızca dolgu farklıdır.",
        keccak384: "SHA3-384 ile aynı boyutta; yalnızca dolgu farklıdır.",
        keccak512: "SHA3-512 ile aynı boyutta; yalnızca dolgu farklıdır.",
        blake2b512: "64 bitlik bilgisayarlar için — 64 bitlik sözcükler, 128 baytlık bloklar, 12 tur.",
        blake2s256: "32 bitlik bilgisayarlar ve küçük cihazlar için — 32 bitlik sözcükler, 64 baytlık bloklar, 10 tur.",
        ripemd160: "Ailenin temel biçimi. İki kol sonda çapraz biçimde birleştirilerek 160 bit elde edilir.",
        ripemd256:
            "RIPEMD-128'in iki kat genişletilmiş hâli. İki kol sonda birleştirilmez; bunun yerine her turdan sonra birer sözcük değiş tokuş ederler. Değer daha uzundur, ancak tasarımcıları güvenliğin RIPEMD-128 ile aynı olduğunu belirtir.",
        ripemd320: "Aynı yolla genişletilmiş RIPEMD-160. Güvenliği RIPEMD-160 ile aynıdır.",
        "crc16-arc": "IBM'in bisync iletişiminde ve ARC ile LHA arşivlerinde kullanılır.",
        "crc16-ccitt-false":
            "“CCITT-FALSE” yaygın bir takma addır; CRC kataloğundaki adı CRC-16/IBM-3740'tır. Gömülü sistemlerde ve iletişim cihazlarında yaygındır.",
        "crc16-modbus": "Endüstriyel bir protokol olan Modbus RTU'da hata denetimi.",
        "crc16-xmodem": "XMODEM ve ZMODEM dosya aktarımları.",
        crc32: "zip, gzip, PNG, Ethernet. “CRC32” denince çoğunlukla bu kastedilir.",
        crc32c: "iSCSI, ext4, Btrfs. Intel işlemciler bunu bir SSE4.2 komutuyla doğrudan hesaplar.",
        "crc64-xz": "xz biçiminin denetim değeri.",
        xxh32: "32 bitlik 4 kulvar, 16 baytlık şeritler. LZ4'ün çerçeve denetimi.",
        xxh64: "64 bitlik 4 kulvar, 32 baytlık şeritler; 64 bitlik bilgisayarlarda XXH32'den hızlıdır. Zstandard'ın çerçeve denetimi.",
        "xxh3-64":
            "64 bitlik 8 akümülatör ve 192 baytlık bir sır; her seferinde 64 bayt işlenir. SIMD ile çok hızlıdır, kısa girdilerde de hızlıdır.",
        "xxh3-128": "XXH3'ün 128 bitlik sürümü — milyarlarca değer arasında bile kazara çakışma neredeyse hiç olmaz.",
    },
};
