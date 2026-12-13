// The algorithms explained, in Vietnamese — the keys and the placeholders follow en.ts.

import type { Explanation } from "./en";

export const vi: Explanation = {
    labels: {
        list: "Thuật toán",
        kindOf: "{kind} · {bits} · họ {family}",
        useIt: "Dùng để tính",
        structure: "Cấu trúc",
        block: "Khối",
        blockValue: "{bits} bit ({bytes} byte)",
        byteAtATime: "Từng byte một",
        rounds: "Số vòng",
        roundsValue: "{rounds}",
        roundsSteps: "{rounds} vòng × {steps} bước",
        state: "Trạng thái",
        stateValue: "{words} từ {bits} bit",
        rateCapacity: "Tốc độ · dung lượng",
        rateCapacityValue: "{rate} bit · {capacity} bit",
        polynomial: "Đa thức",
        init: "Giá trị khởi tạo",
        bitOrder: "Thứ tự bit",
        reflected: "Bit thấp nhất trước (đảo bit)",
        notReflected: "Bit cao nhất trước",
        xorout: "XOR cuối",
        published: "Công bố",
        year: "{year}",
        by: "Tác giả",
        standard: "Đặc tả",
        howItWorks: "Cách tính",
        security: "Độ an toàn",
        uses: "Được dùng ở đâu",
        family: "Cùng họ",
    },
    overview: {
        title: "Hàm băm là gì",
        intro: [
            "Hàm băm nhận đầu vào có độ dài bất kỳ và luôn cho ra một giá trị có độ dài cố định. Cùng một đầu vào luôn cho cùng một giá trị, còn đầu vào chỉ khác một bit sẽ cho giá trị khác hoàn toàn.",
            "Vì vậy, mã băm được dùng như dấu vân tay của tệp. Nếu giá trị của tệp đã tải xuống khớp với giá trị ghi trên trang tải xuống thì tệp không bị thay đổi trên đường truyền.",
            "Không thể khôi phục đầu vào từ mã băm. Băm không phải là mã hóa.",
        ],
        kindsTitle: "Ba loại",
        kinds: {
            cryptographic:
                "Yêu cầu là không ai có thể cố ý tạo ra một đầu vào khác có cùng giá trị. Dùng cho chữ ký, chứng chỉ và kiểm tra tệp.",
            checksum:
                "Nhanh chóng phát hiện lỗi xảy ra ngẫu nhiên khi truyền hoặc lưu trữ. Không ngăn được người cố ý thay đổi dữ liệu.",
            fast: "Dùng ở những nơi cần tốc độ — bảng băm, tìm dữ liệu trùng lặp, khóa cache. Không an toàn về mặt mật mã.",
        },
        adviceTitle: "Nên chọn thuật toán nào",
        advice: {
            download: {
                title: "Kiểm tra tệp đã tải xuống",
                text: "Hãy chọn thuật toán mà trang đó nêu. Nếu trang không nêu:",
            },
            new: { title: "Ghi lại một giá trị mới", text: "Được dùng rộng rãi và an toàn hiện nay:" },
            errors: { title: "Chỉ cần phát hiện lỗi ngẫu nhiên", text: "Cùng giá trị với zip và PNG:" },
            fast: { title: "So sánh nhanh nhiều tệp", text: "Không dùng cho bảo mật, nhưng rất nhanh:" },
            avoid: {
                title: "Nên tránh",
                text: "Va chạm đã được tạo ra trên thực tế. Chỉ dùng để đối chiếu với các giá trị cũ:",
            },
            passwords: {
                title: "Lưu mật khẩu",
                text: "Không thuật toán nào ở đây phù hợp. Hãy dùng hàm băm mật khẩu được cố ý làm chậm, như bcrypt, scrypt hoặc Argon2.",
            },
        },
    },
    structures: {
        iterated: {
            name: "Nén lặp + checksum",
            caption: "Các khối lần lượt đi vào hàm nén f, sau đó thêm một khối nữa: checksum của toàn bộ đầu vào.",
        },
        "merkle-damgard": {
            name: "Merkle–Damgård",
            caption:
                "Các khối lần lượt đi vào hàm nén f. Hàm f nhận trạng thái hiện tại và một khối rồi cho ra trạng thái mới. Khối cuối chứa độ dài của đầu vào.",
        },
        haifa: {
            name: "HAIFA (Merkle–Damgård có bộ đếm)",
            caption:
                "Hàm f còn nhận t, số byte đã xử lý, và khối cuối được đánh dấu là khối cuối. Độ dài không được ghi riêng.",
        },
        sponge: {
            name: "Bọt biển (sponge)",
            caption:
                "Mỗi khối được XOR vào phần đầu r (tốc độ, rate) của trạng thái, rồi được trộn bằng hoán vị f (hấp thụ). Sau khối cuối, giá trị được đọc ra từ r (vắt). Đầu vào không bao giờ chạm trực tiếp vào phần sau c (dung lượng, capacity).",
        },
        tree: {
            name: "Cây",
            caption:
                "Mỗi đoạn 1 KiB được nén riêng, rồi các giá trị được ghép từng đôi, lên dần từng tầng, cho đến khi chỉ còn một. Các đoạn có thể được tính cùng lúc.",
        },
        crc: {
            name: "Phép chia đa thức",
            caption:
                "Các bit của đầu vào được dịch vào một thanh ghi; mỗi khi bit bị đẩy ra là 1, đa thức được XOR vào. Số dư còn lại ở cuối chính là giá trị.",
        },
        sums: {
            name: "Hai tổng",
            caption: "A cộng dồn các byte và B cộng dồn A (mỗi tổng lấy theo modulo 65521). Giá trị là B rồi đến A.",
        },
        lanes: {
            name: "Làn (lane)",
            caption:
                "Đầu vào được cắt thành các dải (stripe), chia cho nhiều bộ tích lũy và được trộn bằng phép nhân và phép xoay. Cuối cùng, các bộ tích lũy được gộp lại và các bit được trải đều.",
        },
    },
    families: {
        md2: {
            by: "Ronald Rivest (MIT)",
            summary: "Một hàm băm đời đầu dành cho máy tính 8 bit; mọi phép tính đều thực hiện trên từng byte.",
            steps: [
                {
                    title: "Đệm",
                    text: "Để độ dài là bội số của 16 byte, thêm n byte có giá trị n, với n là số byte còn thiếu (từ 1 đến 16).",
                },
                {
                    title: "Checksum",
                    text: "Tính checksum 16 byte của toàn bộ đầu vào rồi thêm vào như một khối nữa.",
                },
                {
                    title: "Trộn",
                    text: "Trạng thái 16 byte hiện tại và khối tạo thành một vùng làm việc 48 byte; trong 18 vòng, từng byte của vùng này được thay bằng giá trị tra từ một bảng thay thế 256 byte tạo từ các chữ số của π.",
                },
                { title: "Đầu ra", text: "16 byte đầu của trạng thái là giá trị." },
            ],
            security:
                "Đã tìm thấy va chạm trong hàm nén, và đã có các tấn công tiền ảnh (preimage). Năm 2011, RFC 6149 chuyển nó sang trạng thái lịch sử (Historic). Chỉ dùng để đối chiếu với các giá trị cũ.",
            uses: "Mã hóa thư PEM đầu những năm 1990 và chữ ký của các chứng chỉ X.509 cũ.",
        },
        md4: {
            by: "Ronald Rivest (MIT)",
            summary:
                "Một hàm băm được tạo ra để chạy nhanh trên máy tính 32 bit; MD5, SHA-1 và RIPEMD đều kế thừa dạng của nó.",
            steps: [
                {
                    title: "Đệm",
                    text: "Thêm một bit 1, rồi các bit 0 cho đến khi độ dài còn thiếu 64 bit so với một bội số của 512 bit, sau đó thêm độ dài ban đầu tính bằng bit dưới dạng 64 bit, little-endian.",
                },
                { title: "Chia khối", text: "Đầu vào được cắt thành các khối 512 bit (16 từ)." },
                {
                    title: "Trộn",
                    text: "Trạng thái gồm 4 từ (A, B, C, D) được trộn qua 3 vòng × 16 bước. Mỗi vòng có hàm bit riêng (chọn, đa số, XOR); mỗi bước cộng một từ của khối rồi xoay trái. Vòng thứ hai và thứ ba còn cộng thêm các hằng số lấy từ √2 và √3.",
                },
                { title: "Cộng", text: "Trạng thái đã trộn được cộng vào trạng thái trước khi xử lý khối." },
                { title: "Đầu ra", text: "4 từ, viết theo little-endian: 16 byte." },
            ],
            security:
                "Hans Dobbertin tìm ra một va chạm vào năm 1995; ngày nay va chạm dễ tạo đến mức có thể tính bằng tay. Năm 2011, RFC 6150 chuyển nó sang trạng thái lịch sử (Historic).",
            uses: "Mã băm mật khẩu NTLM của Windows, mã băm tệp của eDonkey và eMule (ed2k).",
        },
        md5: {
            by: "Ronald Rivest (MIT)",
            summary: "Một phiên bản thận trọng hơn của MD4, trong thời gian dài là hàm băm được dùng rộng rãi nhất.",
            steps: [
                {
                    title: "Đệm",
                    text: "Như MD4 — một bit 1, các bit 0, rồi độ dài ban đầu dưới dạng 64 bit, little-endian.",
                },
                { title: "Chia khối", text: "Đầu vào được cắt thành các khối 512 bit (16 từ)." },
                {
                    title: "Trộn",
                    text: "Trạng thái gồm 4 từ được trộn qua 4 vòng × 16 bước. Mỗi bước cộng một hàm bit (F, G, H, I), một từ của khối và một hằng số tạo từ hàm sin, ⌊|sin i| × 2³²⌋, rồi xoay và cộng thêm từ liền kề.",
                },
                { title: "Cộng", text: "Trạng thái đã trộn được cộng vào trạng thái trước khi xử lý khối." },
                { title: "Đầu ra", text: "4 từ, viết theo little-endian: 16 byte." },
            ],
            security:
                "Wang Xiaoyun và các cộng sự công bố va chạm vào năm 2004; ngày nay một máy tính thông thường tạo được va chạm trong vài giây đến vài phút. Năm 2008, các nhà nghiên cứu đã dùng va chạm MD5 để tạo một chứng chỉ giả mạo của tổ chức cấp chứng chỉ (CA), và năm 2012 phần mềm độc hại Flame đã giả mạo chữ ký của Microsoft theo cách tương tự. MD5 vẫn cho biết tệp có vô tình bị hỏng hay không, nhưng không cho biết có ai đó cố ý sửa đổi tệp hay không.",
            uses: "Checksum trên các trang tải xuống, nhận dạng tệp trong các hệ thống cũ, khóa cache.",
        },
        sha1: {
            by: "Cơ quan An ninh Quốc gia Hoa Kỳ (NSA); tiêu chuẩn của NIST",
            summary: "Hàm băm tiêu chuẩn của bảo mật Internet trong gần hai mươi năm, từ cuối những năm 1990.",
            steps: [
                {
                    title: "Đệm",
                    text: "Một bit 1, các bit 0, rồi độ dài ban đầu dưới dạng 64 bit, big-endian.",
                },
                { title: "Chia khối", text: "Đầu vào được cắt thành các khối 512 bit (16 từ)." },
                {
                    title: "Mở rộng",
                    text: "16 từ được mở rộng thành 80 từ bằng XOR và phép xoay 1 bit. Chính phép xoay đó là điểm khác biệt so với SHA-0 trước đó.",
                },
                {
                    title: "Trộn",
                    text: "Trạng thái gồm 5 từ (A–E) được trộn qua 80 bước. Hàm bit và hằng số thay đổi sau mỗi 20 bước.",
                },
                { title: "Cộng", text: "Trạng thái đã trộn được cộng vào trạng thái trước khi xử lý khối." },
                { title: "Đầu ra", text: "5 từ, viết theo big-endian: 20 byte." },
            ],
            security:
                "Google và CWI công bố một va chạm thực tế (hai tệp PDF có nội dung khác nhau) vào năm 2017, và đến năm 2020 có thêm va chạm với phần đầu được chọn tùy ý. NIST sẽ loại bỏ hoàn toàn SHA-1 chậm nhất vào năm 2030.",
            uses: "ID commit của Git (SHA-1 có thêm phát hiện va chạm), mã băm các mảnh (piece) của BitTorrent v1, các chứng chỉ cũ.",
        },
        sha2: {
            by: "Cơ quan An ninh Quốc gia Hoa Kỳ (NSA); tiêu chuẩn của NIST",
            summary:
                "Họ hàm băm mật mã được dùng rộng rãi nhất hiện nay, có hai dạng: dạng SHA-256 dùng từ (word) 32 bit và dạng SHA-512 dùng từ 64 bit.",
            steps: [
                {
                    title: "Đệm",
                    text: "Một bit 1, các bit 0, rồi độ dài ban đầu, big-endian (64 bit ở dạng SHA-256, 128 bit ở dạng SHA-512).",
                },
                {
                    title: "Chia khối",
                    text: "Khối 512 bit ở dạng SHA-256, 1024 bit ở dạng SHA-512 — đều là 16 từ.",
                },
                {
                    title: "Mở rộng",
                    text: "16 từ được mở rộng thành 64 từ (80 từ ở dạng SHA-512) bằng các phép xoay, dịch và XOR.",
                },
                {
                    title: "Trộn",
                    text: "Trạng thái gồm 8 từ (a–h) được trộn qua từng vòng; mỗi vòng cộng hàm chọn (Ch) và hàm đa số (Maj), XOR của ba phép xoay (Σ), một từ của khối và một hằng số vòng lấy từ căn bậc ba của các số nguyên tố đầu tiên.",
                },
                { title: "Cộng", text: "Trạng thái đã trộn được cộng vào trạng thái trước khi xử lý khối." },
                {
                    title: "Đầu ra",
                    text: "8 từ, viết theo big-endian; các phiên bản ngắn hơn chỉ giữ phần đầu.",
                },
            ],
            security:
                "Chưa có tấn công thực tế nào được biết đến. Tuy nhiên, chỉ cần biết giá trị là có thể tính được giá trị của đầu vào được nối thêm dữ liệu (tấn công mở rộng độ dài, length extension), nên không được xác thực bằng cách đặt một bí mật trước đầu vào — hãy dùng HMAC. SHA-384, SHA-512/224 và SHA-512/256 cắt bỏ phần lớn giá trị nên chống được tấn công này.",
            uses: "Kiểm tra tệp tải xuống, chứng chỉ TLS và ký mã (code signing), Bitcoin (SHA-256 hai lần), các gói phần mềm Linux, định dạng kho lưu trữ mới của Git.",
        },
        sha3: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche (nhóm Keccak)",
            summary:
                "Là Keccak, thuật toán được chọn trong cuộc thi của NIST năm 2012, sau khi được chuẩn hóa. Cấu tạo hoàn toàn khác SHA-2, nên một vấn đề tìm thấy ở SHA-2 sẽ không làm nó lung lay theo.",
            steps: [
                {
                    title: "Đệm",
                    text: "Thêm các bit phân tách (01 với SHA-3, 1111 với SHAKE), rồi một bit 1, các bit 0 và một bit 1 cho đủ một bội số của tốc độ r.",
                },
                {
                    title: "Hấp thụ",
                    text: "Mỗi khối (r bit) được XOR vào phần đầu của trạng thái 1600 bit (5 × 5 làn 64 bit), sau đó hoán vị Keccak-f trộn trạng thái này.",
                },
                {
                    title: "Keccak-f",
                    text: "24 vòng, mỗi vòng năm bước — θ (lan truyền tính chẵn lẻ của các cột), ρ (xoay các làn), π (đổi chỗ các làn), χ (bước phi tuyến duy nhất) và ι (hằng số vòng).",
                },
                {
                    title: "Vắt",
                    text: "Giá trị được đọc từ phần đầu của trạng thái. Nếu cần thêm, trạng thái được trộn lại rồi đọc tiếp — nhờ vậy SHAKE cho ra độ dài tùy theo yêu cầu.",
                },
            ],
            security:
                "Chưa có tấn công thực tế nào được biết đến. Phần sau c của trạng thái không bao giờ lộ ra ngoài, nên tấn công mở rộng độ dài cũng không thực hiện được.",
            uses: "Các tiêu chuẩn hậu lượng tử ML-KEM và ML-DSA (dùng SHAKE và SHA-3), các giao thức và phần cứng mới.",
        },
        keccak: {
            by: "Guido Bertoni · Joan Daemen · Michaël Peeters · Gilles Van Assche (nhóm Keccak)",
            summary: "Keccak nguyên bản như khi được gửi dự thi SHA-3. Nó chỉ khác SHA-3 ở một byte đệm.",
            steps: [
                {
                    title: "Đệm",
                    text: "Không có bit phân tách — chỉ có một bit 1, các bit 0 và một bit 1 (tính theo byte là 0x01 … 0x80). SHA-3 thì bắt đầu bằng 0x06.",
                },
                {
                    title: "Hấp thụ, trộn, vắt",
                    text: "Giống hệt SHA-3 — trạng thái 1600 bit, 24 vòng của hoán vị Keccak-f.",
                },
            ],
            security: "Giống SHA-3. Chưa có tấn công thực tế nào được biết đến.",
            uses: "Ethereum — địa chỉ, mã băm giao dịch và keccak256 của hợp đồng thông minh đều là Keccak-256, không phải SHA3-256. Vì vậy giá trị của hai thuật toán khác nhau.",
        },
        blake2: {
            by: "Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn · Christian Winnerlein",
            summary:
                "Phiên bản nhanh hơn của BLAKE, một ứng viên vào vòng chung kết SHA-3: an toàn ngang SHA-2 và nhanh hơn MD5.",
            steps: [
                {
                    title: "Giá trị khởi tạo",
                    text: "Giá trị khởi tạo của SHA-2, được XOR với một khối tham số (độ dài đầu ra, độ dài khóa, v.v.).",
                },
                {
                    title: "Chia khối",
                    text: "128 byte với BLAKE2b, 64 byte với BLAKE2s. Khối cuối được đệm bằng các bit 0; độ dài không được ghi.",
                },
                {
                    title: "Chuẩn bị",
                    text: "8 từ của trạng thái và 8 từ của giá trị khởi tạo tạo thành một vùng làm việc 16 từ, được XOR với t, số byte đã xử lý, và — ở khối cuối — một dấu cho biết đó là khối cuối.",
                },
                {
                    title: "Trộn",
                    text: "Mỗi vòng chạy hàm G (các phép cộng, xoay và XOR lấy từ mật mã dòng ChaCha) 4 lần trên các cột và 4 lần trên các đường chéo. Các từ của khối được đưa vào theo thứ tự cố định cho từng vòng.",
                },
                {
                    title: "Đầu ra",
                    text: "Hai nửa của vùng làm việc được XOR vào trạng thái; cuối cùng trạng thái được ghi ra theo little-endian.",
                },
            ],
            security:
                "Chưa có tấn công thực tế nào được biết đến. Có chế độ nhận khóa trực tiếp, cho phép dùng làm MAC mà không cần HMAC (ở đây nó vẫn được tính dưới dạng HMAC như các thuật toán khác).",
            uses: "Bên trong hàm băm mật khẩu Argon2, VPN WireGuard (BLAKE2s), hàm băm mặc định của libsodium.",
        },
        blake3: {
            by: "Jack O'Connor · Jean-Philippe Aumasson · Samuel Neves · Zooko Wilcox-O'Hearn",
            summary:
                "BLAKE2s được chuyển thành dạng cây, để đầu vào càng dài thì càng nhiều phần được tính cùng lúc trên nhiều lõi và bằng SIMD.",
            steps: [
                {
                    title: "Đoạn",
                    text: "Đầu vào được cắt thành các đoạn 1 KiB; 16 khối 64 byte của mỗi đoạn được nén lần lượt.",
                },
                {
                    title: "Nén",
                    text: "Hàm nén của BLAKE2s được rút xuống còn 7 vòng, nhận thêm độ dài của khối, số thứ tự của đoạn và các dấu bắt đầu và kết thúc.",
                },
                {
                    title: "Cây",
                    text: "Giá trị của các đoạn (mỗi giá trị 8 từ) được nén từng đôi thành các nút cha, lên dần cho đến khi chỉ còn một.",
                },
                {
                    title: "Đầu ra",
                    text: "Giá trị được đọc từ nút gốc. Đọc tiếp với bộ đếm tăng dần sẽ cho giá trị dài tùy ý (ở đây là 256 bit).",
                },
            ],
            security:
                "Chưa có tấn công thực tế nào được biết đến. Số vòng được rút xuống còn 7, nhưng các tấn công đã biết chỉ đạt tới số vòng ít hơn thế nhiều.",
            uses: "Checksum của OpenZFS, các cache bản dựng như ccache, kiểm tra nhanh các tệp lớn.",
        },
        ripemd: {
            by: "Hans Dobbertin · Antoon Bosselaers · Bart Preneel (dự án RIPE của châu Âu)",
            summary:
                "Một hàm băm do giới học thuật châu Âu thiết kế công khai; nó tách trạng thái thành hai nhánh được trộn riêng.",
            steps: [
                {
                    title: "Đệm",
                    text: "Như MD4 — một bit 1, các bit 0, rồi độ dài ban đầu dưới dạng 64 bit, little-endian.",
                },
                {
                    title: "Hai nhánh",
                    text: "Với mỗi khối, trạng thái được sao chép thành hai nhánh, được trộn song song với các hàm bit, thứ tự các từ và hằng số khác nhau.",
                },
                {
                    title: "Trộn",
                    text: "5 vòng × 16 bước trên mỗi nhánh với RIPEMD-160 và RIPEMD-320, 4 vòng × 16 bước với RIPEMD-256.",
                },
                {
                    title: "Ghép",
                    text: "RIPEMD-160 cộng chéo kết quả của hai nhánh thành trạng thái 5 từ.",
                },
                { title: "Đầu ra", text: "Trạng thái, viết theo little-endian." },
            ],
            security:
                "Chưa có tấn công thực tế nào vào RIPEMD-160 được biết đến. Nhưng với giá trị 160 bit, biên an toàn trước va chạm (khoảng 2⁸⁰ phép tính) là hơi thấp so với tiêu chuẩn hiện nay.",
            uses: "Địa chỉ Bitcoin (SHA-256 của khóa công khai được đưa tiếp qua RIPEMD-160 — HASH160), OpenPGP đời cũ.",
        },
        whirlpool: {
            by: "Vincent Rijmen (đồng thiết kế AES) · Paulo S. L. M. Barreto",
            summary: "Một hàm băm xây dựng trên mật mã khối 512 bit tương tự AES.",
            steps: [
                {
                    title: "Đệm",
                    text: "Một bit 1, các bit 0, rồi độ dài ban đầu dưới dạng 256 bit.",
                },
                { title: "Chia khối", text: "Đầu vào được cắt thành các khối 512 bit." },
                {
                    title: "Mã hóa",
                    text: "Mỗi khối được mã hóa bằng W, một mật mã khối 512 bit, với trạng thái hiện tại làm khóa.",
                },
                {
                    title: "W",
                    text: "10 vòng trên ma trận 8 × 8 byte — thay thế byte, dịch cột, trộn hàng, cộng khóa.",
                },
                {
                    title: "Miyaguchi–Preneel",
                    text: "Bản mã được XOR với khối và trạng thái hiện tại để tạo thành trạng thái mới.",
                },
                { title: "Đầu ra", text: "Trạng thái cuối cùng: 64 byte." },
            ],
            security: "Chưa có tấn công thực tế nào được biết đến.",
            uses: "Dẫn xuất khóa trong VeraCrypt (một trong các lựa chọn), các hệ thống tuân theo tiêu chuẩn ISO/IEC.",
        },
        sm3: {
            by: "Cục Quản lý Mật mã Nhà nước Trung Quốc (OSCCA)",
            summary:
                "Hàm băm trong các tiêu chuẩn mật mã thương mại của Trung Quốc; cùng kích thước với SHA-256 và có cấu tạo khá giống.",
            steps: [
                {
                    title: "Đệm",
                    text: "Như SHA-256 — một bit 1, các bit 0, rồi độ dài ban đầu dưới dạng 64 bit, big-endian.",
                },
                {
                    title: "Mở rộng",
                    text: "16 từ được mở rộng thành 132 từ (68 + 64).",
                },
                {
                    title: "Trộn",
                    text: "Trạng thái gồm 8 từ được trộn qua 64 vòng. 16 vòng đầu và 48 vòng sau dùng hàm bit và hằng số khác nhau.",
                },
                {
                    title: "Ghép",
                    text: "Trạng thái đã trộn được XOR vào trạng thái trước khi xử lý khối (SHA-256 thì cộng).",
                },
                { title: "Đầu ra", text: "8 từ, viết theo big-endian: 32 byte." },
            ],
            security: "Chưa có tấn công thực tế nào được biết đến.",
            uses: "Mật mã thương mại của Trung Quốc như chữ ký SM2 và TLCP, thanh toán và chứng chỉ tại Trung Quốc.",
        },
        crc: {
            by: "W. Wesley Peterson (1961) — nguyên lý của mã kiểm tra dư thừa vòng (CRC)",
            summary:
                "Số dư khi chia đầu vào, được xem như một đa thức nhị phân, cho một đa thức cố định. Độ rộng, đa thức, giá trị khởi tạo, thứ tự bit và XOR cuối tạo thành một mô hình.",
            steps: [
                {
                    title: "Thanh ghi",
                    text: "Một thanh ghi rộng bằng giá trị (16, 32 hoặc 64 bit) được nạp giá trị khởi tạo.",
                },
                {
                    title: "Dịch vào",
                    text: "Các bit của đầu vào được dịch vào từng bit một. Mô hình đảo bit lấy bit thấp nhất của mỗi byte trước.",
                },
                {
                    title: "Chia",
                    text: "Mỗi khi bit bị đẩy ra là 1, đa thức được XOR vào — đây là phép chia nhị phân không nhớ. Trên thực tế, các bảng tính sẵn cho phép xử lý nhiều byte cùng lúc.",
                },
                {
                    title: "Đầu ra",
                    text: "Số dư còn lại, được XOR với giá trị XOR cuối.",
                },
            ],
            security:
                "Hoàn toàn không an toàn: khi biết đa thức, rất dễ tạo ra đầu vào có giá trị bất kỳ theo ý muốn. Bù lại, CRC n bit phát hiện được mọi lỗi nằm gọn trong phạm vi không quá n bit.",
            uses: "Phát hiện lỗi trong truyền thông và lưu trữ.",
        },
        adler32: {
            by: "Mark Adler (zlib)",
            summary: "Một checksum được tạo ra để tính nhanh hơn CRC-32.",
            steps: [
                { title: "Bắt đầu", text: "A bắt đầu từ 1 và B từ 0." },
                {
                    title: "Cộng",
                    text: "Với mỗi byte, cộng byte đó vào A rồi cộng A mới vào B, cả hai đều theo modulo 65521 (số nguyên tố lớn nhất nhỏ hơn 2¹⁶).",
                },
                { title: "Đầu ra", text: "B là 16 bit cao và A là 16 bit thấp: 32 bit." },
            ],
            security:
                "Hoàn toàn không an toàn. Với đầu vào ngắn, các giá trị không phân bố đều, nên nó phát hiện được ít lỗi hơn CRC-32. Bù lại, nó rất nhanh.",
            uses: "Định dạng zlib (giá trị kiểm tra ở cuối luồng), nền tảng cho checksum cuộn (rolling checksum) của rsync.",
        },
        xxhash: {
            by: "Yann Collet (tác giả của LZ4 và Zstandard)",
            summary: "Các hàm băm phi mật mã được tạo ra để chạy gần bằng tốc độ đọc bộ nhớ.",
            steps: [
                {
                    title: "Dải",
                    text: "Đầu vào được cắt thành các dải — 16 byte với XXH32, 32 byte với XXH64, 64 byte với XXH3.",
                },
                {
                    title: "Làn",
                    text: "Mỗi dải được chia thành các làn, mỗi bộ tích lũy một làn; mỗi làn được nhân với một số nguyên tố lớn rồi xoay. Các làn không phải chờ nhau, nên CPU tính chúng cùng lúc.",
                },
                {
                    title: "Ghép",
                    text: "Các bộ tích lũy được xoay rồi cộng lại với nhau, sau đó các byte còn thừa, không đủ một dải, được đưa vào.",
                },
                {
                    title: "Trải đều",
                    text: "Các phép nhân, dịch và XOR trải đều các bit (hiệu ứng tuyết lở, avalanche).",
                },
            ],
            security:
                "Không an toàn về mặt mật mã: có thể cố ý tạo ra các đầu vào có cùng giá trị. Mục tiêu là ít va chạm ngẫu nhiên và tốc độ rất cao.",
            uses: "Kiểm tra khung (frame) trong LZ4 và Zstandard, cơ sở dữ liệu (RocksDB), bảng băm và tìm dữ liệu trùng lặp.",
        },
    },
    notes: {
        sha224: "SHA-256 với giá trị khởi tạo khác, chỉ giữ 224 bit đầu của giá trị.",
        sha256: "Dạng cơ bản của họ — mỗi từ 32 bit, mỗi khối 512 bit, 64 vòng.",
        sha384: "SHA-512 với giá trị khởi tạo khác, chỉ giữ 384 bit đầu của giá trị.",
        sha512: "Mỗi từ 64 bit, mỗi khối 1024 bit, 80 vòng. Trên máy tính 64 bit, nó thường nhanh hơn SHA-256.",
        "sha512-224":
            "SHA-512 được tính từ một giá trị khởi tạo khác, giữ 224 bit đầu. Giá trị khởi tạo được tạo bằng cách băm chuỗi “SHA-512/224”.",
        "sha512-256":
            "Được tạo theo cùng cách, giữ 256 bit đầu. Dài bằng SHA-256, nhưng nhanh hơn trên máy tính 64 bit và chống được tấn công mở rộng độ dài.",
        "sha3-224":
            "Giá trị có cùng độ dài với SHA-224. Với dung lượng 448 bit, tốc độ r của nó lớn nhất trong bốn thuật toán.",
        "sha3-256": "Giá trị có cùng độ dài với SHA-256 — được dùng nhiều nhất trong SHA-3.",
        "sha3-384": "Giá trị có cùng độ dài với SHA-384.",
        "sha3-512":
            "Giá trị có cùng độ dài với SHA-512. Với dung lượng 1024 bit, tốc độ r của nó nhỏ nhất, và đây là thuật toán chậm nhất.",
        shake128: "Đầu ra có độ dài tùy chọn (XOF); ở đây là 256 bit. Dung lượng 256 bit cho độ an toàn 128 bit.",
        shake256: "Ở đây là 512 bit. Dung lượng 512 bit cho độ an toàn 256 bit.",
        keccak224: "Cùng kích thước với SHA3-224; chỉ khác phần đệm.",
        keccak256: "Chính là keccak256 mà Ethereum dùng. Cùng kích thước với SHA3-256; chỉ khác phần đệm.",
        keccak384: "Cùng kích thước với SHA3-384; chỉ khác phần đệm.",
        keccak512: "Cùng kích thước với SHA3-512; chỉ khác phần đệm.",
        blake2b512: "Dành cho máy tính 64 bit — mỗi từ 64 bit, mỗi khối 128 byte, 12 vòng.",
        blake2s256: "Dành cho máy tính 32 bit và thiết bị nhỏ — mỗi từ 32 bit, mỗi khối 64 byte, 10 vòng.",
        ripemd160: "Dạng cơ bản của họ. Hai nhánh được ghép chéo ở cuối thành 160 bit.",
        ripemd256:
            "RIPEMD-128 được làm rộng gấp đôi. Hai nhánh không được ghép ở cuối; thay vào đó chúng hoán đổi một từ sau mỗi vòng. Giá trị dài hơn, nhưng các nhà thiết kế cho biết độ an toàn vẫn bằng RIPEMD-128.",
        ripemd320: "RIPEMD-160 được mở rộng theo cùng cách. Độ an toàn bằng RIPEMD-160.",
        "crc16-arc": "Được dùng trong giao thức truyền thông bisync của IBM và trong các tệp nén ARC và LHA.",
        "crc16-ccitt-false":
            "“CCITT-FALSE” là tên gọi phổ biến; tên trong danh mục CRC là CRC-16/IBM-3740. Thường gặp trong thiết bị nhúng và thiết bị truyền thông.",
        "crc16-modbus": "Kiểm tra lỗi trong Modbus RTU, một giao thức công nghiệp.",
        "crc16-xmodem": "Truyền tệp bằng XMODEM và ZMODEM.",
        crc32: "zip, gzip, PNG, Ethernet. Nói “CRC32” thì thường là chỉ thuật toán này.",
        crc32c: "iSCSI, ext4, Btrfs. CPU Intel tính trực tiếp bằng một lệnh SSE4.2.",
        "crc64-xz": "Giá trị kiểm tra của định dạng xz.",
        xxh32: "4 làn 32 bit, dải 16 byte. Dùng để kiểm tra khung của LZ4.",
        xxh64: "4 làn 64 bit, dải 32 byte; nhanh hơn XXH32 trên máy tính 64 bit. Dùng để kiểm tra khung của Zstandard.",
        "xxh3-64":
            "8 bộ tích lũy 64 bit và một giá trị bí mật (secret) 192 byte, xử lý 64 byte mỗi lần. Rất nhanh với SIMD, và cũng nhanh với đầu vào ngắn.",
        "xxh3-128": "Phiên bản 128 bit của XXH3 — gần như không có va chạm ngẫu nhiên ngay cả giữa hàng tỷ giá trị.",
    },
};
