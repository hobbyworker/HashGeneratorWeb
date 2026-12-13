// The algorithms explained, in Spanish (Latin America) — the keys and the placeholders follow en.ts.

import type { Explanation } from "./en";

export const es419: Explanation = {
    labels: {
        list: "Algoritmos",
        kindOf: "{kind} · {bits} · familia {family}",
        useIt: "Usar en el cálculo",
        structure: "Estructura",
        block: "Bloque",
        blockValue: "{bits} bits ({bytes} bytes)",
        byteAtATime: "Byte a byte",
        rounds: "Rondas",
        roundsValue: "{rounds}",
        roundsSteps: "{rounds} rondas × {steps} pasos",
        state: "Estado",
        stateValue: "{words} palabras de {bits} bits",
        rateCapacity: "Tasa · capacidad",
        rateCapacityValue: "{rate} bits · {capacity} bits",
        polynomial: "Polinomio",
        init: "Valor inicial",
        bitOrder: "Orden de los bits",
        reflected: "Primero el menos significativo (reflejado)",
        notReflected: "Primero el más significativo",
        xorout: "XOR final",
        published: "Publicado en",
        year: "{year}",
        by: "Diseñado por",
        standard: "Especificado en",
        howItWorks: "Cómo se calcula",
        security: "Seguridad",
        uses: "Dónde se usa",
        family: "Misma familia",
    },
    overview: {
        title: "Qué es un hash",
        intro: [
            "Una función hash toma una entrada de cualquier longitud y devuelve siempre un valor de la misma longitud. La misma entrada da siempre el mismo valor, y una entrada que difiere en un solo bit da uno completamente distinto.",
            "Por eso un valor hash funciona como la huella digital de un archivo. Si el valor de un archivo descargado coincide con el de la página de descarga, el archivo no cambió en el camino.",
            "La entrada no se puede recuperar a partir de su valor hash. Un hash no es un cifrado.",
        ],
        kindsTitle: "Tres tipos",
        kinds: {
            cryptographic:
                "Nadie debería poder crear a propósito otra entrada con el mismo valor. Se usan en firmas, certificados y verificación de archivos.",
            checksum:
                "Detectan rápidamente los errores que se producen por accidente en la transmisión o el almacenamiento. No impiden que alguien cambie los datos a propósito.",
            fast: "Se usan donde importa la velocidad: tablas hash, búsqueda de duplicados, claves de caché. No son criptográficamente seguros.",
        },
        adviceTitle: "Cuál elegir",
        advice: {
            download: {
                title: "Verificar un archivo descargado",
                text: "Selecciona el algoritmo que indique la página. Si no indica ninguno:",
            },
            new: { title: "Registrar un valor nuevo", text: "Muy extendidos y seguros hoy en día:" },
            errors: { title: "Detectar solo errores accidentales", text: "El mismo valor que usan zip y PNG:" },
            fast: {
                title: "Comparar muchos archivos rápidamente",
                text: "No aptos para seguridad, pero muy rápidos:",
            },
            avoid: {
                title: "Mejor evitar",
                text: "Ya se lograron colisiones reales. Úsalos solo para comparar con valores antiguos:",
            },
            passwords: {
                title: "Guardar contraseñas",
                text: "Ninguno de estos sirve para eso. Usa un hash de contraseñas deliberadamente lento, como bcrypt, scrypt o Argon2.",
            },
        },
    },
    structures: {
        iterated: {
            name: "Compresión iterada + suma de verificación",
            caption:
                "Los bloques entran uno tras otro en la función de compresión f y, al final, entra un bloque más: una suma de verificación de toda la entrada.",
        },
        "merkle-damgard": {
            name: "Merkle–Damgård",
            caption:
                "Los bloques entran uno tras otro en la función de compresión f. La función f toma el estado anterior y un bloque, y devuelve el nuevo estado. El último bloque contiene la longitud de la entrada.",
        },
        haifa: {
            name: "HAIFA (Merkle–Damgård con contador)",
            caption:
                "La función f recibe además t, el número de bytes procesados hasta el momento, y el último bloque se marca como último. La longitud no se escribe aparte.",
        },
        sponge: {
            name: "Esponja",
            caption:
                "Cada bloque se combina mediante XOR con la parte inicial r del estado (la tasa), que después se mezcla con la permutación f (absorción). Tras el último bloque, el valor se lee de r (exprimido; en inglés, squeezing). La entrada nunca toca directamente la parte final c (la capacidad).",
        },
        tree: {
            name: "Árbol",
            caption:
                "Cada fragmento de 1 KiB se comprime por separado, y sus valores se combinan de dos en dos, nivel a nivel, hasta que queda uno solo. Los fragmentos se pueden calcular al mismo tiempo.",
        },
        crc: {
            name: "División de polinomios",
            caption:
                "Los bits de la entrada entran por desplazamiento en un registro; cada vez que el bit que sale es 1, se aplica XOR con el polinomio. El resto que queda al final es el valor.",
        },
        sums: {
            name: "Dos sumas",
            caption: "A va sumando los bytes y B va sumando A (ambos módulo 65521). El valor es B seguido de A.",
        },
        lanes: {
            name: "Carriles",
            caption:
                "La entrada se corta en franjas, que se reparten entre varios acumuladores y se mezclan con multiplicaciones y rotaciones. Al final se combinan los acumuladores y los bits se dispersan de manera uniforme.",
        },
    },
    families: {
        md2: {
            by: "Ronald Rivest (MIT)",
            summary: "Uno de los primeros hashes, pensado para computadoras de 8 bits; lo calcula todo byte a byte.",
            steps: [
                {
                    title: "Relleno",
                    text: "Para que la longitud sea múltiplo de 16 bytes, se agregan n bytes de valor n, donde n es el número de bytes que faltan (de 1 a 16).",
                },
                {
                    title: "Suma de verificación",
                    text: "Se calcula una suma de verificación de 16 bytes de toda la entrada y se agrega como un bloque más.",
                },
                {
                    title: "Mezcla",
                    text: "El estado anterior, de 16 bytes, y el bloque forman un área de trabajo de 48 bytes y, durante 18 rondas, cada uno de sus bytes se sustituye mediante una tabla de sustitución de 256 bytes construida a partir de los dígitos de π.",
                },
                { title: "Salida", text: "Los primeros 16 bytes del estado son el valor." },
            ],
            security:
                "Se encontraron colisiones en su función de compresión y se conocen ataques de preimagen. El RFC 6149 lo pasó a la categoría de “histórico” en 2011. Úsalo solo para comparar con valores antiguos.",
            uses: "El cifrado de correo PEM de principios de los años noventa y las firmas de certificados X.509 antiguos.",
        },
        md4: {
            by: "Ronald Rivest (MIT)",
            summary:
                "Un hash hecho para ejecutarse rápido en computadoras de 32 bits; MD5, SHA-1 y RIPEMD siguieron su esquema.",
            steps: [
                {
                    title: "Relleno",
                    text: "Se agrega un bit 1, después ceros hasta que a la longitud le falten 64 bits para ser múltiplo de 512 bits y, por último, la longitud original en bits escrita en 64 bits, little-endian.",
                },
                { title: "División en bloques", text: "La entrada se corta en bloques de 512 bits (16 palabras)." },
                {
                    title: "Mezcla",
                    text: "Un estado de 4 palabras (A, B, C, D) se mezcla en 3 rondas × 16 pasos. Cada ronda tiene su propia función bit a bit (elección, mayoría, XOR); cada paso suma una palabra del bloque y rota a la izquierda. La segunda y la tercera ronda suman además constantes derivadas de √2 y √3.",
                },
                { title: "Suma", text: "El estado mezclado se suma al estado anterior al bloque." },
                { title: "Salida", text: "Las 4 palabras en little-endian: 16 bytes." },
            ],
            security:
                "Hans Dobbertin encontró una colisión en 1995; hoy las colisiones son tan fáciles que se pueden calcular a mano. El RFC 6150 lo pasó a la categoría de “histórico” en 2011.",
            uses: "Hashes de contraseñas NTLM de Windows, hashes de archivos de eDonkey y eMule (ed2k).",
        },
        md5: {
            by: "Ronald Rivest (MIT)",
            summary: "Una revisión más prudente de MD4; durante mucho tiempo fue el hash más utilizado.",
            steps: [
                {
                    title: "Relleno",
                    text: "Como en MD4: un bit 1, ceros y la longitud original en 64 bits, little-endian.",
                },
                { title: "División en bloques", text: "La entrada se corta en bloques de 512 bits (16 palabras)." },
                {
                    title: "Mezcla",
                    text: "Un estado de 4 palabras se mezcla en 4 rondas × 16 pasos. Cada paso suma una función bit a bit (F, G, H, I), una palabra del bloque y una constante obtenida de la función seno, ⌊|sin i| × 2³²⌋, rota el resultado y suma la palabra vecina.",
                },
                { title: "Suma", text: "El estado mezclado se suma al estado anterior al bloque." },
                { title: "Salida", text: "Las 4 palabras en little-endian: 16 bytes." },
            ],
            security:
                "Wang Xiaoyun y otros publicaron colisiones en 2004; hoy una computadora común genera una en cuestión de segundos o minutos. En 2008, unos investigadores usaron una colisión de MD5 para crear un certificado falso de autoridad de certificación, y en 2012 el malware Flame falsificó una firma de Microsoft del mismo modo. Sigue sirviendo para saber si un archivo se dañó por accidente, pero no si alguien lo modificó a propósito.",
            uses: "Sumas de verificación en páginas de descarga, identificación de archivos en sistemas antiguos, claves de caché.",
        },
        sha1: {
            by: "Agencia de Seguridad Nacional de Estados Unidos (NSA); estándar del NIST",
            summary:
                "El hash estándar de la seguridad en internet durante casi veinte años, desde finales de los años noventa.",
            steps: [
                {
                    title: "Relleno",
                    text: "Un bit 1, ceros y, después, la longitud original en 64 bits, big-endian.",
                },
                { title: "División en bloques", text: "La entrada se corta en bloques de 512 bits (16 palabras)." },
                {
                    title: "Expansión",
                    text: "Las 16 palabras se expanden a 80 mediante XOR y una rotación de 1 bit. Esa única rotación es la diferencia con su predecesor, SHA-0.",
                },
                {
                    title: "Mezcla",
                    text: "Un estado de 5 palabras (A–E) se mezcla en 80 pasos. La función bit a bit y la constante cambian cada 20 pasos.",
                },
                { title: "Suma", text: "El estado mezclado se suma al estado anterior al bloque." },
                { title: "Salida", text: "Las 5 palabras en big-endian: 20 bytes." },
            ],
            security:
                "Google y el CWI publicaron una colisión real (dos PDF con contenidos distintos) en 2017, y en 2020 llegó una colisión con prefijos elegidos libremente. El NIST retirará SHA-1 por completo para 2030.",
            uses: "Identificadores de commit de Git (SHA-1 con detección de colisiones agregada), hashes de las piezas de BitTorrent v1, certificados antiguos.",
        },
        sha2: {
            by: "Agencia de Seguridad Nacional de Estados Unidos (NSA); estándar del NIST",
            summary:
                "La familia de hashes criptográficos más utilizada hoy, con dos variantes: la de SHA-256, con palabras de 32 bits, y la de SHA-512, con palabras de 64 bits.",
            steps: [
                {
                    title: "Relleno",
                    text: "Un bit 1, ceros y, después, la longitud original, big-endian (64 bits en la variante de SHA-256, 128 bits en la de SHA-512).",
                },
                {
                    title: "División en bloques",
                    text: "Bloques de 512 bits en la variante de SHA-256 y de 1024 bits en la de SHA-512: 16 palabras en ambos casos.",
                },
                {
                    title: "Expansión",
                    text: "Las 16 palabras se expanden a 64 (80 en la variante de SHA-512) mediante rotaciones, desplazamientos y XOR.",
                },
                {
                    title: "Mezcla",
                    text: "Un estado de 8 palabras (a–h) se mezcla ronda a ronda, sumando las funciones de elección (Ch) y mayoría (Maj), los XOR de tres rotaciones (Σ), una palabra del bloque y una constante de ronda derivada de las raíces cúbicas de los primeros números primos.",
                },
                { title: "Suma", text: "El estado mezclado se suma al estado anterior al bloque." },
                {
                    title: "Salida",
                    text: "Las 8 palabras en big-endian; las versiones más cortas conservan solo el principio.",
                },
            ],
            security:
                "No se conoce ningún ataque práctico. Pero basta con conocer un valor para calcular el de la entrada con más datos agregados al final (extensión de longitud), así que no se debe autenticar anteponiendo un secreto a la entrada: usa HMAC. SHA-384, SHA-512/224 y SHA-512/256, que descartan buena parte del valor, resisten este ataque.",
            uses: "Verificación de descargas, certificados TLS y firma de código, Bitcoin (SHA-256 dos veces), paquetes de Linux, el nuevo formato de repositorio de Git.",
        },
        sha3: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche (el equipo de Keccak)",
            summary:
                "Keccak, el ganador del concurso del NIST en 2012, convertido en estándar. Su construcción es completamente distinta de la de SHA-2, de modo que un problema descubierto en SHA-2 no afectaría también a SHA-3.",
            steps: [
                {
                    title: "Relleno",
                    text: "Se agregan bits de separación (01 en SHA-3, 1111 en SHAKE) y, después, un 1, ceros y un 1 hasta completar un múltiplo de la tasa r.",
                },
                {
                    title: "Absorción",
                    text: "Cada bloque (r bits) se combina mediante XOR con la parte inicial de un estado de 1600 bits (5 × 5 carriles —lanes— de 64 bits), que después se mezcla con la permutación Keccak-f.",
                },
                {
                    title: "Keccak-f",
                    text: "24 rondas de cinco pasos cada una: θ (propaga la paridad de las columnas), ρ (rota los carriles), π (cambia los carriles de lugar), χ (el único paso no lineal) y ι (una constante de ronda).",
                },
                {
                    title: "Exprimido",
                    text: "El valor se lee de la parte inicial del estado. Si hace falta más, el estado se vuelve a mezclar y se lee más: así da SHAKE una salida tan larga como se pida.",
                },
            ],
            security:
                "No se conoce ningún ataque práctico. La parte final del estado, c, nunca sale, así que la extensión de longitud tampoco funciona.",
            uses: "Los estándares poscuánticos ML-KEM y ML-DSA (que usan SHAKE y SHA-3), protocolos y hardware nuevos.",
        },
        keccak: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche (el equipo de Keccak)",
            summary:
                "El Keccak original que se presentó al concurso de SHA-3. Se diferencia de SHA-3 en un byte del relleno.",
            steps: [
                {
                    title: "Relleno",
                    text: "Sin bits de separación: solo un 1, ceros y un 1 (en bytes, 0x01 … 0x80). SHA-3, en cambio, empieza por 0x06.",
                },
                {
                    title: "Absorción, mezcla y exprimido",
                    text: "Exactamente como en SHA-3: un estado de 1600 bits y 24 rondas de la permutación Keccak-f.",
                },
            ],
            security: "La misma que la de SHA-3. No se conoce ningún ataque práctico.",
            uses: "Ethereum: las direcciones, los hashes de transacciones y el keccak256 de los contratos inteligentes son Keccak-256, no SHA3-256. Por eso ambos dan valores distintos.",
        },
        blake2: {
            by: "Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn · Christian Winnerlein",
            summary:
                "Una versión más rápida de BLAKE, finalista del concurso de SHA-3: tan segura como SHA-2 y más rápida que MD5.",
            steps: [
                {
                    title: "Valor inicial",
                    text: "El valor inicial de SHA-2, combinado mediante XOR con un bloque de parámetros (la longitud de la salida, la longitud de la clave, etc.).",
                },
                {
                    title: "División en bloques",
                    text: "128 bytes en BLAKE2b y 64 bytes en BLAKE2s. El último bloque se rellena con ceros; no se escribe la longitud.",
                },
                {
                    title: "Preparación",
                    text: "Las 8 palabras del estado y las 8 del valor inicial forman un área de trabajo de 16 palabras, que se combina mediante XOR con t, el número de bytes procesados hasta el momento, y —en el último bloque— con una marca que indica que es el último.",
                },
                {
                    title: "Mezcla",
                    text: "Cada ronda ejecuta la función G (sumas, rotaciones y XOR tomados del cifrado de flujo ChaCha) 4 veces sobre las columnas y 4 veces sobre las diagonales. Las palabras del bloque entran en un orden fijado para cada ronda.",
                },
                {
                    title: "Salida",
                    text: "Las dos mitades del área de trabajo se combinan mediante XOR con el estado, que al final se escribe en little-endian.",
                },
            ],
            security:
                "No se conoce ningún ataque práctico. Un modo que acepta directamente una clave lo convierte en un MAC sin necesidad de HMAC (aquí se calcula como HMAC, igual que los demás).",
            uses: "En el interior del hash de contraseñas Argon2, en la VPN WireGuard (BLAKE2s) y como hash predeterminado de libsodium.",
        },
        blake3: {
            by: "Jack O'Connor · Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn",
            summary:
                "BLAKE2s convertido en un árbol para que, cuanto más larga sea la entrada, mayor parte de ella se calcule al mismo tiempo en varios núcleos y con SIMD.",
            steps: [
                {
                    title: "Fragmentos",
                    text: "La entrada se corta en fragmentos de 1 KiB; los 16 bloques de 64 bytes de cada fragmento se comprimen uno tras otro.",
                },
                {
                    title: "Compresión",
                    text: "La función de compresión de BLAKE2s reducida a 7 rondas, que recibe la longitud del bloque, el número del fragmento y marcas de inicio y de fin.",
                },
                {
                    title: "Árbol",
                    text: "Los valores de los fragmentos (8 palabras cada uno) se comprimen de dos en dos en nodos padre, nivel a nivel, hasta que queda uno solo.",
                },
                {
                    title: "Salida",
                    text: "El valor se lee del nodo raíz. Si se sigue leyendo con un contador creciente, se obtiene un valor tan largo como haga falta (aquí, 256 bits).",
                },
            ],
            security:
                "No se conoce ningún ataque práctico. Las rondas se redujeron a 7, pero los ataques conocidos alcanzan muchas menos rondas.",
            uses: "Sumas de verificación de OpenZFS, cachés de compilación como ccache, verificación rápida de archivos grandes.",
        },
        ripemd: {
            by: "Hans Dobbertin · Antoon Bosselaers · Bart Preneel (el proyecto europeo RIPE)",
            summary:
                "Un hash diseñado de forma abierta por académicos europeos; divide el estado en dos líneas que se mezclan por separado.",
            steps: [
                {
                    title: "Relleno",
                    text: "Como en MD4: un bit 1, ceros y la longitud original en 64 bits, little-endian.",
                },
                {
                    title: "Dos líneas",
                    text: "Para cada bloque, el estado se copia en dos líneas, que se mezclan en paralelo con funciones bit a bit, órdenes de palabras y constantes diferentes.",
                },
                {
                    title: "Mezcla",
                    text: "5 rondas × 16 pasos en cada línea en RIPEMD-160 y RIPEMD-320; 4 rondas × 16 pasos en RIPEMD-256.",
                },
                {
                    title: "Combinación",
                    text: "RIPEMD-160 suma de forma cruzada los resultados de las dos líneas en un estado de 5 palabras.",
                },
                { title: "Salida", text: "El estado, en little-endian." },
            ],
            security:
                "No se conoce ningún ataque práctico contra RIPEMD-160. Pero, con un valor de 160 bits, su margen frente a las colisiones (unos 2⁸⁰ cálculos) resulta escaso para los criterios actuales.",
            uses: "Direcciones de Bitcoin (el SHA-256 de una clave pública pasado por RIPEMD-160: HASH160), versiones antiguas de OpenPGP.",
        },
        whirlpool: {
            by: "Vincent Rijmen (codiseñador de AES) · Paulo S. L. M. Barreto",
            summary: "Un hash construido sobre un cifrado por bloques de 512 bits parecido a AES.",
            steps: [
                {
                    title: "Relleno",
                    text: "Un bit 1, ceros y, después, la longitud original en 256 bits.",
                },
                { title: "División en bloques", text: "La entrada se corta en bloques de 512 bits." },
                {
                    title: "Cifrado",
                    text: "Cada bloque se cifra con W, un cifrado por bloques de 512 bits, usando como clave el estado anterior.",
                },
                {
                    title: "W",
                    text: "10 rondas sobre una matriz de 8 × 8 bytes: sustitución de bytes, desplazamiento de columnas, mezcla de filas y suma de la clave.",
                },
                {
                    title: "Miyaguchi–Preneel",
                    text: "El texto cifrado se combina mediante XOR con el bloque y con el estado anterior para formar el nuevo estado.",
                },
                { title: "Salida", text: "El último estado: 64 bytes." },
            ],
            security: "No se conoce ningún ataque práctico.",
            uses: "Derivación de claves en VeraCrypt (una de las opciones), sistemas que siguen el estándar ISO/IEC.",
        },
        sm3: {
            by: "Administración Estatal de Criptografía de China (OSCCA)",
            summary:
                "El hash de los estándares chinos de criptografía comercial; tiene el tamaño de SHA-256 y una construcción muy parecida.",
            steps: [
                {
                    title: "Relleno",
                    text: "Como en SHA-256: un bit 1, ceros y la longitud original en 64 bits, big-endian.",
                },
                {
                    title: "Expansión",
                    text: "Las 16 palabras se expanden a 132 (68 + 64).",
                },
                {
                    title: "Mezcla",
                    text: "Un estado de 8 palabras se mezcla en 64 rondas. Las primeras 16 rondas y las últimas 48 tienen funciones bit a bit y constantes distintas.",
                },
                {
                    title: "Combinación",
                    text: "El estado mezclado se combina mediante XOR con el estado anterior al bloque (SHA-256 lo suma).",
                },
                { title: "Salida", text: "Las 8 palabras en big-endian: 32 bytes." },
            ],
            security: "No se conoce ningún ataque práctico.",
            uses: "Criptografía comercial china, como las firmas SM2 y TLCP; pagos y certificados en China.",
        },
        crc: {
            by: "W. Wesley Peterson (1961) — el principio de la verificación de redundancia cíclica",
            summary:
                "El resto de dividir la entrada, leída como un polinomio binario, entre un polinomio fijo. El ancho, el polinomio, el valor inicial, el orden de los bits y el XOR final definen un modelo.",
            steps: [
                {
                    title: "Registro",
                    text: "Un registro tan ancho como el valor (16, 32 o 64 bits) se carga con el valor inicial.",
                },
                {
                    title: "Desplazamiento",
                    text: "Los bits de la entrada se introducen de uno en uno. Un modelo reflejado toma primero el bit menos significativo de cada byte.",
                },
                {
                    title: "División",
                    text: "Cada vez que el bit que sale es 1, se aplica XOR con el polinomio: una división binaria sin acarreo. En la práctica, unas tablas calculadas de antemano procesan varios bytes a la vez.",
                },
                {
                    title: "Salida",
                    text: "El resto que queda, combinado mediante XOR con el valor del XOR final.",
                },
            ],
            security:
                "No ofrece ninguna seguridad: conociendo el polinomio, es fácil crear una entrada con el valor que se quiera. En cambio, un CRC de n bits detecta cualquier error concentrado en un tramo de n bits o menos.",
            uses: "Detección de errores en comunicaciones y almacenamiento.",
        },
        adler32: {
            by: "Mark Adler (zlib)",
            summary: "Una suma de verificación pensada para calcularse más rápido que CRC-32.",
            steps: [
                { title: "Inicio", text: "A empieza en 1 y B en 0." },
                {
                    title: "Suma",
                    text: "Por cada byte, se suma el byte a A y el nuevo A a B, ambos módulo 65521 (el mayor número primo menor que 2¹⁶).",
                },
                { title: "Salida", text: "B en los 16 bits superiores y A en los 16 inferiores: 32 bits." },
            ],
            security:
                "No ofrece ninguna seguridad. Con entradas cortas los valores no se reparten de manera uniforme, por lo que detecta menos errores que CRC-32. A cambio, es muy rápido.",
            uses: "El formato zlib (el valor de verificación al final de un flujo) y la base de la suma de verificación deslizante (rolling checksum) de rsync.",
        },
        xxhash: {
            by: "Yann Collet (creador de LZ4 y Zstandard)",
            summary:
                "Hashes no criptográficos hechos para funcionar casi a la velocidad a la que se puede leer la memoria.",
            steps: [
                {
                    title: "Franjas",
                    text: "La entrada se corta en franjas (stripes): 16 bytes en XXH32, 32 bytes en XXH64 y 64 bytes en XXH3.",
                },
                {
                    title: "Carriles",
                    text: "Cada franja se divide en carriles (lanes), uno por acumulador; cada uno se multiplica por un número primo grande y se rota. Los carriles no se esperan unos a otros, así que la CPU los calcula al mismo tiempo.",
                },
                {
                    title: "Combinación",
                    text: "Los acumuladores se rotan y se suman entre sí; después entran los bytes sobrantes, que no alcanzan para una franja.",
                },
                {
                    title: "Dispersión",
                    text: "Multiplicaciones, desplazamientos y XOR dispersan los bits de manera uniforme (efecto avalancha).",
                },
            ],
            security:
                "No son criptográficamente seguros: se pueden crear a propósito entradas con el mismo valor. Su objetivo es producir pocas colisiones accidentales a gran velocidad.",
            uses: "Verificación de tramas en LZ4 y Zstandard, bases de datos (RocksDB), tablas hash y búsqueda de duplicados.",
        },
    },
    notes: {
        sha224: "SHA-256 con otro valor inicial; del valor se conservan solo los primeros 224 bits.",
        sha256: "La forma básica de la familia: palabras de 32 bits, bloques de 512 bits, 64 rondas.",
        sha384: "SHA-512 con otro valor inicial; del valor se conservan solo los primeros 384 bits.",
        sha512: "Palabras de 64 bits, bloques de 1024 bits, 80 rondas. En computadoras de 64 bits suele ser más rápido que SHA-256.",
        "sha512-224":
            "SHA-512 calculado a partir de otro valor inicial, conservando los primeros 224 bits. El valor inicial se obtiene calculando el hash del texto “SHA-512/224”.",
        "sha512-256":
            "Se obtiene del mismo modo, conservando los primeros 256 bits. Tiene la longitud de SHA-256, pero es más rápido en computadoras de 64 bits y resiste la extensión de longitud.",
        "sha3-224":
            "Un valor tan largo como el de SHA-224. Con una capacidad de 448 bits, su tasa es la mayor de las cuatro.",
        "sha3-256": "Un valor tan largo como el de SHA-256; el más usado de SHA-3.",
        "sha3-384": "Un valor tan largo como el de SHA-384.",
        "sha3-512":
            "Un valor tan largo como el de SHA-512. Con una capacidad de 1024 bits, su tasa es la menor, y es el más lento.",
        shake128:
            "Una salida de la longitud que se elija (un XOF); aquí, 256 bits. Su capacidad de 256 bits da una seguridad de 128 bits.",
        shake256: "Aquí, 512 bits. Su capacidad de 512 bits da una seguridad de 256 bits.",
        keccak224: "Del tamaño de SHA3-224; solo cambia el relleno.",
        keccak256: "El keccak256 que usa Ethereum. Del tamaño de SHA3-256; solo cambia el relleno.",
        keccak384: "Del tamaño de SHA3-384; solo cambia el relleno.",
        keccak512: "Del tamaño de SHA3-512; solo cambia el relleno.",
        blake2b512: "Para computadoras de 64 bits: palabras de 64 bits, bloques de 128 bytes, 12 rondas.",
        blake2s256:
            "Para computadoras de 32 bits y dispositivos pequeños: palabras de 32 bits, bloques de 64 bytes, 10 rondas.",
        ripemd160:
            "La forma básica de la familia. Las dos líneas se combinan de forma cruzada al final para dar 160 bits.",
        ripemd256:
            "RIPEMD-128 con el doble de ancho. Las dos líneas no se combinan al final; en su lugar, intercambian una palabra después de cada ronda. El valor es más largo, pero sus diseñadores indican que la seguridad es la misma que la de RIPEMD-128.",
        ripemd320: "RIPEMD-160 ampliado del mismo modo. Su seguridad es la misma que la de RIPEMD-160.",
        "crc16-arc": "Usado en el protocolo de comunicaciones bisync de IBM y en los archivos comprimidos ARC y LHA.",
        "crc16-ccitt-false":
            "“CCITT-FALSE” es un apodo muy extendido; en el catálogo de CRC se llama CRC-16/IBM-3740. Habitual en sistemas embebidos y equipos de comunicaciones.",
        "crc16-modbus": "Verificación de errores en Modbus RTU, un protocolo industrial.",
        "crc16-xmodem": "Transferencias de archivos con XMODEM y ZMODEM.",
        crc32: "zip, gzip, PNG, Ethernet. Es lo que suele entenderse por “CRC32”.",
        crc32c: "iSCSI, ext4, Btrfs. Las CPU de Intel lo calculan directamente con una instrucción de SSE4.2.",
        "crc64-xz": "El valor de verificación del formato xz.",
        xxh32: "4 carriles de 32 bits, franjas de 16 bytes. La verificación de tramas de LZ4.",
        xxh64: "4 carriles de 64 bits, franjas de 32 bytes; más rápido que XXH32 en computadoras de 64 bits. La verificación de tramas de Zstandard.",
        "xxh3-64":
            "8 acumuladores de 64 bits y un secreto de 192 bytes; procesa 64 bytes cada vez. Muy rápido con SIMD, y también con entradas cortas.",
        "xxh3-128":
            "La versión de 128 bits de XXH3: apenas hay colisiones accidentales, ni siquiera entre miles de millones de valores.",
    },
};
