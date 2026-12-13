// The algorithms explained, in Indonesian — the keys and the placeholders follow en.ts.

import type { Explanation } from "./en";

export const id: Explanation = {
    labels: {
        list: "Algoritma",
        kindOf: "{kind} · {bits} · keluarga {family}",
        useIt: "Gunakan untuk penghitungan",
        structure: "Struktur",
        block: "Blok",
        blockValue: "{bits} bit ({bytes} byte)",
        byteAtATime: "Byte demi byte",
        rounds: "Putaran",
        roundsValue: "{rounds}",
        roundsSteps: "{rounds} putaran × {steps} langkah",
        state: "Keadaan internal",
        stateValue: "{words} word berukuran {bits} bit",
        rateCapacity: "Laju · kapasitas",
        rateCapacityValue: "{rate} bit · {capacity} bit",
        polynomial: "Polinomial",
        init: "Nilai awal",
        bitOrder: "Urutan bit",
        reflected: "Bit terendah lebih dulu (dicerminkan)",
        notReflected: "Bit tertinggi lebih dulu",
        xorout: "XOR akhir",
        published: "Dipublikasikan",
        year: "{year}",
        by: "Perancang",
        standard: "Spesifikasi",
        howItWorks: "Cara penghitungan",
        security: "Keamanan",
        uses: "Penggunaan",
        family: "Keluarga yang sama",
    },
    overview: {
        title: "Apa itu hash",
        intro: [
            "Fungsi hash menerima input dengan panjang berapa pun dan selalu menghasilkan nilai dengan panjang yang sama. Input yang sama selalu menghasilkan nilai yang sama, dan input yang berbeda satu bit saja menghasilkan nilai yang sama sekali berbeda.",
            "Karena itu, nilai hash berfungsi seperti sidik jari sebuah file. Jika nilai file yang diunduh cocok dengan nilai di halaman unduhan, file itu tidak berubah di perjalanan.",
            "Input tidak dapat dipulihkan dari nilai hash-nya. Hash bukan enkripsi.",
        ],
        kindsTitle: "Tiga jenis",
        kinds: {
            cryptographic:
                "Seharusnya tidak ada yang dapat dengan sengaja membuat input lain dengan nilai yang sama. Digunakan untuk tanda tangan, sertifikat, dan pemeriksaan file.",
            checksum:
                "Cepat menangkap kesalahan yang terjadi tanpa sengaja saat transfer atau penyimpanan. Tidak mencegah orang yang sengaja mengubah data.",
            fast: "Digunakan ketika kecepatan menjadi hal utama — tabel hash, pencarian duplikat, kunci cache. Tidak aman secara kriptografis.",
        },
        adviceTitle: "Pilih yang mana",
        advice: {
            download: {
                title: "Memeriksa file yang diunduh",
                text: "Pilih algoritma yang disebutkan di halaman unduhan. Jika tidak ada yang disebutkan:",
            },
            new: { title: "Mencatat nilai baru", text: "Banyak digunakan dan aman saat ini:" },
            errors: {
                title: "Hanya menangkap kesalahan tak disengaja",
                text: "Nilai yang sama dengan zip dan PNG:",
            },
            fast: {
                title: "Membandingkan banyak file dengan cepat",
                text: "Bukan untuk keamanan, tetapi sangat cepat:",
            },
            avoid: {
                title: "Sebaiknya dihindari",
                text: "Tabrakannya sudah benar-benar dibuat. Gunakan hanya untuk mencocokkan nilai lama:",
            },
            passwords: {
                title: "Menyimpan kata sandi",
                text: "Tidak satu pun dari algoritma ini cocok untuk itu. Gunakan hash kata sandi yang sengaja dibuat lambat, seperti bcrypt, scrypt, atau Argon2.",
            },
        },
    },
    structures: {
        iterated: {
            name: "Kompresi berulang + checksum",
            caption:
                "Blok-blok dimasukkan ke fungsi kompresi f satu per satu, lalu satu blok lagi: checksum seluruh input.",
        },
        "merkle-damgard": {
            name: "Merkle–Damgård",
            caption:
                "Blok-blok dimasukkan ke fungsi kompresi f satu per satu. f menerima keadaan (state) sejauh ini dan satu blok, lalu menghasilkan keadaan baru. Blok terakhir memuat panjang input.",
        },
        haifa: {
            name: "HAIFA (Merkle–Damgård dengan pencacah)",
            caption:
                "f juga menerima t, jumlah byte sejauh ini, dan blok terakhir ditandai sebagai yang terakhir. Panjang tidak ditulis secara terpisah.",
        },
        sponge: {
            name: "Spons (sponge)",
            caption:
                "Setiap blok di-XOR-kan ke bagian depan keadaan, r (laju, rate), lalu dicampur oleh permutasi f (penyerapan, absorbing). Setelah blok terakhir, nilai dibaca dari r (pemerasan, squeezing). Input tidak pernah menyentuh bagian belakang, c (kapasitas), secara langsung.",
        },
        tree: {
            name: "Pohon",
            caption:
                "Setiap potongan 1 KiB dikompresi sendiri-sendiri, lalu nilainya digabung berpasangan, naik terus hingga tersisa satu. Potongan-potongan itu dapat dihitung secara bersamaan.",
        },
        crc: {
            name: "Pembagian polinomial",
            caption:
                "Bit-bit input digeser masuk ke sebuah register; setiap kali bit yang tergeser keluar bernilai 1, polinomial di-XOR-kan ke register. Sisa yang tertinggal di akhir adalah nilainya.",
        },
        sums: {
            name: "Dua jumlah",
            caption:
                "A menjumlahkan byte-byte dan B menjumlahkan A (masing-masing modulo 65521). Nilainya adalah B diikuti A.",
        },
        lanes: {
            name: "Jalur",
            caption:
                "Input dipotong menjadi strip (stripe), dibagikan ke beberapa akumulator, lalu dicampur dengan perkalian dan rotasi. Di akhir, akumulator digabungkan dan bit-bitnya disebar merata.",
        },
    },
    families: {
        md2: {
            by: "Ronald Rivest (MIT)",
            summary: "Hash generasi awal yang dibuat untuk komputer 8 bit; semuanya dihitung byte demi byte.",
            steps: [
                {
                    title: "Padding",
                    text: "Agar panjangnya menjadi kelipatan 16 byte, ditambahkan n byte yang masing-masing bernilai n; n adalah jumlah byte yang kurang (1 sampai 16).",
                },
                {
                    title: "Checksum",
                    text: "Checksum 16 byte dari seluruh input dihitung dan ditambahkan sebagai satu blok lagi.",
                },
                {
                    title: "Pencampuran",
                    text: "Keadaan 16 byte sejauh ini dan blok membentuk area kerja 48 byte, dan selama 18 putaran setiap byte-nya diganti melalui tabel substitusi 256 byte yang dibuat dari digit-digit π.",
                },
                { title: "Output", text: "16 byte pertama keadaan adalah nilainya." },
            ],
            security:
                "Tabrakan telah ditemukan pada fungsi kompresinya, dan serangan prapeta (preimage) sudah diketahui. RFC 6149 memindahkannya ke status historis pada 2011. Gunakan hanya untuk mencocokkan nilai lama.",
            uses: "Enkripsi email PEM pada awal 1990-an dan tanda tangan sertifikat X.509 lama.",
        },
        md4: {
            by: "Ronald Rivest (MIT)",
            summary:
                "Hash yang dibuat agar cepat di komputer 32 bit; MD5, SHA-1, dan RIPEMD semuanya mengikuti bentuknya.",
            steps: [
                {
                    title: "Padding",
                    text: "Ditambahkan satu bit 1, lalu bit-bit 0 hingga panjangnya kurang 64 bit dari kelipatan 512 bit, lalu panjang asli dalam bit sebagai 64 bit, little-endian.",
                },
                { title: "Pembagian menjadi blok", text: "Input dipotong menjadi blok 512 bit (16 word)." },
                {
                    title: "Pencampuran",
                    text: "Keadaan 4 word (A, B, C, D) dicampur dalam 3 putaran × 16 langkah. Setiap putaran memiliki fungsi bit sendiri (pilihan, mayoritas, XOR); setiap langkah menambahkan satu word dari blok dan merotasi ke kiri. Putaran kedua dan ketiga juga menambahkan konstanta dari √2 dan √3.",
                },
                {
                    title: "Penjumlahan",
                    text: "Keadaan yang sudah dicampur dijumlahkan dengan keadaan sebelum blok itu.",
                },
                { title: "Output", text: "Keempat word, little-endian: 16 byte." },
            ],
            security:
                "Hans Dobbertin menemukan tabrakan pada 1995; kini tabrakan begitu mudah dibuat sehingga bisa dihitung dengan tangan. RFC 6150 memindahkannya ke status historis pada 2011.",
            uses: "Hash kata sandi NTLM di Windows, hash file eDonkey dan eMule (ed2k).",
        },
        md5: {
            by: "Ronald Rivest (MIT)",
            summary:
                "Versi MD4 yang dirancang lebih hati-hati; untuk waktu lama menjadi hash yang paling banyak digunakan.",
            steps: [
                {
                    title: "Padding",
                    text: "Seperti pada MD4 — satu bit 1, bit-bit 0, lalu panjang asli sebagai 64 bit, little-endian.",
                },
                { title: "Pembagian menjadi blok", text: "Input dipotong menjadi blok 512 bit (16 word)." },
                {
                    title: "Pencampuran",
                    text: "Keadaan 4 word dicampur dalam 4 putaran × 16 langkah. Setiap langkah menambahkan fungsi bit (F, G, H, I), satu word dari blok, dan konstanta yang dibuat dari fungsi sinus, ⌊|sin i| × 2³²⌋, lalu merotasi dan menambahkan word di sebelahnya.",
                },
                {
                    title: "Penjumlahan",
                    text: "Keadaan yang sudah dicampur dijumlahkan dengan keadaan sebelum blok itu.",
                },
                { title: "Output", text: "Keempat word, little-endian: 16 byte." },
            ],
            security:
                "Wang Xiaoyun dan rekan-rekannya memublikasikan tabrakan pada 2004; kini komputer biasa dapat membuatnya dalam hitungan detik hingga menit. Pada 2008 para peneliti memakai tabrakan MD5 untuk membuat sertifikat otoritas sertifikat (CA) palsu, dan pada 2012 malware Flame memalsukan tanda tangan Microsoft dengan cara yang sama. MD5 masih menunjukkan apakah file rusak tanpa sengaja, tetapi tidak menunjukkan apakah seseorang sengaja mengubahnya.",
            uses: "Checksum di halaman unduhan, pengenal file di sistem lama, kunci cache.",
        },
        sha1: {
            by: "Badan Keamanan Nasional AS (NSA); standar NIST",
            summary: "Hash standar keamanan internet selama hampir dua puluh tahun sejak akhir 1990-an.",
            steps: [
                {
                    title: "Padding",
                    text: "Satu bit 1, bit-bit 0, lalu panjang asli sebagai 64 bit, big-endian.",
                },
                { title: "Pembagian menjadi blok", text: "Input dipotong menjadi blok 512 bit (16 word)." },
                {
                    title: "Perluasan",
                    text: "Ke-16 word diperluas menjadi 80 dengan XOR dan rotasi 1 bit. Satu rotasi itulah bedanya dengan SHA-0 yang mendahuluinya.",
                },
                {
                    title: "Pencampuran",
                    text: "Keadaan 5 word (A–E) dicampur dalam 80 langkah. Fungsi bit dan konstantanya berganti setiap 20 langkah.",
                },
                {
                    title: "Penjumlahan",
                    text: "Keadaan yang sudah dicampur dijumlahkan dengan keadaan sebelum blok itu.",
                },
                { title: "Output", text: "Kelima word, big-endian: 20 byte." },
            ],
            security:
                "Google dan CWI memublikasikan tabrakan nyata (dua PDF dengan isi berbeda) pada 2017, disusul tabrakan dengan bagian awal yang dipilih bebas pada 2020. NIST akan menghentikan SHA-1 sepenuhnya paling lambat 2030.",
            uses: "ID commit Git (SHA-1 yang ditambahi deteksi tabrakan), hash potongan (piece) BitTorrent v1, sertifikat lama.",
        },
        sha2: {
            by: "Badan Keamanan Nasional AS (NSA); standar NIST",
            summary:
                "Keluarga hash kriptografis yang paling banyak digunakan saat ini, dalam dua bentuk: bentuk SHA-256 dengan word 32 bit dan bentuk SHA-512 dengan word 64 bit.",
            steps: [
                {
                    title: "Padding",
                    text: "Satu bit 1, bit-bit 0, lalu panjang asli, big-endian (64 bit pada bentuk SHA-256, 128 bit pada bentuk SHA-512).",
                },
                {
                    title: "Pembagian menjadi blok",
                    text: "Blok 512 bit pada bentuk SHA-256, 1024 bit pada bentuk SHA-512 — keduanya 16 word.",
                },
                {
                    title: "Perluasan",
                    text: "Ke-16 word diperluas menjadi 64 (80 pada bentuk SHA-512) dengan rotasi, pergeseran, dan XOR.",
                },
                {
                    title: "Pencampuran",
                    text: "Keadaan 8 word (a–h) dicampur putaran demi putaran dengan menambahkan fungsi pilihan (Ch) dan mayoritas (Maj), XOR dari tiga rotasi (Σ), satu word dari blok, dan konstanta putaran dari akar pangkat tiga bilangan-bilangan prima pertama.",
                },
                {
                    title: "Penjumlahan",
                    text: "Keadaan yang sudah dicampur dijumlahkan dengan keadaan sebelum blok itu.",
                },
                {
                    title: "Output",
                    text: "Kedelapan word, big-endian; versi yang lebih pendek hanya mengambil bagian awalnya.",
                },
            ],
            security:
                "Tidak ada serangan praktis yang diketahui. Namun, hanya dengan mengetahui sebuah nilai, orang dapat menghitung nilai untuk input yang sama yang disambung dengan data tambahan (ekstensi panjang, length extension). Karena itu, menaruh rahasia di depan input tidak boleh dipakai sebagai cara autentikasi — gunakan HMAC. SHA-384, SHA-512/224, dan SHA-512/256, yang memotong cukup banyak bagian nilainya, tahan terhadap serangan ini.",
            uses: "Pemeriksaan unduhan, sertifikat TLS dan penandatanganan kode, Bitcoin (SHA-256 dua kali), paket Linux, format repositori baru Git.",
        },
        sha3: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche (tim Keccak)",
            summary:
                "Keccak, yang terpilih dalam kompetisi NIST pada 2012, dijadikan standar. Dibangun dengan cara yang sama sekali berbeda dari SHA-2, sehingga masalah yang ditemukan pada SHA-2 tidak akan ikut menggoyahkannya.",
            steps: [
                {
                    title: "Padding",
                    text: "Ditambahkan bit pemisah (01 untuk SHA-3, 1111 untuk SHAKE), lalu 1, bit-bit 0, dan 1 hingga panjangnya menjadi kelipatan laju r.",
                },
                {
                    title: "Penyerapan",
                    text: "Setiap blok (r bit) di-XOR-kan ke bagian depan keadaan 1600 bit (5 × 5 jalur berukuran 64 bit), yang kemudian dicampur oleh permutasi Keccak-f.",
                },
                {
                    title: "Keccak-f",
                    text: "24 putaran, masing-masing lima langkah — θ (menyebarkan paritas kolom), ρ (merotasi jalur), π (memindahkan posisi jalur), χ (satu-satunya langkah nonlinear), dan ι (konstanta putaran).",
                },
                {
                    title: "Pemerasan",
                    text: "Nilai dibaca dari bagian depan keadaan. Jika perlu lebih banyak, keadaan dicampur lagi dan dibaca lagi — begitulah SHAKE menghasilkan output sepanjang yang diminta.",
                },
            ],
            security:
                "Tidak ada serangan praktis yang diketahui. Bagian belakang keadaan, c, tidak pernah keluar, sehingga ekstensi panjang juga tidak berhasil.",
            uses: "Standar pascakuantum ML-KEM dan ML-DSA (yang memakai SHAKE dan SHA-3), protokol dan perangkat keras baru.",
        },
        keccak: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche (tim Keccak)",
            summary:
                "Keccak asli yang diikutkan dalam kompetisi SHA-3. Bedanya dengan SHA-3 hanya satu byte pada padding.",
            steps: [
                {
                    title: "Padding",
                    text: "Tanpa bit pemisah — hanya 1, bit-bit 0, dan 1 (dalam byte: 0x01 … 0x80). SHA-3 diawali dengan 0x06.",
                },
                {
                    title: "Penyerapan, pencampuran, pemerasan",
                    text: "Persis seperti pada SHA-3 — keadaan 1600 bit, 24 putaran permutasi Keccak-f.",
                },
            ],
            security: "Sama dengan SHA-3. Tidak ada serangan praktis yang diketahui.",
            uses: "Ethereum — alamat, hash transaksi, dan keccak256 pada kontrak pintar adalah Keccak-256, bukan SHA3-256. Itulah sebabnya nilainya berbeda.",
        },
        blake2: {
            by: "Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn · Christian Winnerlein",
            summary: "BLAKE, finalis SHA-3, yang dibuat lebih cepat: seaman SHA-2 dan lebih cepat daripada MD5.",
            steps: [
                {
                    title: "Nilai awal",
                    text: "Nilai awal SHA-2, di-XOR dengan blok parameter (panjang output, panjang kunci, dan sebagainya).",
                },
                {
                    title: "Pembagian menjadi blok",
                    text: "128 byte untuk BLAKE2b, 64 byte untuk BLAKE2s. Blok terakhir diisi dengan 0; panjang tidak ditulis.",
                },
                {
                    title: "Persiapan",
                    text: "8 word keadaan dan 8 word nilai awal membentuk area kerja 16 word, yang di-XOR dengan t, jumlah byte sejauh ini, dan — pada blok terakhir — tanda bahwa blok itu yang terakhir.",
                },
                {
                    title: "Pencampuran",
                    text: "Setiap putaran menjalankan fungsi G — penjumlahan, rotasi, dan XOR dari sandi aliran (stream cipher) ChaCha — 4 kali pada kolom dan 4 kali pada diagonal. Word-word blok masuk dalam urutan yang ditetapkan untuk tiap putaran.",
                },
                {
                    title: "Output",
                    text: "Kedua paruh area kerja di-XOR-kan ke keadaan, yang pada akhirnya ditulis secara little-endian.",
                },
            ],
            security:
                "Tidak ada serangan praktis yang diketahui. Mode yang menerima kunci secara langsung menjadikannya MAC tanpa HMAC (di sini dihitung sebagai HMAC, seperti yang lain).",
            uses: "Di dalam hash kata sandi Argon2, VPN WireGuard (BLAKE2s), hash default libsodium.",
        },
        blake3: {
            by: "Jack O'Connor · Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn",
            summary:
                "BLAKE2s yang diubah menjadi pohon, sehingga makin panjang input, makin banyak bagiannya yang dihitung sekaligus di beberapa inti prosesor dan dengan SIMD.",
            steps: [
                {
                    title: "Potongan",
                    text: "Input dipotong menjadi potongan (chunk) 1 KiB; 16 blok berukuran 64 byte dalam tiap potongan dikompresi satu per satu.",
                },
                {
                    title: "Kompresi",
                    text: "Fungsi kompresi BLAKE2s yang dipangkas menjadi 7 putaran dan juga diberi panjang blok, nomor potongan, serta tanda awal dan akhir.",
                },
                {
                    title: "Pohon",
                    text: "Nilai potongan-potongan (masing-masing 8 word) dikompresi berpasangan menjadi simpul induk, naik terus hingga tersisa satu.",
                },
                {
                    title: "Output",
                    text: "Nilai dibaca dari simpul akar. Dengan terus membaca sambil menaikkan pencacah, diperoleh nilai sepanjang yang dibutuhkan (di sini 256 bit).",
                },
            ],
            security:
                "Tidak ada serangan praktis yang diketahui. Putarannya dipangkas menjadi 7, tetapi serangan yang diketahui hanya menjangkau jumlah putaran yang jauh lebih sedikit.",
            uses: "Checksum OpenZFS, cache build seperti ccache, pemeriksaan cepat file besar.",
        },
        ripemd: {
            by: "Hans Dobbertin · Antoon Bosselaers · Bart Preneel (proyek RIPE Eropa)",
            summary:
                "Hash yang dirancang secara terbuka oleh akademisi Eropa; keadaannya dibagi menjadi dua cabang yang dicampur terpisah.",
            steps: [
                {
                    title: "Padding",
                    text: "Seperti pada MD4 — satu bit 1, bit-bit 0, lalu panjang asli sebagai 64 bit, little-endian.",
                },
                {
                    title: "Dua cabang",
                    text: "Untuk tiap blok, keadaan disalin ke dua cabang yang dicampur berdampingan dengan fungsi bit, urutan word, dan konstanta yang berbeda.",
                },
                {
                    title: "Pencampuran",
                    text: "5 putaran × 16 langkah di tiap cabang untuk RIPEMD-160 dan RIPEMD-320, 4 putaran × 16 langkah untuk RIPEMD-256.",
                },
                {
                    title: "Penggabungan",
                    text: "RIPEMD-160 menjumlahkan hasil kedua cabang secara menyilang menjadi keadaan 5 word.",
                },
                { title: "Output", text: "Keadaan, little-endian." },
            ],
            security:
                "Tidak ada serangan praktis terhadap RIPEMD-160 yang diketahui. Namun, dengan nilai 160 bit, margin keamanannya terhadap tabrakan (sekitar 2⁸⁰ penghitungan) tergolong kecil menurut ukuran masa kini.",
            uses: "Alamat Bitcoin (SHA-256 dari kunci publik yang dilewatkan ke RIPEMD-160 — HASH160), OpenPGP versi lama.",
        },
        whirlpool: {
            by: "Vincent Rijmen (salah satu perancang AES) · Paulo S. L. M. Barreto",
            summary: "Hash yang dibangun di atas sandi blok (block cipher) 512 bit yang mirip AES.",
            steps: [
                {
                    title: "Padding",
                    text: "Satu bit 1, bit-bit 0, lalu panjang asli sebagai 256 bit.",
                },
                { title: "Pembagian menjadi blok", text: "Input dipotong menjadi blok 512 bit." },
                {
                    title: "Enkripsi",
                    text: "Setiap blok dienkripsi dengan W, sebuah sandi blok 512 bit, dengan keadaan sejauh ini sebagai kuncinya.",
                },
                {
                    title: "W",
                    text: "10 putaran pada matriks byte 8 × 8 — substitusi byte, pergeseran kolom, pencampuran baris, penambahan kunci.",
                },
                {
                    title: "Miyaguchi–Preneel",
                    text: "Teks sandi (ciphertext) di-XOR dengan blok dan keadaan sejauh ini untuk membentuk keadaan baru.",
                },
                { title: "Output", text: "Keadaan terakhir: 64 byte." },
            ],
            security: "Tidak ada serangan praktis yang diketahui.",
            uses: "Derivasi kunci di VeraCrypt (salah satu pilihannya), sistem yang mengikuti standar ISO/IEC.",
        },
        sm3: {
            by: "Administrasi Kriptografi Negara Tiongkok (OSCCA)",
            summary:
                "Hash dalam standar kriptografi komersial Tiongkok; seukuran SHA-256 dan dibangun dengan cara yang sangat mirip.",
            steps: [
                {
                    title: "Padding",
                    text: "Seperti pada SHA-256 — satu bit 1, bit-bit 0, lalu panjang asli sebagai 64 bit, big-endian.",
                },
                {
                    title: "Perluasan",
                    text: "Ke-16 word diperluas menjadi 132 (68 + 64).",
                },
                {
                    title: "Pencampuran",
                    text: "Keadaan 8 word dicampur dalam 64 putaran. 16 putaran pertama dan 48 putaran terakhir memakai fungsi bit dan konstanta yang berbeda.",
                },
                {
                    title: "Penggabungan",
                    text: "Keadaan yang sudah dicampur di-XOR-kan ke keadaan sebelum blok itu (SHA-256 menjumlahkannya).",
                },
                { title: "Output", text: "Kedelapan word, big-endian: 32 byte." },
            ],
            security: "Tidak ada serangan praktis yang diketahui.",
            uses: "Kriptografi komersial Tiongkok seperti tanda tangan SM2 dan TLCP, pembayaran dan sertifikat di Tiongkok.",
        },
        crc: {
            by: "W. Wesley Peterson (1961) — prinsip pemeriksaan redundansi siklik (cyclic redundancy check)",
            summary:
                "Sisa pembagian input, yang dibaca sebagai polinomial biner, dengan sebuah polinomial tetap. Lebar, polinomial, nilai awal, urutan bit, dan XOR akhir bersama-sama membentuk sebuah model.",
            steps: [
                {
                    title: "Register",
                    text: "Register selebar nilainya (16, 32, atau 64 bit) diisi dengan nilai awal.",
                },
                {
                    title: "Penggeseran masuk",
                    text: "Bit-bit input digeser masuk satu per satu. Model yang dicerminkan (reflected) mengambil bit terendah tiap byte lebih dulu.",
                },
                {
                    title: "Pembagian",
                    text: "Setiap kali bit yang tergeser keluar bernilai 1, polinomial di-XOR-kan ke register — pembagian biner tanpa simpanan (carry). Dalam praktik, tabel yang disiapkan sebelumnya memproses beberapa byte sekaligus.",
                },
                {
                    title: "Output",
                    text: "Sisa yang tertinggal, di-XOR dengan nilai XOR akhir.",
                },
            ],
            security:
                "Tidak ada keamanan sama sekali: dengan mengetahui polinomialnya, mudah membuat input dengan nilai apa pun yang diinginkan. Namun, CRC n bit menangkap setiap kesalahan yang terbatas pada rentang n bit atau kurang.",
            uses: "Menangkap kesalahan dalam komunikasi dan penyimpanan.",
        },
        adler32: {
            by: "Mark Adler (zlib)",
            summary: "Checksum yang dibuat agar lebih cepat dihitung daripada CRC-32.",
            steps: [
                { title: "Awal", text: "A mulai dari 1 dan B dari 0." },
                {
                    title: "Penjumlahan",
                    text: "Untuk setiap byte, byte itu ditambahkan ke A dan A yang baru ditambahkan ke B, keduanya modulo 65521 (bilangan prima terbesar di bawah 2¹⁶).",
                },
                { title: "Output", text: "B sebagai 16 bit atas dan A sebagai 16 bit bawah: 32 bit." },
            ],
            security:
                "Tidak ada keamanan sama sekali. Pada input pendek nilainya tidak tersebar merata, sehingga kesalahan yang tertangkap lebih sedikit daripada CRC-32. Sebagai gantinya, Adler-32 sangat cepat.",
            uses: "Format zlib (nilai pemeriksaan di akhir stream), dasar rolling checksum pada rsync.",
        },
        xxhash: {
            by: "Yann Collet (pembuat LZ4 dan Zstandard)",
            summary: "Hash nonkriptografis yang dibuat agar kecepatannya mendekati kecepatan baca memori.",
            steps: [
                {
                    title: "Strip",
                    text: "Input dipotong menjadi strip (stripe) — 16 byte untuk XXH32, 32 byte untuk XXH64, 64 byte untuk XXH3.",
                },
                {
                    title: "Jalur",
                    text: "Setiap strip dibagi menjadi jalur (lane), satu untuk tiap akumulator, masing-masing dikalikan dengan bilangan prima besar lalu dirotasi. Jalur-jalur itu tidak saling menunggu, sehingga CPU menghitungnya secara bersamaan.",
                },
                {
                    title: "Penggabungan",
                    text: "Akumulator dirotasi dan dijumlahkan, lalu byte yang tersisa, yang tidak cukup untuk satu strip, dimasukkan.",
                },
                {
                    title: "Penyebaran",
                    text: "Perkalian, pergeseran, dan XOR menyebarkan bit-bit secara merata (avalanche).",
                },
            ],
            security:
                "Tidak aman secara kriptografis: input dengan nilai yang sama dapat dibuat dengan sengaja. Tujuannya adalah sedikit tabrakan tak disengaja pada kecepatan tinggi.",
            uses: "Pemeriksaan frame di LZ4 dan Zstandard, basis data (RocksDB), tabel hash, dan pencarian duplikat.",
        },
    },
    notes: {
        sha224: "SHA-256 dengan nilai awal lain; hanya 224 bit pertama nilainya yang diambil.",
        sha256: "Bentuk dasar keluarga ini — word 32 bit, blok 512 bit, 64 putaran.",
        sha384: "SHA-512 dengan nilai awal lain; hanya 384 bit pertama nilainya yang diambil.",
        sha512: "Word 64 bit, blok 1024 bit, 80 putaran. Di komputer 64 bit sering kali lebih cepat daripada SHA-256.",
        "sha512-224":
            "SHA-512 yang dihitung dari nilai awal lain, dengan mengambil 224 bit pertama. Nilai awalnya dibuat dengan menghitung hash teks “SHA-512/224”.",
        "sha512-256":
            "Dibuat dengan cara yang sama, dengan mengambil 256 bit pertama. Sepanjang SHA-256, tetapi lebih cepat di komputer 64 bit dan tahan terhadap ekstensi panjang.",
        "sha3-224":
            "Nilainya sepanjang nilai SHA-224. Dengan kapasitas 448 bit, lajunya paling besar di antara keempatnya.",
        "sha3-256": "Nilainya sepanjang nilai SHA-256 — varian SHA-3 yang paling banyak dipakai.",
        "sha3-384": "Nilainya sepanjang nilai SHA-384.",
        "sha3-512":
            "Nilainya sepanjang nilai SHA-512. Dengan kapasitas 1024 bit, lajunya paling kecil, dan inilah yang paling lambat.",
        shake128:
            "Output dengan panjang yang dapat dipilih bebas (XOF); di sini 256 bit. Kapasitas 256 bit memberinya keamanan 128 bit.",
        shake256: "Di sini 512 bit. Kapasitas 512 bit memberinya keamanan 256 bit.",
        keccak224: "Seukuran SHA3-224; hanya padding-nya yang berbeda.",
        keccak256: "keccak256 yang dipakai Ethereum. Seukuran SHA3-256; hanya padding-nya yang berbeda.",
        keccak384: "Seukuran SHA3-384; hanya padding-nya yang berbeda.",
        keccak512: "Seukuran SHA3-512; hanya padding-nya yang berbeda.",
        blake2b512: "Untuk komputer 64 bit — word 64 bit, blok 128 byte, 12 putaran.",
        blake2s256: "Untuk komputer 32 bit dan perangkat kecil — word 32 bit, blok 64 byte, 10 putaran.",
        ripemd160: "Bentuk dasar keluarga ini. Kedua cabang digabung secara menyilang di akhir menjadi 160 bit.",
        ripemd256:
            "RIPEMD-128 yang dibuat dua kali lebih lebar. Kedua cabang tidak digabung di akhir; sebagai gantinya, keduanya bertukar satu word setelah tiap putaran. Nilainya lebih panjang, tetapi para perancangnya menyatakan bahwa keamanannya sama dengan RIPEMD-128.",
        ripemd320: "RIPEMD-160 yang dilebarkan dengan cara yang sama. Keamanannya sama dengan RIPEMD-160.",
        "crc16-arc": "Digunakan dalam komunikasi bisync IBM serta arsip ARC dan LHA.",
        "crc16-ccitt-false":
            "“CCITT-FALSE” adalah julukan yang tersebar luas; namanya dalam katalog CRC adalah CRC-16/IBM-3740. Umum pada perangkat tertanam (embedded) dan perangkat komunikasi.",
        "crc16-modbus": "Pemeriksaan kesalahan pada Modbus RTU, sebuah protokol industri.",
        "crc16-xmodem": "Transfer file XMODEM dan ZMODEM.",
        crc32: "zip, gzip, PNG, Ethernet. Inilah yang biasanya dimaksud dengan “CRC32”.",
        crc32c: "iSCSI, ext4, Btrfs. CPU Intel menghitungnya langsung dengan instruksi SSE4.2.",
        "crc64-xz": "Nilai pemeriksaan format xz.",
        xxh32: "4 jalur berukuran 32 bit, strip 16 byte. Pemeriksaan frame LZ4.",
        xxh64: "4 jalur berukuran 64 bit, strip 32 byte; lebih cepat daripada XXH32 di komputer 64 bit. Pemeriksaan frame Zstandard.",
        "xxh3-64":
            "8 akumulator berukuran 64 bit dan nilai rahasia (secret) 192 byte; memproses 64 byte setiap kali. Sangat cepat dengan SIMD, dan cepat juga pada input pendek.",
        "xxh3-128": "Versi 128 bit dari XXH3 — nyaris tanpa tabrakan tak disengaja bahkan di antara miliaran nilai.",
    },
};
