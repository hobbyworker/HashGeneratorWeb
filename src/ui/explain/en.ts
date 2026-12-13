// The algorithms explained, in English — the keys and the placeholders every language follows. The Korean table is the
// draft the wording starts from; English is made from it, and the other languages from English. Each language is a
// chunk loaded when the explanations are first shown.

export const en = {
    labels: {
        list: "Algorithms",
        kindOf: "{kind} · {bits} · {family} family",
        useIt: "Use for calculation",
        structure: "Structure",
        block: "Block",
        blockValue: "{bits} bits ({bytes} bytes)",
        byteAtATime: "One byte at a time",
        rounds: "Rounds",
        roundsValue: "{rounds}",
        roundsSteps: "{rounds} rounds × {steps} steps",
        state: "State",
        stateValue: "{words} words of {bits} bits",
        rateCapacity: "Rate · capacity",
        rateCapacityValue: "{rate} bits · {capacity} bits",
        polynomial: "Polynomial",
        init: "Initial value",
        bitOrder: "Bit order",
        reflected: "Least significant first (reflected)",
        notReflected: "Most significant first",
        xorout: "Final XOR",
        published: "Published",
        year: "{year}",
        by: "Designed by",
        standard: "Specified in",
        howItWorks: "How it is calculated",
        security: "Security",
        uses: "Where it is used",
        family: "Same family",
    },
    overview: {
        title: "What a hash is",
        intro: [
            "A hash function takes an input of any length and always gives a value of the same length. The same input always gives the same value, and an input that differs by a single bit gives an entirely different one.",
            "That is why a hash value works like a file's fingerprint. If a downloaded file's value matches the value on the download page, the file did not change on its way.",
            "The input cannot be recovered from its hash value. A hash is not encryption.",
        ],
        kindsTitle: "Three kinds",
        kinds: {
            cryptographic:
                "No one should be able to make another input with the same value on purpose. Used for signatures, certificates and checking files.",
            checksum:
                "Quickly catches errors that happen by accident in transfer or storage. It does not stop someone who changes the data on purpose.",
            fast: "Used where speed matters — hash tables, finding duplicates, cache keys. Not cryptographically secure.",
        },
        adviceTitle: "Which to choose",
        advice: {
            download: {
                title: "Checking a downloaded file",
                text: "Choose the algorithm the page names. If it names none:",
            },
            new: { title: "Recording a new value", text: "Widely used and secure today:" },
            errors: { title: "Catching accidental errors only", text: "The same value as zip and PNG:" },
            fast: { title: "Comparing many files quickly", text: "Not for security, but very fast:" },
            avoid: {
                title: "To avoid",
                text: "Collisions have actually been made. Use them only to match old values:",
            },
            passwords: {
                title: "Storing passwords",
                text: "None of these is right for it. Use a password hash made slow on purpose, such as bcrypt, scrypt or Argon2.",
            },
        },
    },
    structures: {
        iterated: {
            name: "Iterated compression + checksum",
            caption:
                "The blocks go into the compression function f one after another, then one more block: a checksum of the whole input.",
        },
        "merkle-damgard": {
            name: "Merkle–Damgård",
            caption:
                "The blocks go into the compression function f one after another. f takes the state so far and a block and gives the new state. The last block holds the input's length.",
        },
        haifa: {
            name: "HAIFA (Merkle–Damgård with a counter)",
            caption:
                "f also takes t, the number of bytes so far, and the last block is marked as the last. The length is not written separately.",
        },
        sponge: {
            name: "Sponge",
            caption:
                "Each block is XORed into the front part r (the rate) of the state, then mixed by the permutation f (absorbing). After the last, the value is read out of r (squeezing). The input never touches the back part c (the capacity) directly.",
        },
        tree: {
            name: "Tree",
            caption:
                "Each 1 KiB chunk is compressed on its own, and their values are joined in pairs, up and up, until one is left. The chunks can be calculated at the same time.",
        },
        crc: {
            name: "Polynomial division",
            caption:
                "The input's bits are shifted into a register; whenever the bit shifted out is 1, the polynomial is XORed in. The remainder left at the end is the value.",
        },
        sums: {
            name: "Two sums",
            caption: "A adds up the bytes and B adds up A (each modulo 65521). The value is B followed by A.",
        },
        lanes: {
            name: "Lanes",
            caption:
                "The input is cut into stripes, dealt out to several accumulators and mixed by multiplication and rotation. At the end the accumulators are joined and the bits spread evenly.",
        },
    },
    families: {
        md2: {
            by: "Ronald Rivest (MIT)",
            summary: "An early hash made for 8-bit computers; it calculates everything a byte at a time.",
            steps: [
                {
                    title: "Padding",
                    text: "To make the length a multiple of 16 bytes, n bytes of value n are added, where n is the number missing (1 to 16).",
                },
                {
                    title: "Checksum",
                    text: "A 16-byte checksum of the whole input is calculated and added as one more block.",
                },
                {
                    title: "Mixing",
                    text: "The 16-byte state so far and the block make a 48-byte work area, and for 18 rounds each of its bytes is replaced through a 256-byte substitution table made from the digits of π.",
                },
                { title: "Output", text: "The first 16 bytes of the state are the value." },
            ],
            security:
                "Collisions have been found in its compression function, and preimage attacks are known. RFC 6149 moved it to historic status in 2011. Use it only to match old values.",
            uses: "PEM mail encryption of the early 1990s and signatures of old X.509 certificates.",
        },
        md4: {
            by: "Ronald Rivest (MIT)",
            summary: "A hash made to run fast on 32-bit computers; MD5, SHA-1 and RIPEMD all followed its form.",
            steps: [
                {
                    title: "Padding",
                    text: "A 1 bit is added, then 0s until the length is 64 bits short of a multiple of 512 bits, then the original length in bits as 64 bits, little-endian.",
                },
                { title: "Splitting into blocks", text: "The input is cut into blocks of 512 bits (16 words)." },
                {
                    title: "Mixing",
                    text: "A state of 4 words (A, B, C, D) is mixed in 3 rounds × 16 steps. Each round has its own bit function (choice, majority, XOR); each step adds a word of the block and rotates left. The second and third rounds also add constants from √2 and √3.",
                },
                { title: "Adding", text: "The mixed state is added to the state before the block." },
                { title: "Output", text: "The 4 words, little-endian: 16 bytes." },
            ],
            security:
                "Hans Dobbertin found a collision in 1995; collisions are now easy enough to calculate by hand. RFC 6150 moved it to historic status in 2011.",
            uses: "Windows NTLM password hashes, eDonkey and eMule file hashes (ed2k).",
        },
        md5: {
            by: "Ronald Rivest (MIT)",
            summary: "A more careful version of MD4, for a long time the most widely used hash.",
            steps: [
                {
                    title: "Padding",
                    text: "As in MD4 — a 1 bit, 0s, the original length as 64 bits, little-endian.",
                },
                { title: "Splitting into blocks", text: "The input is cut into blocks of 512 bits (16 words)." },
                {
                    title: "Mixing",
                    text: "A state of 4 words is mixed in 4 rounds × 16 steps. Each step adds a bit function (F, G, H, I), a word of the block and a constant made from the sine function, ⌊|sin i| × 2³²⌋, rotates, and adds the neighbouring word.",
                },
                { title: "Adding", text: "The mixed state is added to the state before the block." },
                { title: "Output", text: "The 4 words, little-endian: 16 bytes." },
            ],
            security:
                "Wang Xiaoyun and others published collisions in 2004; an ordinary computer now makes one in seconds to minutes. In 2008 researchers used an MD5 collision to make a rogue certificate authority certificate, and in 2012 the Flame malware forged a Microsoft signature the same way. It still shows whether a file was damaged by accident, but not whether someone changed it on purpose.",
            uses: "Checksums on download pages, identifying files in older systems, cache keys.",
        },
        sha1: {
            by: "The US National Security Agency (NSA); a NIST standard",
            summary: "The standard hash of internet security for nearly twenty years from the late 1990s.",
            steps: [
                {
                    title: "Padding",
                    text: "A 1 bit, 0s, then the original length as 64 bits, big-endian.",
                },
                { title: "Splitting into blocks", text: "The input is cut into blocks of 512 bits (16 words)." },
                {
                    title: "Expanding",
                    text: "The 16 words are expanded to 80 with XOR and a 1-bit rotation. That one rotation is the difference from SHA-0 before it.",
                },
                {
                    title: "Mixing",
                    text: "A state of 5 words (A–E) is mixed in 80 steps. The bit function and the constant change every 20 steps.",
                },
                { title: "Adding", text: "The mixed state is added to the state before the block." },
                { title: "Output", text: "The 5 words, big-endian: 20 bytes." },
            ],
            security:
                "Google and CWI published a real collision (two PDFs with different contents) in 2017, and a collision with freely chosen beginnings followed in 2020. NIST is retiring SHA-1 completely by 2030.",
            uses: "Git commit IDs (SHA-1 with collision detection added), BitTorrent v1 piece hashes, old certificates.",
        },
        sha2: {
            by: "The US National Security Agency (NSA); a NIST standard",
            summary:
                "The most widely used family of cryptographic hashes today, in two forms: SHA-256's with 32-bit words and SHA-512's with 64-bit words.",
            steps: [
                {
                    title: "Padding",
                    text: "A 1 bit, 0s, then the original length, big-endian (64 bits in SHA-256's form, 128 bits in SHA-512's).",
                },
                {
                    title: "Splitting into blocks",
                    text: "Blocks of 512 bits in SHA-256's form, 1024 bits in SHA-512's — 16 words either way.",
                },
                {
                    title: "Expanding",
                    text: "The 16 words are expanded to 64 (80 in SHA-512's form) with rotations, shifts and XOR.",
                },
                {
                    title: "Mixing",
                    text: "A state of 8 words (a–h) is mixed round by round, adding the choice (Ch) and majority (Maj) functions, XORs of three rotations (Σ), a word of the block, and a round constant from the cube roots of the first primes.",
                },
                { title: "Adding", text: "The mixed state is added to the state before the block." },
                {
                    title: "Output",
                    text: "The 8 words, big-endian; the shorter versions keep only the beginning.",
                },
            ],
            security:
                "No practical attack is known. But from a value alone, the value of the input with more appended can be calculated (length extension), so a secret put in front of the input must not be used to authenticate — use HMAC. SHA-384, SHA-512/224 and SHA-512/256, which cut much of the value away, resist this attack.",
            uses: "Checking downloads, TLS certificates and code signing, Bitcoin (SHA-256 twice), Linux packages, Git's new repository format.",
        },
        sha3: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche (the Keccak team)",
            summary:
                "Keccak, chosen in NIST's 2012 competition, made into a standard. Built entirely unlike SHA-2, so a problem found in SHA-2 would not shake it too.",
            steps: [
                {
                    title: "Padding",
                    text: "Separation bits are added (01 for SHA-3, 1111 for SHAKE), then 1, 0s and 1 up to a multiple of the rate r.",
                },
                {
                    title: "Absorbing",
                    text: "Each block (r bits) is XORed into the front of a 1600-bit state (5 × 5 lanes of 64 bits), which the Keccak-f permutation then mixes.",
                },
                {
                    title: "Keccak-f",
                    text: "24 rounds of five steps each — θ (spreads the columns' parity), ρ (rotates the lanes), π (moves the lanes around), χ (the only non-linear step) and ι (a round constant).",
                },
                {
                    title: "Squeezing",
                    text: "The value is read from the front of the state. If more is needed, the state is mixed again and more is read — that is how SHAKE gives as much as asked.",
                },
            ],
            security:
                "No practical attack is known. The back part of the state, c, never comes out, so length extension does not work either.",
            uses: "The post-quantum standards ML-KEM and ML-DSA (which use SHAKE and SHA-3), new protocols and hardware.",
        },
        keccak: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche (the Keccak team)",
            summary:
                "The original Keccak entered in the SHA-3 competition. It differs from SHA-3 by one byte of padding.",
            steps: [
                {
                    title: "Padding",
                    text: "No separation bits — just 1, 0s and 1 (in bytes 0x01 … 0x80). SHA-3 begins with 0x06 instead.",
                },
                {
                    title: "Absorbing, mixing, squeezing",
                    text: "Exactly as in SHA-3 — a 1600-bit state, 24 rounds of the Keccak-f permutation.",
                },
            ],
            security: "The same as SHA-3. No practical attack is known.",
            uses: "Ethereum — addresses, transaction hashes and smart contracts' keccak256 are Keccak-256, not SHA3-256. That is why their values differ.",
        },
        blake2: {
            by: "Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn · Christian Winnerlein",
            summary: "BLAKE, a SHA-3 finalist, made faster: as secure as SHA-2 and faster than MD5.",
            steps: [
                {
                    title: "Initial value",
                    text: "SHA-2's initial value, XORed with a parameter block (the output length, the key length and so on).",
                },
                {
                    title: "Splitting into blocks",
                    text: "128 bytes for BLAKE2b, 64 bytes for BLAKE2s. The last block is filled with 0s; no length is written.",
                },
                {
                    title: "Preparing",
                    text: "The 8 words of the state and the 8 of the initial value make a 16-word work area, XORed with t, the number of bytes so far, and — on the last block — a mark that it is the last.",
                },
                {
                    title: "Mixing",
                    text: "Each round runs the G function (additions, rotations and XORs from the ChaCha stream cipher) 4 times on the columns and 4 times on the diagonals. The block's words go in an order fixed for each round.",
                },
                {
                    title: "Output",
                    text: "The two halves of the work area are XORed into the state, which is written little-endian at the end.",
                },
            ],
            security:
                "No practical attack is known. A mode that takes a key directly makes it a MAC without HMAC (here it is calculated as HMAC, like the others).",
            uses: "Inside the Argon2 password hash, the WireGuard VPN (BLAKE2s), libsodium's default hash.",
        },
        blake3: {
            by: "Jack O'Connor · Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn",
            summary:
                "BLAKE2s turned into a tree, so that the longer the input, the more of it is calculated at once on several cores and with SIMD.",
            steps: [
                {
                    title: "Chunks",
                    text: "The input is cut into 1 KiB chunks; each chunk's 16 blocks of 64 bytes are compressed one after another.",
                },
                {
                    title: "Compressing",
                    text: "BLAKE2s's compression function cut to 7 rounds, given the block's length, the chunk's number and start and end marks.",
                },
                {
                    title: "Tree",
                    text: "The chunks' values (8 words each) are compressed in pairs into parent nodes, up and up until one is left.",
                },
                {
                    title: "Output",
                    text: "The value is read from the root node. Reading on with a rising counter gives as long a value as needed (256 bits here).",
                },
            ],
            security:
                "No practical attack is known. The rounds were cut to 7, but the known attacks reach far fewer rounds than that.",
            uses: "OpenZFS checksums, build caches such as ccache, checking large files quickly.",
        },
        ripemd: {
            by: "Hans Dobbertin · Antoon Bosselaers · Bart Preneel (the European RIPE project)",
            summary:
                "A hash designed in the open by European academics; it splits the state into two lines mixed apart.",
            steps: [
                {
                    title: "Padding",
                    text: "As in MD4 — a 1 bit, 0s, the original length as 64 bits, little-endian.",
                },
                {
                    title: "Two lines",
                    text: "For each block the state is copied into two lines, mixed side by side with different bit functions, word orders and constants.",
                },
                {
                    title: "Mixing",
                    text: "5 rounds × 16 steps on each line for RIPEMD-160 and RIPEMD-320, 4 rounds × 16 steps for RIPEMD-256.",
                },
                {
                    title: "Joining",
                    text: "RIPEMD-160 adds the two lines' results crosswise into a state of 5 words.",
                },
                { title: "Output", text: "The state, little-endian." },
            ],
            security:
                "No practical attack on RIPEMD-160 is known. But with a 160-bit value its margin against collisions (about 2⁸⁰ calculations) is on the small side by today's standards.",
            uses: "Bitcoin addresses (the SHA-256 of a public key put through RIPEMD-160 — HASH160), older OpenPGP.",
        },
        whirlpool: {
            by: "Vincent Rijmen (co-designer of AES) · Paulo S. L. M. Barreto",
            summary: "A hash built on a 512-bit block cipher that resembles AES.",
            steps: [
                {
                    title: "Padding",
                    text: "A 1 bit, 0s, then the original length as 256 bits.",
                },
                { title: "Splitting into blocks", text: "The input is cut into blocks of 512 bits." },
                {
                    title: "Encrypting",
                    text: "Each block is encrypted with W, a 512-bit block cipher, with the state so far as the key.",
                },
                {
                    title: "W",
                    text: "10 rounds on an 8 × 8 matrix of bytes — substituting bytes, shifting columns, mixing rows, adding the key.",
                },
                {
                    title: "Miyaguchi–Preneel",
                    text: "The ciphertext is XORed with the block and the state so far to make the new state.",
                },
                { title: "Output", text: "The last state: 64 bytes." },
            ],
            security: "No practical attack is known.",
            uses: "Key derivation in VeraCrypt (one of the choices), systems that follow the ISO/IEC standard.",
        },
        sm3: {
            by: "China's State Cryptography Administration (OSCCA)",
            summary:
                "The hash of China's commercial cryptography standards; the size of SHA-256, and built much like it.",
            steps: [
                {
                    title: "Padding",
                    text: "As in SHA-256 — a 1 bit, 0s, the original length as 64 bits, big-endian.",
                },
                {
                    title: "Expanding",
                    text: "The 16 words are expanded to 132 (68 + 64).",
                },
                {
                    title: "Mixing",
                    text: "A state of 8 words is mixed in 64 rounds. The first 16 rounds and the last 48 have different bit functions and constants.",
                },
                {
                    title: "Joining",
                    text: "The mixed state is XORed into the state before the block (SHA-256 adds it).",
                },
                { title: "Output", text: "The 8 words, big-endian: 32 bytes." },
            ],
            security: "No practical attack is known.",
            uses: "Chinese commercial cryptography such as SM2 signatures and TLCP, payments and certificates in China.",
        },
        crc: {
            by: "W. Wesley Peterson (1961) — the principle of the cyclic redundancy check",
            summary:
                "The remainder of the input, read as a binary polynomial, divided by a fixed polynomial. The width, the polynomial, the initial value, the bit order and the final XOR make up a model.",
            steps: [
                {
                    title: "Register",
                    text: "A register as wide as the value (16, 32 or 64 bits) is filled with the initial value.",
                },
                {
                    title: "Shifting in",
                    text: "The input's bits are shifted in one at a time. A reflected model takes each byte's least significant bit first.",
                },
                {
                    title: "Dividing",
                    text: "Whenever the bit shifted out is 1, the polynomial is XORed in — binary division without carries. In practice, tables made beforehand take several bytes at once.",
                },
                {
                    title: "Output",
                    text: "The remainder left, XORed with the final XOR value.",
                },
            ],
            security:
                "No security at all: knowing the polynomial, it is easy to make an input with any value wanted. But an n-bit CRC catches every error confined to n bits or fewer.",
            uses: "Catching errors in communication and storage.",
        },
        adler32: {
            by: "Mark Adler (zlib)",
            summary: "A checksum made to be calculated faster than CRC-32.",
            steps: [
                { title: "Start", text: "A starts at 1 and B at 0." },
                {
                    title: "Adding",
                    text: "For each byte, the byte is added to A and the new A to B, both modulo 65521 (the largest prime below 2¹⁶).",
                },
                { title: "Output", text: "B as the upper 16 bits and A as the lower 16: 32 bits." },
            ],
            security:
                "No security at all. With short inputs the values are not spread evenly, so it catches fewer errors than CRC-32. It is very fast instead.",
            uses: "The zlib format (the check value at the end of a stream), the basis of rsync's rolling checksum.",
        },
        xxhash: {
            by: "Yann Collet (the maker of LZ4 and Zstandard)",
            summary: "Non-cryptographic hashes made to run close to the speed at which memory can be read.",
            steps: [
                {
                    title: "Stripes",
                    text: "The input is cut into stripes — 16 bytes for XXH32, 32 bytes for XXH64, 64 bytes for XXH3.",
                },
                {
                    title: "Lanes",
                    text: "Each stripe is split into lanes, one per accumulator, each multiplied by a large prime and rotated. The lanes never wait for each other, so the CPU calculates them at the same time.",
                },
                {
                    title: "Joining",
                    text: "The accumulators are rotated and added together, then the bytes left over, too few for a stripe, go in.",
                },
                {
                    title: "Spreading",
                    text: "Multiplications, shifts and XORs spread the bits evenly (avalanche).",
                },
            ],
            security:
                "Not cryptographically secure: inputs with the same value can be made on purpose. The aim is few accidental collisions at great speed.",
            uses: "Frame checks in LZ4 and Zstandard, databases (RocksDB), hash tables and finding duplicates.",
        },
    },
    notes: {
        sha224: "SHA-256 with another initial value, keeping only the first 224 bits of the value.",
        sha256: "The family's basic form — 32-bit words, 512-bit blocks, 64 rounds.",
        sha384: "SHA-512 with another initial value, keeping only the first 384 bits of the value.",
        sha512: "64-bit words, 1024-bit blocks, 80 rounds. On 64-bit computers it is often faster than SHA-256.",
        "sha512-224":
            "SHA-512 calculated from another initial value, keeping the first 224 bits. The initial value is made by hashing the text 'SHA-512/224'.",
        "sha512-256":
            "Made the same way, keeping the first 256 bits. As long as SHA-256, but faster on 64-bit computers and resistant to length extension.",
        "sha3-224": "A value as long as SHA-224's. With a capacity of 448 bits, its rate is the largest of the four.",
        "sha3-256": "A value as long as SHA-256's — the most used of SHA-3.",
        "sha3-384": "A value as long as SHA-384's.",
        "sha3-512":
            "A value as long as SHA-512's. With a capacity of 1024 bits, its rate is the smallest, and it is the slowest.",
        shake128:
            "An output of any chosen length (an XOF); 256 bits here. Its capacity of 256 bits gives 128-bit security.",
        shake256: "512 bits here. Its capacity of 512 bits gives 256-bit security.",
        keccak224: "The size of SHA3-224; only the padding differs.",
        keccak256: "The keccak256 Ethereum uses. The size of SHA3-256; only the padding differs.",
        keccak384: "The size of SHA3-384; only the padding differs.",
        keccak512: "The size of SHA3-512; only the padding differs.",
        blake2b512: "For 64-bit computers — 64-bit words, 128-byte blocks, 12 rounds.",
        blake2s256: "For 32-bit computers and small devices — 32-bit words, 64-byte blocks, 10 rounds.",
        ripemd160: "The family's basic form. The two lines are joined crosswise at the end into 160 bits.",
        ripemd256:
            "RIPEMD-128 made twice as wide. The two lines are not joined at the end; instead they swap one word after each round. The value is longer, but its designers state the security is the same as RIPEMD-128's.",
        ripemd320: "RIPEMD-160 widened the same way. Its security is the same as RIPEMD-160's.",
        "crc16-arc": "Used in IBM's bisync communication and in ARC and LHA archives.",
        "crc16-ccitt-false":
            "'CCITT-FALSE' is a widespread nickname; the CRC catalogue's name is CRC-16/IBM-3740. Common in embedded and communication devices.",
        "crc16-modbus": "Error checks in Modbus RTU, an industrial protocol.",
        "crc16-xmodem": "XMODEM and ZMODEM file transfers.",
        crc32: "zip, gzip, PNG, Ethernet. This is what 'CRC32' usually means.",
        crc32c: "iSCSI, ext4, Btrfs. Intel CPUs calculate it directly with an SSE4.2 instruction.",
        "crc64-xz": "The check value of the xz format.",
        xxh32: "4 lanes of 32 bits, 16-byte stripes. The frame check of LZ4.",
        xxh64: "4 lanes of 64 bits, 32-byte stripes; faster than XXH32 on 64-bit computers. The frame check of Zstandard.",
        "xxh3-64":
            "8 accumulators of 64 bits and a 192-byte secret, 64 bytes at a time. Very fast with SIMD, and fast on short inputs too.",
        "xxh3-128": "The 128-bit version of XXH3 — next to no accidental collisions even among billions of values.",
    },
} as const;

/** Every language's explanations: the shape of English's, each text a sentence with the same placeholders. */
type Shape<T> = T extends string
    ? string
    : T extends readonly (infer Each)[]
      ? readonly Shape<Each>[]
      : { readonly [Key in keyof T]: Shape<T[Key]> };

export type Explanation = Shape<typeof en>;
