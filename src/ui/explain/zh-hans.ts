// The algorithms explained, in Simplified Chinese — the keys and the placeholders follow en.ts.

import type { Explanation } from "./en";

export const zhHans: Explanation = {
    labels: {
        list: "算法",
        kindOf: "{kind} · {bits} · {family}系列",
        useIt: "用于计算",
        structure: "结构",
        block: "分组",
        blockValue: "{bits}位（{bytes}字节）",
        byteAtATime: "每次一个字节",
        rounds: "轮数",
        roundsValue: "{rounds}",
        roundsSteps: "{rounds}轮 × {steps}步",
        state: "状态",
        stateValue: "{words}个{bits}位字",
        rateCapacity: "比特率 · 容量",
        rateCapacityValue: "{rate}位 · {capacity}位",
        polynomial: "多项式",
        init: "初始值",
        bitOrder: "位序",
        reflected: "低位在前（反转）",
        notReflected: "高位在前",
        xorout: "最终XOR值",
        published: "发布",
        year: "{year}年",
        by: "设计者",
        standard: "规范",
        howItWorks: "计算过程",
        security: "安全性",
        uses: "用途",
        family: "同系列",
    },
    overview: {
        title: "什么是哈希",
        intro: [
            "哈希函数接受任意长度的输入，输出的值长度始终固定。相同的输入总是得到相同的值，而输入只要有一位不同，得到的值就完全不同。",
            "因此，哈希值就像文件的指纹。如果下载的文件算出的值与下载页面上的值一致，就说明文件在传输途中没有改变。",
            "无法从哈希值还原出输入。哈希不是加密。",
        ],
        kindsTitle: "三种类型",
        kinds: {
            cryptographic: "要求任何人都无法故意构造出值相同的另一个输入。用于签名、证书和文件校验。",
            checksum: "能快速发现传输或存储过程中偶然产生的错误，但防不住有人故意修改数据。",
            fast: "用于看重速度的场合，如哈希表、查找重复项、缓存键。不具备密码学安全性。",
        },
        adviceTitle: "如何选择",
        advice: {
            download: {
                title: "校验下载的文件",
                text: "选择页面上注明的算法。如果没有注明：",
            },
            new: { title: "记录新的值", text: "目前广泛使用且安全：" },
            errors: { title: "只需发现偶然错误", text: "与zip和PNG使用的值相同：" },
            fast: { title: "快速比较大量文件", text: "不适合安全用途，但速度很快：" },
            avoid: {
                title: "应避免使用",
                text: "已有人实际构造出碰撞。仅在需要与旧值比对时使用：",
            },
            passwords: {
                title: "存储密码",
                text: "这里的算法都不适合。请使用bcrypt、scrypt或Argon2这类特意设计得很慢的密码哈希。",
            },
        },
    },
    structures: {
        iterated: {
            name: "迭代压缩 + 校验和",
            caption: "各分组依次送入压缩函数f，最后再送入一个分组：整个输入的校验和。",
        },
        "merkle-damgard": {
            name: "Merkle–Damgård",
            caption: "各分组依次送入压缩函数f。f接收此前的状态和一个分组，输出新的状态。最后一个分组中含有输入的长度。",
        },
        haifa: {
            name: "HAIFA（带计数器的Merkle–Damgård）",
            caption: "f还接收t，即到目前为止处理过的字节数；最后一个分组带有结束标记。长度不再单独写入。",
        },
        sponge: {
            name: "海绵结构",
            caption:
                "每个分组先XOR到状态的前段r（比特率）上，再由置换f混合（吸收）。全部分组处理完后，从r中读出值（挤出）。输入不会直接接触后段c（容量）。",
        },
        tree: {
            name: "树形结构",
            caption: "每个1 KiB的数据块单独压缩，所得的值两两合并，逐层向上，直到只剩一个。各数据块可以同时计算。",
        },
        crc: {
            name: "多项式除法",
            caption: "输入逐位移入寄存器；每当移出的位是1，就让寄存器与多项式进行XOR。最后留下的余数就是所求的值。",
        },
        sums: {
            name: "两个累加和",
            caption: "A累加各个字节，B累加A（均对65521取模）。所求的值是B后面接上A。",
        },
        lanes: {
            name: "并行通道",
            caption:
                "输入被切成条带，分发给多个累加器，通过乘法和循环移位进行混合。最后合并各累加器，并使每一位均匀扩散。",
        },
    },
    families: {
        md2: {
            by: "Ronald Rivest（MIT）",
            summary: "为8位计算机设计的早期哈希算法，所有计算都以字节为单位进行。",
            steps: [
                {
                    title: "填充",
                    text: "为使长度成为16字节的整数倍，补上n个值为n的字节，其中n是所缺的字节数（1到16）。",
                },
                {
                    title: "校验和",
                    text: "计算整个输入的16字节校验和，作为额外的一个分组附在末尾。",
                },
                {
                    title: "混合",
                    text: "由此前的16字节状态和当前分组组成48字节的工作区，在18轮中，用一张由π的各位数字生成的256字节替换表逐个替换其中的字节。",
                },
                { title: "输出", text: "状态的前16字节就是哈希值。" },
            ],
            security:
                "其压缩函数中已发现碰撞，也有已知的原像攻击。2011年，RFC 6149将其列为“历史”（Historic）状态。仅在需要与旧值比对时使用。",
            uses: "20世纪90年代初的PEM邮件加密，以及旧X.509证书的签名。",
        },
        md4: {
            by: "Ronald Rivest（MIT）",
            summary: "为在32位计算机上快速运行而设计的哈希算法，MD5、SHA-1和RIPEMD都沿用了它的形式。",
            steps: [
                {
                    title: "填充",
                    text: "先补一位1，再补0，直到长度比512位的整数倍少64位，最后附上以64位小端序表示的原始长度（以位计）。",
                },
                { title: "分组", text: "把输入切成512位（16个字）的分组。" },
                {
                    title: "混合",
                    text: "由4个字（A、B、C、D）组成的状态经过3轮 × 16步的混合。每轮使用各自的布尔函数（选择、多数、XOR）；每步加上分组中的一个字，并循环左移。第二轮和第三轮还要加上由√2和√3得到的常量。",
                },
                { title: "相加", text: "把混合后的状态与处理该分组之前的状态相加。" },
                { title: "输出", text: "4个字按小端序排列，共16字节。" },
            ],
            security:
                "Hans Dobbertin于1995年找到了碰撞；如今碰撞已容易到可以手算的程度。2011年，RFC 6150将其列为“历史”（Historic）状态。",
            uses: "Windows的NTLM密码哈希，eDonkey和eMule的文件哈希（ed2k）。",
        },
        md5: {
            by: "Ronald Rivest（MIT）",
            summary: "MD4更为谨慎的改进版，曾长期是使用最广泛的哈希算法。",
            steps: [
                {
                    title: "填充",
                    text: "与MD4相同：一位1、若干个0，再附上以64位小端序表示的原始长度。",
                },
                { title: "分组", text: "把输入切成512位（16个字）的分组。" },
                {
                    title: "混合",
                    text: "由4个字组成的状态经过4轮 × 16步的混合。每步加上布尔函数（F、G、H、I）的值、分组中的一个字，以及由正弦函数得到的常量⌊|sin i| × 2³²⌋，循环移位后再加上相邻的字。",
                },
                { title: "相加", text: "把混合后的状态与处理该分组之前的状态相加。" },
                { title: "输出", text: "4个字按小端序排列，共16字节。" },
            ],
            security:
                "Wang Xiaoyun等人于2004年公布了碰撞；如今普通计算机只需几秒到几分钟就能构造出一个。2008年，研究人员利用MD5碰撞制作出伪造的证书颁发机构证书；2012年，恶意软件Flame用同样的方法伪造了微软的签名。它仍能判断文件是否意外损坏，但无法判断是否有人故意篡改。",
            uses: "下载页面上的校验和、旧系统中的文件标识、缓存键。",
        },
        sha1: {
            by: "美国国家安全局（NSA）；NIST标准",
            summary: "从20世纪90年代后期起的近二十年里，它一直是互联网安全的标准哈希算法。",
            steps: [
                {
                    title: "填充",
                    text: "补一位1、若干个0，再附上以64位大端序表示的原始长度。",
                },
                { title: "分组", text: "把输入切成512位（16个字）的分组。" },
                {
                    title: "扩展",
                    text: "通过XOR和1位循环移位，把16个字扩展为80个字。这一处循环移位正是它与前身SHA-0的区别。",
                },
                {
                    title: "混合",
                    text: "由5个字（A–E）组成的状态经过80步的混合。布尔函数和常量每20步更换一次。",
                },
                { title: "相加", text: "把混合后的状态与处理该分组之前的状态相加。" },
                { title: "输出", text: "5个字按大端序排列，共20字节。" },
            ],
            security:
                "2017年，谷歌与CWI公布了一个真实的碰撞（两个内容不同的PDF）；2020年又出现了可自由选择前缀的碰撞。NIST计划到2030年全面停用SHA-1。",
            uses: "Git的提交ID（加入了碰撞检测的SHA-1）、BitTorrent v1的分片哈希、旧证书。",
        },
        sha2: {
            by: "美国国家安全局（NSA）；NIST标准",
            summary: "目前使用最广泛的加密哈希系列，有两种形式：使用32位字的SHA-256型和使用64位字的SHA-512型。",
            steps: [
                {
                    title: "填充",
                    text: "补一位1、若干个0，再附上以大端序表示的原始长度（SHA-256型为64位，SHA-512型为128位）。",
                },
                {
                    title: "分组",
                    text: "SHA-256型每个分组512位，SHA-512型每个分组1024位，两者都是16个字。",
                },
                {
                    title: "扩展",
                    text: "通过循环移位、移位和XOR，把16个字扩展为64个字（SHA-512型为80个字）。",
                },
                {
                    title: "混合",
                    text: "由8个字（a–h）组成的状态逐轮混合，每轮加上选择函数（Ch）和多数函数（Maj）的值、三个循环移位结果的XOR（Σ）、分组中的一个字，以及由前若干个素数的立方根得到的轮常量。",
                },
                { title: "相加", text: "把混合后的状态与处理该分组之前的状态相加。" },
                {
                    title: "输出",
                    text: "8个字按大端序排列；较短的版本只保留开头部分。",
                },
            ],
            security:
                "目前没有已知的实用攻击。但只凭一个哈希值，就能算出在原输入后面追加内容所得的哈希值（长度扩展），因此不能用“把秘密值拼在输入前面”的方式做消息认证，应改用HMAC。SHA-384、SHA-512/224和SHA-512/256截去了哈希值的很大一部分，能抵抗这种攻击。",
            uses: "下载校验、TLS证书和代码签名、Bitcoin（连续两次SHA-256）、Linux软件包、Git的新仓库格式。",
        },
        sha3: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche（Keccak团队）",
            summary:
                "由2012年在NIST竞赛中胜出的Keccak标准化而来。它的构造与SHA-2完全不同，即使SHA-2被发现存在问题，它也不会受到牵连。",
            steps: [
                {
                    title: "填充",
                    text: "先加上分隔位（SHA-3为01，SHAKE为1111），再依次补上一个1、若干个0和一个1，直到长度成为比特率r的整数倍。",
                },
                {
                    title: "吸收",
                    text: "每个分组（r位）XOR到1600位状态（5 × 5个64位的道，即lane）的前段，再由Keccak-f置换混合整个状态。",
                },
                {
                    title: "Keccak-f",
                    text: "共24轮，每轮五个步骤：θ（扩散各列的奇偶性）、ρ（对各道循环移位）、π（重新排列各道的位置）、χ（唯一的非线性步骤）和ι（加入轮常量）。",
                },
                {
                    title: "挤出",
                    text: "从状态的前段读出哈希值。如果需要更多，就再混合一次状态并继续读取。SHAKE正是这样输出任意所需长度的。",
                },
            ],
            security: "目前没有已知的实用攻击。状态的后段c不会输出，因此长度扩展攻击也行不通。",
            uses: "后量子密码标准ML-KEM和ML-DSA（使用SHAKE和SHA-3）、新的协议和硬件。",
        },
        keccak: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche（Keccak团队）",
            summary: "提交给SHA-3竞赛的原始Keccak。它与SHA-3只差填充中的一个字节。",
            steps: [
                {
                    title: "填充",
                    text: "没有分隔位，只依次补上一个1、若干个0和一个1（按字节表示为0x01 … 0x80）。SHA-3则以0x06开头。",
                },
                {
                    title: "吸收、混合、挤出",
                    text: "与SHA-3完全相同：1600位状态，24轮Keccak-f置换。",
                },
            ],
            security: "与SHA-3相同。目前没有已知的实用攻击。",
            uses: "Ethereum：地址、交易哈希和智能合约中的keccak256用的都是Keccak-256，而不是SHA3-256。所以两者的值不同。",
        },
        blake2: {
            by: "Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn · Christian Winnerlein",
            summary: "由进入SHA-3决赛的BLAKE提速而来：与SHA-2同样安全，而且比MD5更快。",
            steps: [
                {
                    title: "初始值",
                    text: "SHA-2的初始值与参数块（输出长度、密钥长度等）进行XOR。",
                },
                {
                    title: "分组",
                    text: "BLAKE2b每个分组128字节，BLAKE2s每个分组64字节。最后一个分组用0补满；不写入长度。",
                },
                {
                    title: "准备",
                    text: "状态的8个字和初始值的8个字组成16个字的工作区，并与到目前为止处理过的字节数t进行XOR；如果是最后一个分组，还要与结束标记进行XOR。",
                },
                {
                    title: "混合",
                    text: "每轮运行8次G函数（由源自ChaCha流密码的加法、循环移位和XOR组成）：4次作用于各列，4次作用于各对角线。分组中的字按每轮固定的顺序加入。",
                },
                {
                    title: "输出",
                    text: "工作区的两半分别XOR到状态中；最后按小端序输出状态。",
                },
            ],
            security:
                "目前没有已知的实用攻击。它有直接接受密钥的模式，无需HMAC就能用作MAC（本工具与其他算法一样，按HMAC计算）。",
            uses: "密码哈希Argon2的内部、WireGuard VPN（BLAKE2s）、libsodium的默认哈希。",
        },
        blake3: {
            by: "Jack O'Connor · Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn",
            summary: "把BLAKE2s改成树形结构，输入越长，就越能利用多核和SIMD同时计算。",
            steps: [
                {
                    title: "数据块",
                    text: "把输入切成1 KiB的数据块；每个数据块中的16个64字节分组依次压缩。",
                },
                {
                    title: "压缩",
                    text: "使用减为7轮的BLAKE2s压缩函数，并一同输入分组长度、数据块编号以及起始和结束标记。",
                },
                {
                    title: "树",
                    text: "各数据块的值（各8个字）两两压缩成父节点，逐层向上，直到只剩一个。",
                },
                {
                    title: "输出",
                    text: "从根节点读出哈希值。让计数器递增并继续读取，就能得到任意所需长度的值（此处为256位）。",
                },
            ],
            security: "目前没有已知的实用攻击。轮数虽然减到了7轮，但已知攻击能攻破的轮数远少于此。",
            uses: "OpenZFS的校验和、ccache等构建缓存、大文件的快速校验。",
        },
        ripemd: {
            by: "Hans Dobbertin · Antoon Bosselaers · Bart Preneel（欧洲RIPE项目）",
            summary: "由欧洲学术界公开设计的哈希算法；它把状态分成两路，分别混合。",
            steps: [
                {
                    title: "填充",
                    text: "与MD4相同：一位1、若干个0，再附上以64位小端序表示的原始长度。",
                },
                {
                    title: "两路",
                    text: "处理每个分组时，把状态复制成两路，分别用不同的布尔函数、字的顺序和常量并行混合。",
                },
                {
                    title: "混合",
                    text: "RIPEMD-160和RIPEMD-320每路5轮 × 16步，RIPEMD-256每路4轮 × 16步。",
                },
                {
                    title: "合并",
                    text: "RIPEMD-160把两路的结果交叉相加，得到5个字的状态。",
                },
                { title: "输出", text: "按小端序输出状态。" },
            ],
            security:
                "目前没有针对RIPEMD-160的已知实用攻击。但它的哈希值只有160位，抗碰撞的余量（约2⁸⁰次计算）按今天的标准来看偏小。",
            uses: "Bitcoin地址（对公钥的SHA-256值再计算RIPEMD-160，即HASH160）、旧版OpenPGP。",
        },
        whirlpool: {
            by: "Vincent Rijmen（AES的设计者之一） · Paulo S. L. M. Barreto",
            summary: "基于一种与AES相似的512位分组密码构建的哈希算法。",
            steps: [
                {
                    title: "填充",
                    text: "补一位1、若干个0，再附上以256位表示的原始长度。",
                },
                { title: "分组", text: "把输入切成512位的分组。" },
                {
                    title: "加密",
                    text: "用512位分组密码W加密每个分组，密钥是此前的状态。",
                },
                {
                    title: "W",
                    text: "对8 × 8的字节矩阵进行10轮运算：字节代换、列移位、行混淆、轮密钥加。",
                },
                {
                    title: "Miyaguchi–Preneel",
                    text: "密文与当前分组和此前的状态进行XOR，得到新的状态。",
                },
                { title: "输出", text: "最后的状态，共64字节。" },
            ],
            security: "目前没有已知的实用攻击。",
            uses: "VeraCrypt的密钥派生（可选算法之一）、遵循ISO/IEC标准的系统。",
        },
        sm3: {
            by: "中国国家密码管理局（OSCCA）",
            summary: "中国商用密码标准中的哈希算法；大小与SHA-256相同，构造也很相似。",
            steps: [
                {
                    title: "填充",
                    text: "与SHA-256相同：一位1、若干个0，再附上以64位大端序表示的原始长度。",
                },
                {
                    title: "扩展",
                    text: "把16个字扩展为132个字（68 + 64）。",
                },
                {
                    title: "混合",
                    text: "由8个字组成的状态经过64轮的混合。前16轮和后48轮使用不同的布尔函数和常量。",
                },
                {
                    title: "合并",
                    text: "把混合后的状态与处理该分组之前的状态进行XOR（SHA-256则是相加）。",
                },
                { title: "输出", text: "8个字按大端序排列，共32字节。" },
            ],
            security: "目前没有已知的实用攻击。",
            uses: "SM2签名、TLCP等中国商用密码，以及中国的支付和证书体系。",
        },
        crc: {
            by: "W. Wesley Peterson（1961年） — 循环冗余校验的原理",
            summary:
                "把输入看作二进制多项式，除以一个固定的多项式后所得的余数。宽度、多项式、初始值、位序和最终XOR值共同构成一个模型。",
            steps: [
                {
                    title: "寄存器",
                    text: "把一个与结果值等宽（16、32或64位）的寄存器设为初始值。",
                },
                {
                    title: "移入",
                    text: "输入逐位移入。反转模型从每个字节的最低位开始。",
                },
                {
                    title: "相除",
                    text: "每当移出的位是1，就与多项式进行XOR，这就是不进位的二进制除法。实际实现中会预先生成查找表，一次处理多个字节。",
                },
                {
                    title: "输出",
                    text: "留下的余数再与最终XOR值进行XOR。",
                },
            ],
            security:
                "完全没有安全性：只要知道多项式，就很容易构造出具有任意指定值的输入。不过，n位的CRC能检出所有集中在n位范围内的错误。",
            uses: "通信和存储中的错误检测。",
        },
        adler32: {
            by: "Mark Adler（zlib）",
            summary: "为了比CRC-32算得更快而设计的校验和。",
            steps: [
                { title: "起始", text: "A从1开始，B从0开始。" },
                {
                    title: "累加",
                    text: "每读入一个字节，就把该字节加到A上，再把新的A加到B上，两者都对65521（小于2¹⁶的最大素数）取模。",
                },
                { title: "输出", text: "B作为高16位，A作为低16位，共32位。" },
            ],
            security: "完全没有安全性。输入较短时，值的分布不够均匀，因此能检出的错误比CRC-32少。但它的速度非常快。",
            uses: "zlib格式（数据流末尾的校验值）、rsync滚动校验和的基础。",
        },
        xxhash: {
            by: "Yann Collet（LZ4和Zstandard的作者）",
            summary: "为了让速度接近内存读取速度而设计的非加密哈希算法。",
            steps: [
                {
                    title: "条带",
                    text: "把输入切成条带：XXH32为16字节，XXH64为32字节，XXH3为64字节。",
                },
                {
                    title: "通道",
                    text: "每个条带再分成若干通道，每个累加器对应一条，各自乘以一个大素数并循环移位。各通道互不等待，因此CPU可以同时计算。",
                },
                {
                    title: "合并",
                    text: "各累加器循环移位后相加，再加入不足一个条带的剩余字节。",
                },
                {
                    title: "扩散",
                    text: "通过乘法、移位和XOR使每一位均匀扩散（雪崩效应）。",
                },
            ],
            security: "不具备密码学安全性：可以故意构造出值相同的输入。它的目标是在极高的速度下尽量减少偶然碰撞。",
            uses: "LZ4和Zstandard的帧校验、数据库（RocksDB）、哈希表和查找重复项。",
        },
    },
    notes: {
        sha224: "采用另一组初始值的SHA-256，只保留哈希值的前224位。",
        sha256: "本系列的基本形式：32位字、512位分组、64轮。",
        sha384: "采用另一组初始值的SHA-512，只保留哈希值的前384位。",
        sha512: "64位字、1024位分组、80轮。在64位计算机上往往比SHA-256更快。",
        "sha512-224": "从另一组初始值开始计算SHA-512，只保留前224位。该初始值是对文本“SHA-512/224”计算哈希得到的。",
        "sha512-256": "生成方式相同，只保留前256位。长度与SHA-256相同，但在64位计算机上更快，并且能抵抗长度扩展攻击。",
        "sha3-224": "哈希值长度与SHA-224相同。容量为448位，比特率在四者中最大。",
        "sha3-256": "哈希值长度与SHA-256相同，是SHA-3中使用最多的一种。",
        "sha3-384": "哈希值长度与SHA-384相同。",
        "sha3-512": "哈希值长度与SHA-512相同。容量为1024位，比特率最小，速度也最慢。",
        shake128: "输出长度可以任意指定（XOF）；此处输出256位。256位的容量提供128位的安全强度。",
        shake256: "此处输出512位。512位的容量提供256位的安全强度。",
        keccak224: "大小与SHA3-224相同，只有填充不同。",
        keccak256: "Ethereum使用的keccak256。大小与SHA3-256相同，只有填充不同。",
        keccak384: "大小与SHA3-384相同，只有填充不同。",
        keccak512: "大小与SHA3-512相同，只有填充不同。",
        blake2b512: "面向64位计算机：64位字、128字节分组、12轮。",
        blake2s256: "面向32位计算机和小型设备：32位字、64字节分组、10轮。",
        ripemd160: "本系列的基本形式。两路最后交叉合并，得到160位。",
        ripemd256:
            "把RIPEMD-128加宽一倍而成。两路最后不合并，而是在每轮之后互换一个字。哈希值更长，但设计者说明其安全性与RIPEMD-128相同。",
        ripemd320: "以同样的方式加宽RIPEMD-160而成。安全性与RIPEMD-160相同。",
        "crc16-arc": "用于IBM的Bisync（二进制同步通信）协议，以及ARC和LHA压缩包。",
        "crc16-ccitt-false":
            "“CCITT-FALSE”是流传很广的俗称，在CRC目录中的名称是CRC-16/IBM-3740。常见于嵌入式设备和通信设备。",
        "crc16-modbus": "工业协议Modbus RTU的错误校验。",
        "crc16-xmodem": "XMODEM和ZMODEM文件传输。",
        crc32: "zip、gzip、PNG、以太网。通常所说的“CRC32”指的就是它。",
        crc32c: "iSCSI、ext4、Btrfs。英特尔CPU可用SSE4.2指令直接计算。",
        "crc64-xz": "xz格式的校验值。",
        xxh32: "4条32位通道，16字节条带。LZ4的帧校验。",
        xxh64: "4条64位通道，32字节条带；在64位计算机上比XXH32更快。Zstandard的帧校验。",
        "xxh3-64": "使用8个64位累加器和192字节的秘密值，每次处理64字节。借助SIMD速度极快，处理短输入也很快。",
        "xxh3-128": "XXH3的128位版本：即使在数十亿个值之间，也几乎不会出现偶然碰撞。",
    },
};
