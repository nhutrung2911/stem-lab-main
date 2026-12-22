export const GRADE_6_INFO = {
  grade: "6",
  title: "Khoa học Tự nhiên & Toán",
  subtitle:
    "Chọn môn học bên dưới để khám phá các bài học và thí nghiệm mô phỏng trực quan dành cho học sinh Lớp 6, xây dựng theo định hướng Chương trình GDPT 2018.",
  curriculumBadge: "Chương trình THCS • Lớp 6",
};

export const GRADE_6_MAIN_SUBJECTS = [
  {
    id: "khtn",
    slug: "khtn",
    name: "Khoa học tự nhiên",
    shortLabel: "KHTN 6",
    description:
      "Thực hành các phép đo cơ bản, khảo sát sự chuyển thể của chất, lực đàn hồi – ma sát, thành phần không khí, tách chất khỏi hỗn hợp và quan sát thế giới tế bào dưới kính hiển vi.",
    subSubjectTags: [
      { id: "vat-ly", label: "Vật lý", badgeClass: "bg-sky-100 text-sky-800" },
      { id: "hoa-hoc", label: "Hóa học", badgeClass: "bg-orange-100 text-orange-800" },
      { id: "sinh-hoc", label: "Sinh học", badgeClass: "bg-emerald-100 text-emerald-800" },
    ],
    highlights: [
      "Các phép đo cơ bản, sự chuyển thể của chất, lực đàn hồi – ma sát và sự chuyển hóa năng lượng",
      "Tìm hiểu tỉ lệ thể tích oxygen trong không khí, hòa tan và tách chất bằng phương pháp lọc – cô cạn",
      "Sử dụng kính lúp, kính hiển vi quang học để quan sát tế bào thực vật, tế bào động vật và nguyên sinh vật",
    ],
    topBarClass: "bg-primary",
    badgeClass: "bg-primary-light text-primary-dark",
    iconWrapClass: "bg-primary-light text-primary",
    bannerClass: "from-emerald-50/95 via-green-50/50 to-surface",
    ctaClass: "bg-primary text-white hover:bg-primary-hover",
  },
  {
    id: "toan",
    slug: "toan",
    name: "Toán học",
    shortLabel: "Toán 6",
    description:
      "Trải nghiệm trực quan về tính đối xứng trục, đối xứng tâm của các hình phẳng và thực hành tính xác suất thực nghiệm qua các phép thử lặp lại.",
    subSubjectTags: [
      { id: "hinh-hoc", label: "Hình học trực quan", badgeClass: "bg-violet-100 text-violet-800" },
      { id: "xac-suat", label: "Xác suất thực nghiệm", badgeClass: "bg-amber-100 text-amber-800" },
    ],
    highlights: [
      "Nhận biết và xác định trục đối xứng của các hình phẳng qua thao tác gấp hình",
      "Kiểm tra tâm đối xứng của hình phẳng qua phép quay 180° quanh một điểm",
      "Thực hiện phép thử ngẫu nhiên, liệt kê kết quả có thể và tính xác suất thực nghiệm",
    ],
    topBarClass: "bg-violet-600",
    badgeClass: "bg-violet-100 text-violet-800",
    iconWrapClass: "bg-violet-100 text-violet-600",
    bannerClass: "from-violet-50/95 via-purple-50/50 to-surface",
    ctaClass: "bg-violet-600 text-white hover:bg-violet-700",
  },
];

export const KHTN_6_BRANCHES = [
  {
    id: "vat-ly",
    name: "Vật lý",
    badgeClass: "bg-sky-100 text-sky-800",
    bannerClass: "from-sky-50/95 via-blue-50/50 to-surface",
    pillActiveClass: "bg-sky-600 text-white border-sky-600",
  },
  {
    id: "hoa-hoc",
    name: "Hóa học",
    badgeClass: "bg-orange-100 text-orange-800",
    bannerClass: "from-orange-50/95 via-amber-50/50 to-surface",
    pillActiveClass: "bg-accent-orange text-white border-accent-orange",
  },
  {
    id: "sinh-hoc",
    name: "Sinh học",
    badgeClass: "bg-primary-light text-primary-dark",
    bannerClass: "from-emerald-50/95 via-green-50/50 to-surface",
    pillActiveClass: "bg-primary text-white border-primary",
  },
];

export const TOAN_6_BRANCHES = [
  {
    id: "hinh-hoc",
    name: "Hình học trực quan",
    badgeClass: "bg-violet-100 text-violet-800",
    bannerClass: "from-violet-50/95 via-purple-50/50 to-surface",
    pillActiveClass: "bg-violet-600 text-white border-violet-600",
  },
  {
    id: "xac-suat",
    name: "Xác suất thực nghiệm",
    badgeClass: "bg-amber-100 text-amber-800",
    bannerClass: "from-amber-50/95 via-yellow-50/50 to-surface",
    pillActiveClass: "bg-amber-600 text-white border-amber-600",
  },
];

export const DIFFICULTY_LEVELS = ["Tất cả", "Cơ bản", "Trung bình", "Nâng cao"];

export const GRADE_6_EXPERIMENTS = [
  // ===== KHTN 6 — VẬT LÝ =====
  {
    id: "khtn6-phep-do",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "measurement",
    title: "Thực hành các phép đo cơ bản",
    description:
      "Lựa chọn dụng cụ có giới hạn đo (GHĐ) và độ chia nhỏ nhất (ĐCNN) phù hợp để thực hành bốn hoạt động đo độc lập: chiều dài, khối lượng, thời gian và nhiệt độ theo đúng quy tắc.",
    textbookRef: "Chương I • Bài 5, 6, 7, 8 (Đo chiều dài, khối lượng, thời gian, nhiệt độ)",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "12 phút",
    activities: [
      {
        id: "do-chieu-dai",
        title: "Hoạt động 1: Đo chiều dài",
        description:
          "Ước lượng chiều dài vật, chọn thước có GHĐ và ĐCNN phù hợp, đặt thước dọc theo vật từ vạch 0 và đặt mắt nhìn theo hướng vuông góc với cạnh thước để đọc kết quả (m, cm, mm).",
      },
      {
        id: "do-khoi-luong",
        title: "Hoạt động 2: Đo khối lượng",
        description:
          "Hiệu chỉnh cân về vạch số 0 (trừ bì nếu cần) trước khi đặt vật lên đĩa cân và đọc giá trị khối lượng theo đơn vị chuẩn (kg, g).",
      },
      {
        id: "do-thoi-gian",
        title: "Hoạt động 3: Đo thời gian",
        description:
          "Thiết lập đồng hồ bấm giây về 00:00, thao tác bắt đầu – dừng đúng thời điểm diễn ra sự kiện và ghi kết quả theo đơn vị giây (s) hoặc phút (min).",
      },
      {
        id: "do-nhiet-do",
        title: "Hoạt động 4: Đo nhiệt độ và phân biệt các loại nhiệt kế",
        description:
          "Dùng nhiệt kế phòng thí nghiệm (nhiệt kế rượu/dầu màu, thang đo khoảng -10 °C đến 110 °C) nhúng bầu nhiệt kế ngập trong chất lỏng mà không chạm đáy cốc; phân biệt với nhiệt kế y tế (chỉ đo từ 35 °C đến 42 °C, có chỗ thắt ngăn cột chất lỏng tự tụt xuống để đo thân nhiệt).",
      },
    ],
    objectives: [
      "Xác định đúng giới hạn đo (GHĐ) và độ chia nhỏ nhất (ĐCNN) trước khi thực hiện phép đo.",
      "Phân biệt mục đích sử dụng của nhiệt kế phòng thí nghiệm và nhiệt kế y tế; không dùng nhiệt kế y tế để đo nhiệt độ nước đun nóng hay nước đá.",
      "Thực hiện đúng thao tác hiệu chỉnh về vạch 0, đặt mắt vuông góc với vạch chia và ghi kết quả kèm đơn vị chuẩn (chiều dài: m, cm, mm; khối lượng: kg, g; thời gian: s; nhiệt độ thông dụng: °C, đơn vị SI: K).",
    ],
    materials: [
      "Thước kẻ chia tới mm (GHĐ 30 cm, ĐCNN 1 mm)",
      "Cân điện tử / cân đồng hồ (đơn vị g, kg)",
      "Đồng hồ bấm giây (ĐCNN 0,01 s)",
      "Nhiệt kế rượu phòng thí nghiệm (-10 °C đến 110 °C) và mô hình đối chiếu nhiệt kế y tế (35 °C – 42 °C)",
      "Cốc nước lạnh, nước ấm và vật mẫu đo kích thước, khối lượng",
    ],
    safetyNote:
      "Tuyệt đối không dùng nhiệt kế y tế để đo nước nóng vì vượt quá giới hạn đo (42 °C) sẽ làm vỡ bầu nhiệt kế. Trong trường học, ưu tiên dùng nhiệt kế rượu màu hoặc nhiệt kế điện tử thay cho nhiệt kế thủy ngân để tránh nguy cơ độc hại khi rơi vỡ.",
  },
  {
    id: "khtn6-chuyen-the",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "phase-change",
    title: "Sự chuyển thể của chất (rắn – lỏng – khí)",
    description:
      "Theo dõi đường biểu diễn nhiệt độ theo thời gian khi đun nóng nước đá đến khi nước sôi, phân biệt quá trình bay hơi ở mọi nhiệt độ với sự sôi ở nhiệt độ xác định và quan sát hiện tượng ngưng tụ.",
    textbookRef: "Chương II • Bài 10 (Các thể của chất và sự chuyển thể)",
    difficulty: "Cơ bản",
    stepsCount: 5,
    duration: "12 phút",
    objectives: [
      "Nêu được đặc điểm cơ bản về hình dạng, khả năng nén và sự sắp xếp hạt ở ba thể rắn, lỏng, khí ở mức độ trực quan.",
      "Quan sát và nhận xét được nhiệt độ của nước đá tinh khiết giữ không đổi ở 0 °C trong suốt thời gian đang nóng chảy và nước sôi ở 100 °C (ở áp suất khí quyển tiêu chuẩn 1 atm).",
      "Phân biệt được sự bay hơi (xảy ra trên mặt thoáng ở mọi nhiệt độ) với sự sôi (xảy ra đồng thời trên mặt thoáng và trong lòng chất lỏng ở nhiệt độ sôi), cũng như quá trình đông đặc và ngưng tụ.",
    ],
    materials: [
      "Cốc thủy tinh chịu nhiệt & lưới tản nhiệt",
      "Nước đá viên làm từ nước cất",
      "Nguồn cấp nhiệt có điều chỉnh công suất",
      "Nhiệt kế phòng thí nghiệm (-10 °C đến 110 °C) gắn trên giá đỡ",
      "Tấm kính lạnh đặt phía trên để quan sát hơi nước ngưng tụ",
    ],
    safetyNote:
      "Khi thực hành thực tế với nguồn nhiệt và nước sôi cần đặt cốc trên lưới tản nhiệt, cố định nhiệt kế trên giá đỡ (không để bầu nhiệt kế chạm đáy cốc) và không chạm tay trực tiếp vào cốc đang nóng.",
  },
  {
    id: "khtn6-luc-nang-luong",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "force-spring",
    title: "Biến dạng lò xo, lực ma sát và chuyển hóa năng lượng",
    description:
      "Thực hiện ba hoạt động thí nghiệm tách biệt: khảo sát độ dãn của lò xo trong giới hạn đàn hồi, đo lực ma sát trên các bề mặt tiếp xúc khác nhau và theo dõi sự chuyển hóa năng lượng khi có ma sát.",
    textbookRef: "Chương VIII (Lực trong đời sống) & Chương IX (Năng lượng)",
    difficulty: "Trung bình",
    stepsCount: 6,
    duration: "15 phút",
    activities: [
      {
        id: "luc-dan-hoi",
        title: "Hoạt động 1: Khảo sát lực đàn hồi và độ biến dạng của lò xo",
        description:
          "Đo chiều dài tự nhiên l₀ của lò xo, treo lần lượt các quả nặng có khối lượng tăng dần để đo chiều dài l và tính độ dãn Δl = l - l₀. Kiểm chứng trong giới hạn đàn hồi, độ dãn của lò xo tỉ lệ thuận với trọng lượng vật treo; nếu treo vượt quá giới hạn đàn hồi, lò xo bị biến dạng dẻo không tự trở về chiều dài ban đầu.",
      },
      {
        id: "luc-ma-sat",
        title: "Hoạt động 2: Khảo sát lực ma sát nghỉ và lực ma sát trượt",
        description:
          "Dùng lực kế kéo khối gỗ theo phương nằm ngang trên mặt kính, mặt gỗ và mặt giấy nhám. Phân biệt lực ma sát nghỉ (giữ vật đứng yên khi lực kéo còn nhỏ) và lực ma sát trượt (đọc số chỉ lực kế khi kéo vật trượt thẳng đều), từ đó nhận xét ảnh hưởng của độ nhám bề mặt và áp lực lên độ lớn lực ma sát.",
      },
      {
        id: "chuyen-hoa-nang-luong",
        title: "Hoạt động 3: Quan sát sự chuyển hóa năng lượng",
        description:
          "Cho khối vật trượt từ mặt phẳng nghiêng xuống các bề mặt ngang có độ nhám khác nhau để quan sát thế năng hấp dẫn chuyển hóa thành động năng, sau đó do lực ma sát cản trở nên động năng giảm dần và chuyển hóa thành nhiệt năng làm ấm bề mặt tiếp xúc.",
      },
    ],
    objectives: [
      "Xác định được độ biến dạng Δl = l - l₀ của lò xo (đơn vị cm, mm), mối quan hệ tỉ lệ giữa lực đàn hồi (đơn vị N) với độ dãn và ý nghĩa của giới hạn đàn hồi.",
      "Phân biệt được lực ma sát nghỉ và lực ma sát trượt; giải thích được sự phụ thuộc của lực ma sát trượt vào tính chất bề mặt tiếp xúc.",
      "Phân biệt khái niệm lực (nguyên nhân làm biến đổi chuyển động hoặc làm biến dạng vật) với năng lượng và nhận diện sự chuyển hóa cơ năng thành nhiệt năng khi có ma sát.",
    ],
    materials: [
      "Lò xo xoắn có chỉ dấu giới hạn đàn hồi, giá treo & thước thẳng chia mm",
      "Lực kế lò xo (GHĐ 5 N, ĐCNN 0,1 N) & bộ quả nặng chuẩn 50 g (≈ 0,5 N)",
      "Khối gỗ hình hộp có móc kéo",
      "Các tấm bề mặt thay thế: kính nhẵn, gỗ phẳng, giấy nhám và máng nghiêng mô phỏng",
    ],
    safetyNote:
      "Không treo quả nặng vượt quá giới hạn đàn hồi hoặc giới hạn đo của lực kế để tránh làm hỏng lò xo và tuột quả nặng rơi vào tay chân.",
  },

  // ===== KHTN 6 — HÓA HỌC =====
  {
    id: "khtn6-oxygen-khong-khi",
    subjectId: "khtn",
    branchId: "hoa-hoc",
    illustration: "oxygen-air",
    title: "Tìm hiểu tỉ lệ thể tích oxygen trong không khí",
    description:
      "Mô phỏng thí nghiệm đốt cháy chất trong ống thủy tinh chia vạch úp trên chậu dung dịch kiềm loãng để ước lượng gần đúng tỉ lệ thể tích oxygen trong không khí và phân tích các yếu tố gây sai lệch thực nghiệm.",
    textbookRef: "Chương II • Bài 11 (Oxygen. Không khí)",
    difficulty: "Trung bình",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Quan sát hiện tượng ngọn lửa tắt dần khi lượng oxygen giảm và mực chất lỏng dâng lên chiếm xấp xỉ 1/5 thể tích phần không khí trong ống sau khi hệ nguội về nhiệt độ ban đầu.",
      "Hiểu rằng không khí khô ngoài tự nhiên chứa khoảng 21% thể tích oxygen (~78% nitrogen và ~1% các khí khác), nhưng thí nghiệm đốt nến úp ống chỉ cho kết quả minh họa gần đúng.",
      "Giải thích được các nguyên nhân gây sai số trong thí nghiệm đốt nến: nến cháy sinh ra khí CO₂ (cần dung dịch kiềm hấp thụ bớt), nến tắt trước khi oxygen cạn hết hoàn toàn, và sự giãn nở – co lại của không khí do thay đổi nhiệt độ và áp suất.",
    ],
    materials: [
      "Chậu thủy tinh chứa dung dịch kiềm loãng pha màu chỉ thị (giúp hấp thụ khí CO₂ sinh ra)",
      "Đế nổi gắn nến nhỏ & dụng cụ mồi lửa an toàn",
      "Ống hình trụ thủy tinh chịu nhiệt chia 5 phần thể tích bằng nhau có nắp kín",
    ],
    safetyNote:
      "Giới hạn mô phỏng & an toàn: Kết quả mực nước dâng trong thí nghiệm đốt nến chỉ mang tính ước lượng định tính (~1/5 thể tích), không dùng để khẳng định phép đo chính xác 21,0%. Khi thao tác thực tế cần cẩn thận với ngọn lửa và dung dịch kiềm loãng.",
  },
  {
    id: "khtn6-hoa-tan-tach-chat",
    subjectId: "khtn",
    branchId: "hoa-hoc",
    illustration: "separation",
    title: "Hòa tan chất rắn & tách chất khỏi hỗn hợp",
    description:
      "Thực hành phân biệt hỗn hợp đồng nhất – không đồng nhất và tách riêng cát cùng muối ăn ra khỏi hỗn hợp bằng quy trình hòa tan, lọc qua giấy lọc và cô cạn dung dịch.",
    textbookRef: "Chương IV • Bài 16 (Hỗn hợp các chất), Bài 17 (Tách chất khỏi hỗn hợp)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Phân biệt được chất tan (muối ăn tạo dung dịch đồng nhất với nước) và chất không tan (cát tạo hỗn hợp không đồng nhất).",
      "Lựa chọn và thực hiện đúng kỹ thuật lọc (rót dọc theo đũa thủy tinh vào phễu lót giấy lọc) để tách chất rắn không tan ra khỏi chất lỏng.",
      "Thực hiện cô cạn nước lọc trong bát sứ để thu hồi muối ăn kết tinh (dựa vào tính chất nước bay hơi còn muối ăn không bay hơi ở nhiệt độ đun cô cạn).",
    ],
    materials: [
      "Hỗn hợp muối ăn và cát sạch",
      "Cốc thủy tinh, nước cất & đũa thủy tinh khuấy",
      "Phễu lọc, giấy lọc & bình hứng dịch lọc",
      "Bát sứ, kiềng đun có lưới tản nhiệt, đèn cồn & kẹp gắp bát sứ",
    ],
    safetyNote:
      "Khi cô cạn cần khuấy đều lúc gần cạn để tránh muối nổ bắn hạt nóng ra ngoài; ngừng đun ngay khi muối vừa kết tinh ẩm và dùng kẹp gắp chuyên dụng, tuyệt đối không chạm tay vào bát sứ đang nóng.",
  },

  // ===== KHTN 6 — SINH HỌC =====
  {
    id: "khtn6-kinh-hien-vi",
    subjectId: "khtn",
    branchId: "sinh-hoc",
    illustration: "microscope",
    title: "Phân biệt và sử dụng kính lúp, kính hiển vi quang học",
    description:
      "Thực hành hai hoạt động riêng biệt để phân biệt phạm vi phóng đại, đối tượng quan sát và quy trình thao tác chuẩn của kính lúp cầm tay so với kính hiển vi quang học.",
    textbookRef: "Chương I • Bài 3 (Sử dụng kính lúp), Bài 4 (Sử dụng kính hiển vi quang học)",
    difficulty: "Cơ bản",
    stepsCount: 5,
    duration: "12 phút",
    activities: [
      {
        id: "su-dung-kinh-lup",
        title: "Hoạt động 1: Quan sát mẫu vật kích thước nhỏ bằng kính lúp cầm tay",
        description:
          "Sử dụng kính lúp cầm tay (độ phóng đại khoảng 3x – 20x) để quan sát hình thái ngoài của gân lá cây hoặc côn trùng nhỏ: đặt mặt kính gần mẫu vật, mắt nhìn vào mặt kính rồi từ từ dịch chuyển kính ra xa mẫu vật cho đến khi nhìn thấy ảnh rõ nét.",
      },
      {
        id: "su-dung-kinh-hien-vi",
        title: "Hoạt động 2: Vận hành kính hiển vi quang học quan sát tiêu bản",
        description:
          "Cố định tiêu bản trên bàn kính bằng kẹp giữ, điều chỉnh đèn chiếu sáng, luôn chọn vật kính có độ phóng đại nhỏ nhất (4x hoặc 10x) trước, vặn ốc sơ cấp đưa vật kính đến vị trí gần tiêu bản (quan sát từ bên ngoài để không chạm vỡ lamen) rồi nâng dần để tìm ảnh, sau đó mới chuyển vật kính lớn hơn và tinh chỉnh độ nét bằng ốc vi cấp.",
      },
    ],
    objectives: [
      "Phân biệt rõ chức năng và cách thao tác của kính lúp (quan sát bề mặt vật nhỏ bằng cách thay đổi khoảng cách kính – vật) với kính hiển vi quang học (quan sát cấu trúc hiển vi như tế bào qua hệ thống thị kính – vật kính và ốc điều chỉnh).",
      "Tính được độ phóng đại của kính hiển vi quang học bằng tích độ phóng đại của thị kính với độ phóng đại của vật kính đang sử dụng (ví dụ: thị kính 10x × vật kính 40x = 400x).",
      "Thực hiện đúng trình tự chiếu sáng, chọn vật kính nhỏ trước và lấy nét bằng ốc sơ cấp – ốc vi cấp an toàn cho tiêu bản.",
    ],
    materials: [
      "Kính lúp cầm tay (5x – 10x) & mẫu lá cây có gân lá rõ",
      "Kính hiển vi quang học có đèn chiếu sáng tích hợp (thị kính 10x; vật kính 4x, 10x, 40x)",
      "Tiêu bản hiển vi cố định mẫu để thực hành lấy nét",
      "Giấy lau kính chuyên dụng",
    ],
    safetyNote:
      "Nếu dùng kính hiển vi có gương phản chiếu ánh sáng tự nhiên, tuyệt đối không hướng gương phản chiếu trực tiếp ánh nắng Mặt Trời chói vào mắt vì có thể gây tổn thương võng mạc. Khi vặn ốc sơ cấp hạ vật kính phải nhìn từ bên cạnh để tránh làm vỡ lamen.",
  },
  {
    id: "khtn6-quan-sat-te-bao",
    subjectId: "khtn",
    branchId: "sinh-hoc",
    illustration: "cells",
    title: "Quan sát tế bào biểu bì thực vật và tế bào động vật",
    description:
      "Thực hiện hai quy trình tiêu bản riêng biệt: làm tiêu bản tạm thời tế bào biểu bì vảy hành tây nhuộm dung dịch iodine loãng và quan sát tiêu bản cố định tế bào niêm mạc miệng nhuộm xanh methylene để đối chiếu cấu tạo tế bào thực vật với tế bào động vật.",
    textbookRef: "Chương I & Tế bào • Thực hành quan sát tế bào thực vật, động vật",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    activities: [
      {
        id: "te-bao-thuc-vat",
        title: "Hoạt động 1: Làm tiêu bản và quan sát tế bào biểu bì vảy hành tây",
        description:
          "Dùng kim mũi mác và panh bóc lớp biểu bì mỏng trong suốt ở vảy hành tây, trải phẳng trên giọt nước cất ở lam kính, đậy lamen nghiêng 45° tránh bọt khí, nhỏ dung dịch iodine (lugol) loãng thấm qua tiêu bản để quan sát thành tế bào hình đa giác, màng tế bào, tế bào chất và nhân (lưu ý tế bào biểu bì vảy hành không chứa lục lạp).",
      },
      {
        id: "te-bao-dong-vat",
        title: "Hoạt động 2: Quan sát tiêu bản tế bào động vật và so sánh",
        description:
          "Quan sát tiêu bản mẫu tế bào niêm mạc miệng (hoặc tế bào biểu bì da ếch) đã nhuộm dung dịch xanh methylene ở vật kính 10x và 40x để nhận diện màng tế bào, tế bào chất, nhân tế bào và đối chiếu sự vắng mặt của thành tế bào so với tế bào thực vật.",
      },
    ],
    objectives: [
      "Thực hiện đúng các bước làm tiêu bản hiển vi tạm thời (tách lớp biểu bì thật mỏng không bị gập, đậy lamen không tạo bọt khí và nhuộm màu phù hợp với từng loại mẫu).",
      "Nhận diện được ba thành phần chính ở cả hai loại tế bào dưới kính hiển vi quang học (màng tế bào, tế bào chất, nhân tế bào) và thành tế bào đặc trưng của tế bào thực vật.",
      "So sánh được hình dạng có góc cạnh ổn định của tế bào biểu bì vảy hành (nhờ có thành tế bào) với hình dạng mềm, không góc cạnh của tế bào động vật.",
    ],
    materials: [
      "Củ hành tây tươi, kim mũi mác, panh (kẹp) & dao tách mẫu an toàn",
      "Tiêu bản cố định tế bào niêm mạc miệng (hoặc biểu bì da ếch)",
      "Lam kính, lamen, ống nhỏ giọt, nước cất & giấy thấm",
      "Dung dịch iodine loãng (nhuộm biểu bì hành) & dung dịch xanh methylene (nhuộm tế bào động vật)",
      "Kính hiển vi quang học (vật kính 10x, 40x)",
    ],
    safetyNote:
      "Thận trọng khi thao tác với kim mũi mác, dao tách mẫu và lamen thủy tinh mỏng dễ vỡ. Vì lý do vệ sinh an toàn sinh học học đường, sử dụng tiêu bản tế bào niêm mạc miệng cố định chuẩn bị sẵn thay vì dùng chung dụng cụ lấy mẫu tươi.",
  },
  {
    id: "khtn6-vi-khuan-nguyen-sinh",
    subjectId: "khtn",
    branchId: "sinh-hoc",
    illustration: "microbes",
    title: "Quan sát nguyên sinh vật và hình dạng vi khuẩn sữa chua",
    description:
      "Tách biệt hai hoạt động quan sát theo đúng mục đích và giới hạn phóng đại: quan sát trực tiếp nguyên sinh vật sống chuyển động trong giọt nước ao hồ và quan sát tiêu bản nhuộm vi khuẩn lactic ở độ phóng đại cao.",
    textbookRef: "KHTN 6 • Thực hành quan sát vi khuẩn và nguyên sinh vật",
    difficulty: "Nâng cao",
    stepsCount: 5,
    duration: "15 phút",
    activities: [
      {
        id: "quan-sat-nguyen-sinh-vat",
        title: "Hoạt động 1: Quan sát nguyên sinh vật sống trong nước ao hồ / nước ngâm cỏ khô",
        description:
          "Nhỏ một giọt nước lấy từ tầng mặt ao hồ (hoặc nước ngâm rơm, cỏ khô) lên lam kính, có thể đặt vài sợi bông mỏng để hạn chế tốc độ bơi, đậy lamen và quan sát ở vật kính 10x – 40x để nhận diện hình dạng, cơ quan di chuyển (roi bơi, lông bơi) của trùng giày, trùng roi xanh.",
      },
      {
        id: "quan-sat-vi-khuan",
        title: "Hoạt động 2: Quan sát hình dạng vi khuẩn lactic trên tiêu bản nhuộm",
        description:
          "Pha loãng mẫu sữa chua với nước cất, dàn mỏng, cố định và nhuộm xanh methylene để quan sát ở độ phóng đại lớn (400x – 1000x): nhận diện hình que (trực khuẩn Lactobacillus) và chuỗi hình cầu (liên cầu khuẩn Streptococcus thermophilus), đồng thời hiểu giới hạn rằng kính hiển vi quang học phổ thông không thể quan sát rõ cấu trúc bên trong tế bào vi khuẩn.",
      },
    ],
    objectives: [
      "Phân biệt được kích thước và mức độ quan sát dưới kính hiển vi quang học giữa nguyên sinh vật (sinh vật nhân thực đơn bào, kích thước vài chục – vài trăm μm, quan sát rõ ở 100x – 400x) và vi khuẩn (nhân sơ, kích thước rất nhỏ chỉ khoảng 1–5 μm, cần nhuộm màu và độ phóng đại cao mới thấy hình dạng ngoài).",
      "Mô tả được hình dạng và kiểu di chuyển đặc trưng của trùng giày, trùng roi trong mẫu nước tự nhiên.",
      "Nhận diện được hình que và hình cầu của vi khuẩn lactic lên men sữa chua và nêu được vai trò của vi khuẩn có lợi, nguyên sinh vật trong tự nhiên – đời sống.",
    ],
    materials: [
      "Mẫu nước tầng mặt ao hồ / bình nước ngâm cỏ khô & vài sợi bông sạch",
      "Mẫu sữa chua pha loãng & tiêu bản nhuộm vi khuẩn lactic đối chiếu",
      "Lam kính, lamen, ống nhỏ giọt, nước cất & dung dịch xanh methylene",
      "Kính hiển vi quang học (thị kính 10x; vật kính 10x, 40x và chế độ mô phỏng vật kính dầu 100x)",
    ],
    safetyNote:
      "Nước ao hồ tự nhiên có thể chứa mầm bệnh: mang găng tay khi thao tác thực tế, không để mẫu nước tiếp xúc với mắt, miệng hoặc vết thương hở và rửa tay bằng xà phòng sau buổi thực hành.",
  },

  // ===== TOÁN 6 =====
  {
    id: "toan6-tinh-doi-xung",
    subjectId: "toan",
    branchId: "hinh-hoc",
    illustration: "symmetry",
    title: "Khám phá trục đối xứng và tâm đối xứng của hình phẳng",
    description:
      "Thao tác gấp đôi hình theo đường thẳng để kiểm tra trục đối xứng và quay hình một góc 180° quanh một điểm để kiểm tra tâm đối xứng trên các hình phẳng cơ bản.",
    textbookRef: "HK1 • Chương V • Bài 21 (Hình có trục đối xứng), Bài 22 (Hình có tâm đối xứng)",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "10 phút",
    objectives: [
      "Xác định đúng số trục đối xứng của các hình phẳng quen thuộc: hình chữ nhật không phải hình vuông (2 trục), tam giác đều (3 trục), hình vuông (4 trục) và hình tròn (vô số trục đối xứng đi qua tâm).",
      "Kiểm tra tâm đối xứng bằng phép quay 180° quanh điểm tâm sao cho hình thu được chồng khít với chính hình ban đầu.",
      "Phân biệt được các trường hợp dễ nhầm lẫn: hình vừa có trục vừa có tâm đối xứng (hình vuông, hình chữ nhật, hình thoi, lục giác đều, hình tròn), hình có trục đối xứng nhưng không có tâm đối xứng (tam giác đều, hình thang cân) và hình có tâm đối xứng nhưng không có trục đối xứng (hình bình hành tổng quát).",
    ],
    materials: [
      "Bảng lưới hình học tương tác",
      "Bộ mẫu hình phẳng: tam giác đều, hình vuông, hình chữ nhật, hình bình hành, hình thoi, hình thang cân, lục giác đều, hình tròn",
      "Công cụ kẻ đường gấp đôi & công cụ xoay góc 180° quanh tâm chọn trước",
    ],
  },
  {
    id: "toan6-xac-suat-thuc-nghiem",
    subjectId: "toan",
    branchId: "xac-suat",
    illustration: "probability",
    title: "Phép thử nghiệm, sự kiện và xác suất thực nghiệm",
    description:
      "Thực hiện lặp lại phép thử tung đồng xu hoặc gieo xúc xắc cân đối, đồng chất để ghi bảng kiểm đếm và tính xác suất thực nghiệm của một sự kiện theo số lần thử.",
    textbookRef: "HK2 • Chương IX • Bài 42 (Kết quả có thể và sự kiện), Bài 43 (Xác suất thực nghiệm)",
    difficulty: "Trung bình",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Liệt kê được đầy đủ tập hợp các kết quả có thể xảy ra của phép thử tung đồng xu (S, N) hoặc gieo xúc xắc 6 mặt (1, 2, 3, 4, 5, 6) và nhận biết sự kiện có xảy ra hay không.",
      "Tính đúng xác suất thực nghiệm của sự kiện A sau N lần thử theo tỉ số k/N (trong đó k là số lần sự kiện A xảy ra trong N lần thực hiện phép thử), biểu diễn dưới dạng phân số, số thập phân hoặc tỉ số phần trăm.",
      "Quan sát được rằng xác suất thực nghiệm phụ thuộc vào từng đợt thử ngẫu nhiên nhưng có xu hướng dao động ổn định quanh một giá trị đặc trưng khi số lần thử N tăng lên đủ lớn (ví dụ gần 0,5 khi tung đồng xu cân đối, đồng chất).",
    ],
    materials: [
      "Đồng xu cân đối, đồng chất mô phỏng",
      "Xúc xắc 6 mặt cân đối, đồng chất",
      "Bộ chọn số lần thử (10, 50, 200, 1000 lần), bảng kiểm đếm tần số & biểu đồ xác suất thực nghiệm",
    ],
  },
];

export function getGrade6SubjectBySlug(slug) {
  return GRADE_6_MAIN_SUBJECTS.find((s) => s.slug === slug) || null;
}

export function getGrade6BranchesBySubject(subjectId) {
  if (subjectId === "khtn") return KHTN_6_BRANCHES;
  if (subjectId === "toan") return TOAN_6_BRANCHES;
  return [];
}

export function getGrade6ExperimentsBySubject(subjectId) {
  return GRADE_6_EXPERIMENTS.filter((e) => e.subjectId === subjectId);
}
