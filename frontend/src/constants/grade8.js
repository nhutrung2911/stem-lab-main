export const GRADE_8_INFO = {
  grade: "8",
  title: "Khoa học Tự nhiên, Công nghệ & Toán",
  subtitle:
    "Chọn môn học bên dưới để khám phá các bài học và thí nghiệm mô phỏng trực quan dành cho học sinh Lớp 8, bám sát chương trình SGK Kết nối tri thức.",
  curriculumBadge: "Chương trình THCS • Lớp 8",
};

export const GRADE_8_MAIN_SUBJECTS = [
  {
    id: "khtn",
    slug: "khtn",
    name: "Khoa học tự nhiên",
    shortLabel: "KHTN 8",
    description:
      "Thực hành các thí nghiệm áp suất, lực đẩy Archimedes, đòn bẩy, mạch điện, truyền nhiệt cùng phản ứng hóa học, nồng độ và thang pH.",
    subSubjectTags: [
      { id: "vat-ly", label: "Vật lý", badgeClass: "bg-sky-100 text-sky-800" },
      { id: "hoa-hoc", label: "Hóa học", badgeClass: "bg-orange-100 text-orange-800" },
    ],
    highlights: [
      "Khối lượng riêng, áp suất chất lỏng, Archimedes, đòn bẩy & truyền nhiệt",
      "Lắp mạch điện đơn giản, đo cường độ dòng điện (ampe kế) & hiệu điện thế",
      "Bảo toàn khối lượng, pha dung dịch, tốc độ phản ứng & Acid–Base–pH–Muối",
    ],
    topBarClass: "bg-primary",
    badgeClass: "bg-primary-light text-primary-dark",
    iconWrapClass: "bg-primary-light text-primary",
    bannerClass: "from-emerald-50/95 via-green-50/50 to-surface",
    ctaClass: "bg-primary text-white hover:bg-primary-hover",
  },
  {
    id: "cong-nghe",
    slug: "cong-nghe",
    name: "Công nghệ",
    shortLabel: "Công nghệ 8",
    description:
      "Khám phá nguyên lý vẽ kỹ thuật với hình chiếu vuông góc và mô phỏng cơ cấu truyền – biến đổi chuyển động trong cơ khí.",
    subSubjectTags: [
      { id: "ve-ky-thuat", label: "Vẽ kỹ thuật", badgeClass: "bg-amber-100 text-amber-800" },
      { id: "co-khi", label: "Cơ khí", badgeClass: "bg-teal-100 text-teal-800" },
    ],
    highlights: [
      "Hình chiếu vuông góc: chiếu đứng, chiếu bằng, chiếu cạnh (Chương I • Bài 2)",
      "Đọc hiểu bản vẽ chi tiết và bản vẽ lắp (Chương I • Bài 3–4)",
      "Truyền động đai, bánh răng và tay quay – con trượt (Chương II • Bài 7)",
    ],
    topBarClass: "bg-accent-orange",
    badgeClass: "bg-orange-100 text-orange-800",
    iconWrapClass: "bg-orange-100 text-orange-600",
    bannerClass: "from-orange-50/95 via-amber-50/50 to-surface",
    ctaClass: "bg-accent-orange text-white hover:bg-orange-600",
  },
  {
    id: "toan",
    slug: "toan",
    name: "Toán học",
    shortLabel: "Toán 8",
    description:
      "Khảo sát đồ thị hàm số bậc nhất y = ax + b và vận dụng định lí Thalès, Pythagore, tam giác đồng dạng vào đo đạc thực tế.",
    subSubjectTags: [
      { id: "dai-so", label: "Hàm số & Đồ thị", badgeClass: "bg-violet-100 text-violet-800" },
      { id: "hinh-hoc", label: "Thalès & Đồng dạng", badgeClass: "bg-sky-100 text-sky-800" },
    ],
    highlights: [
      "Định lí Thalès, đường trung bình & tính chất phân giác (HK1 • Chương IV)",
      "Hàm số bậc nhất y = ax + b và hệ số góc đường thẳng (HK2 • Chương VII)",
      "Định lí Pythagore & tam giác đồng dạng đo chiều cao, khoảng cách (Chương IX)",
    ],
    topBarClass: "bg-violet-600",
    badgeClass: "bg-violet-100 text-violet-800",
    iconWrapClass: "bg-violet-100 text-violet-600",
    bannerClass: "from-violet-50/95 via-purple-50/50 to-surface",
    ctaClass: "bg-violet-600 text-white hover:bg-violet-700",
  },
];

export const KHTN_8_BRANCHES = [
  {
    id: "vat-ly",
    name: "Vật lý",
    badgeClass: "bg-sky-100 text-sky-800",
    bannerClass: "from-sky-50/95 via-blue-50/50 to-surface",
  },
  {
    id: "hoa-hoc",
    name: "Hóa học",
    badgeClass: "bg-orange-100 text-orange-800",
    bannerClass: "from-orange-50/95 via-amber-50/50 to-surface",
  },
];

export const CONG_NGHE_8_BRANCHES = [
  {
    id: "co-khi",
    name: "Cơ khí",
    badgeClass: "bg-teal-100 text-teal-800",
    bannerClass: "from-teal-50/95 via-emerald-50/50 to-surface",
  },
  {
    id: "ve-ky-thuat",
    name: "Vẽ kỹ thuật",
    badgeClass: "bg-amber-100 text-amber-800",
    bannerClass: "from-amber-50/95 via-orange-50/50 to-surface",
  },
];

export const TOAN_8_BRANCHES = [
  {
    id: "dai-so",
    name: "Hàm số & Đồ thị",
    badgeClass: "bg-violet-100 text-violet-800",
    bannerClass: "from-violet-50/95 via-purple-50/50 to-surface",
  },
  {
    id: "hinh-hoc",
    name: "Hình học",
    badgeClass: "bg-sky-100 text-sky-800",
    bannerClass: "from-sky-50/95 via-indigo-50/50 to-surface",
  },
];

export const GRADE_8_EXPERIMENTS = [
  // ===== KHTN 8 — VẬT LÝ =====
  {
    id: "khtn8-ap-suat-archimedes",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "archimedes",
    title: "Khối lượng riêng, áp suất chất lỏng & lực đẩy Archimedes",
    description:
      "Thả các khối vật liệu khác nhau vào chất lỏng để đo khối lượng riêng, áp suất theo độ sâu và kiểm chứng lực đẩy Archimedes.",
    textbookRef: "Chương 3 • Bài 13–14 (Khối lượng riêng), Bài 15–16 (Áp suất), Bài 17 (Lực đẩy Archimedes)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Xác định khối lượng riêng của vật rắn bằng cân và bình chia độ.",
      "Khảo sát sự phụ thuộc của áp suất chất lỏng vào độ sâu và trọng lượng riêng.",
      "Kiểm chứng độ lớn lực đẩy Archimedes bằng trọng lượng phần chất lỏng bị chiếm chỗ.",
    ],
    materials: ["Lực kế & bình tràn", "Các khối nhôm, đồng, gỗ", "Bể nước, dầu & cảm biến áp suất"],
  },
  {
    id: "khtn8-moment-don-bay",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "lever-moment",
    title: "Moment lực và nguyên lý đòn bẩy",
    description:
      "Treo các quả nặng ở những khoảng cách khác nhau so với điểm tựa để khám phá điều kiện cân bằng và lợi ích về lực của đòn bẩy.",
    textbookRef: "Chương 4 • Bài 18 (Tác dụng làm quay của lực. Moment lực), Bài 19 (Đòn bẩy và ứng dụng)",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Hiểu tác dụng làm quay của lực phụ thuộc vào độ lớn lực và cánh tay đòn.",
      "Thiết lập trạng thái cân bằng đòn bẩy với nhiều tổ hợp quả nặng khác nhau.",
      "Nhận diện ứng dụng của đòn bẩy trong đời sống (kìm, kéo, bập bênh, xe cút kít).",
    ],
    materials: ["Thanh đòn bẩy chia vạch", "Giá đỡ điểm tựa", "Bộ quả nặng 50g, 100g, 200g"],
  },
  {
    id: "khtn8-mach-dien-don-gian",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "simple-circuit",
    title: "Mạch điện đơn giản & đo cường độ dòng điện, hiệu điện thế",
    description:
      "Lắp ráp nguồn điện, công tắc, bóng đèn, ampe kế và vôn kế đúng cực để đo cường độ dòng điện và hiệu điện thế.",
    textbookRef: "Chương 5 • Bài 21–22 (Mạch điện đơn giản), Bài 24–25 (Thực hành đo I bằng ampe kế và U bằng vôn kế)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Mắc đúng sơ đồ mạch điện kín gồm nguồn pin, khóa K và bóng đèn.",
      "Sử dụng ampe kế mắc nối tiếp để đo cường độ dòng điện (A).",
      "Sử dụng vôn kế mắc song song để đo hiệu điện thế hai đầu bóng đèn (V).",
    ],
    materials: ["Nguồn pin 1.5V – 6V", "Bóng đèn & công tắc", "Ampe kế & Vôn kế", "Dây nối màu đỏ/đen"],
  },
  {
    id: "khtn8-truyen-nhiet-no-vi-nhiet",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "thermal-expansion",
    title: "Sự truyền nhiệt và sự nở vì nhiệt của kim loại",
    description:
      "Đun nóng các thanh nhôm, đồng, sắt để so sánh độ dãn nở vì nhiệt và quan sát dẫn nhiệt, đối lưu, bức xạ nhiệt.",
    textbookRef: "Chương 6 • Bài 26–27 (Năng lượng nhiệt, Joulemeter), Bài 28 (Truyền nhiệt), Bài 29 (Nở vì nhiệt)",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "So sánh mức độ nở vì nhiệt khác nhau giữa nhôm, đồng và sắt.",
      "Phân biệt ba hình thức truyền nhiệt: dẫn nhiệt, đối lưu và bức xạ nhiệt.",
      "Giải thích các ứng dụng thực tế như khe hở đường ray và băng kép nhiệt.",
    ],
    materials: ["Thanh nhôm, đồng, sắt", "Đèn cồn & đồng hồ đo độ giãn", "Bình đối lưu & nhiệt kế"],
  },

  // ===== KHTN 8 — HÓA HỌC =====
  {
    id: "khtn8-bao-toan-khoi-luong",
    subjectId: "khtn",
    branchId: "hoa-hoc",
    illustration: "mass-conservation",
    title: "Định luật bảo toàn khối lượng & phản ứng hóa học",
    description:
      "Thực hiện phản ứng kết tủa trên cân điện tử để kiểm chứng tổng khối lượng các chất trước và sau phản ứng luôn không đổi.",
    textbookRef: "Chương 1 • Bài 2 (Phản ứng hóa học), Bài 5 (Định luật bảo toàn khối lượng và phương trình hóa học)",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Nhận biết dấu hiệu xảy ra phản ứng hóa học (kết tủa, đổi màu, sủi bọt khí).",
      "Kiểm chứng định luật bảo toàn khối lượng qua số chỉ trên cân điện tử.",
      "Cân bằng phương trình hóa học dựa trên bảo toàn số nguyên tử.",
    ],
    materials: ["Cân điện tử độ chính xác 0.01g", "Dung dịch BaCl2 và Na2SO4", "Cốc thủy tinh & ống nhỏ giọt"],
  },
  {
    id: "khtn8-dung-dich-toc-do",
    subjectId: "khtn",
    branchId: "hoa-hoc",
    illustration: "solution-rate",
    title: "Pha chế dung dịch theo nồng độ & tốc độ phản ứng",
    description:
      "Tính toán lượng chất tan để pha dung dịch đúng nồng độ C%, CM và khảo sát ảnh hưởng của nhiệt độ, diện tích tiếp xúc, xúc tác.",
    textbookRef: "Chương 1 • Bài 4 (Dung dịch và nồng độ), Bài 7 (Tốc độ phản ứng và chất xúc tác)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Pha chế chính xác dung dịch muối ăn / CuSO4 theo nồng độ phần trăm và nồng độ mol.",
      "So sánh tốc độ phản ứng khi thay đổi nồng độ, nhiệt độ và kích thước hạt chất rắn.",
      "Quan sát vai trò của chất xúc tác MnO2 trong phản ứng phân hủy H2O2.",
    ],
    materials: ["Cân, bình định mức & ống đong", "Muối ăn, CaCO3 dạng viên/bột", "H2O2 & bột xúc tác MnO2"],
  },
  {
    id: "khtn8-acid-base-ph",
    subjectId: "khtn",
    branchId: "hoa-hoc",
    illustration: "ph-scale",
    title: "Acid – Base – Thang pH – Oxide và Muối",
    description:
      "Thử giấy quỳ tím, giấy chỉ thị pH với các dung dịch quen thuộc và quan sát phản ứng trung hòa giữa acid và base.",
    textbookRef: "Chương 2 • Bài 8 (Acid), Bài 9 (Base – thang pH), Bài 10 (Oxide), Bài 11 (Muối)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Xác định môi trường acid (pH < 7), trung tính (pH = 7) và base (pH > 7) bằng thang màu pH.",
      "Quan sát sự thay đổi màu của quỳ tím và phenolphthalein trong phản ứng trung hòa.",
      "Phân loại oxide, acid, base và muối dựa trên tính chất hóa học đặc trưng.",
    ],
    materials: ["Bộ ống nghiệm dung dịch mẫu", "Giấy quỳ tím & thang đo pH 1–14", "Phenolphthalein & dung dịch HCl, NaOH"],
  },

  // ===== CÔNG NGHỆ 8 =====
  {
    id: "cn8-truyen-bien-doi-chuyen-dong",
    subjectId: "cong-nghe",
    branchId: "co-khi",
    illustration: "gear-mechanism",
    title: "Truyền và biến đổi chuyển động cơ khí",
    description:
      "Lắp ghép bộ truyền động đai, bánh răng ăn khớp và cơ cấu tay quay – con trượt để quan sát tỉ số truyền và chiều quay.",
    textbookRef: "Chương II (Cơ khí) • Bài 7 (Truyền và biến đổi chuyển động: đai, bánh răng, tay quay – con trượt)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Hiểu nguyên lý hoạt động và tính tỉ số truyền của bộ truyền động đai và bánh răng.",
      "Quan sát sự biến đổi chuyển động quay thành chuyển động tịnh tiến ở cơ cấu tay quay – con trượt.",
      "Nhận diện ứng dụng các cơ cấu trong xe đạp, đồng hồ và động cơ đốt trong.",
    ],
    materials: ["Bánh răng nhiều cỡ (Z1, Z2)", "Bánh đai & dây đai", "Cơ cấu tay quay – thanh truyền – con trượt"],
  },
  {
    id: "cn8-hinh-chieu-vuong-goc",
    subjectId: "cong-nghe",
    branchId: "ve-ky-thuat",
    illustration: "orthographic-view",
    title: "Hình chiếu vuông góc và bản vẽ kỹ thuật",
    description:
      "Xoay vật thể 3D theo 3 hướng chiếu để dựng hình chiếu đứng, hình chiếu bằng, hình chiếu cạnh đúng vị trí tiêu chuẩn.",
    textbookRef: "Chương I (Vẽ kĩ thuật) • Bài 2 (Hình chiếu vuông góc), tham khảo Bài 3 (Bản vẽ chi tiết) & Bài 4 (Bản vẽ lắp)",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Xác định đúng hướng chiếu và vị trí đặt 3 hình chiếu: đứng, bằng, cạnh.",
      "Liên hệ được các cạnh thấy, cạnh khuất giữa khối 3D và hình chiếu 2D.",
      "Bước đầu đọc hiểu thông tin cơ bản trên bản vẽ chi tiết và bản vẽ lắp.",
    ],
    materials: ["Khối vật thể 3D tương tác", "3 mặt phẳng chiếu vuông góc", "Lưới bản vẽ kỹ thuật 2D"],
  },

  // ===== TOÁN 8 =====
  {
    id: "toan8-ham-so-bac-nhat",
    subjectId: "toan",
    branchId: "dai-so",
    illustration: "linear-graph",
    title: "Hàm số bậc nhất y = ax + b và hệ số góc",
    description:
      "Điều chỉnh thanh trượt hệ số a, b để quan sát ngay sự thay đổi độ dốc, vị trí cắt trục tung và hai đường thẳng song song, cắt nhau.",
    textbookRef: "HK2 • Chương VII • Bài 27 (Hàm số & đồ thị), Bài 28 (Hàm số bậc nhất), Bài 29 (Hệ số góc)",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Vẽ nhanh đồ thị hàm số y = ax + b trên mặt phẳng tọa độ Oxy.",
      "Hiểu ý nghĩa hình học của hệ số góc a (góc tạo bởi đường thẳng với trục Ox).",
      "Nhận biết điều kiện để hai đường thẳng song song, trùng nhau hoặc cắt nhau.",
    ],
    materials: ["Mặt phẳng tọa độ Oxy tương tác", "Thanh trượt chỉnh tham số a, b", "Thước đo góc α"],
  },
  {
    id: "toan8-dinh-li-thales",
    subjectId: "toan",
    branchId: "hinh-hoc",
    illustration: "thales-theorem",
    title: "Định lí Thalès và đường trung bình trong tam giác",
    description:
      "Di chuyển đường thẳng song song với cạnh đáy tam giác để kiểm chứng tỉ số các đoạn thẳng tương ứng luôn bằng nhau.",
    textbookRef: "HK1 • Chương IV • Bài 15 (Định lí Thalès), Bài 16 (Đường trung bình), Bài 17 (Tính chất đường phân giác)",
    difficulty: "Trung bình",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Kiểm chứng trực quan định lí Thalès thuận và đảo trong tam giác.",
      "Khám phá tính chất đường trung bình song song và bằng nửa cạnh thứ ba.",
      "Quan sát tỉ số đoạn thẳng tạo bởi đường phân giác trong tam giác.",
    ],
    materials: ["Bảng hình học động", "Đường thẳng song song trượt tự do", "Bộ hiển thị tỉ số trực tiếp"],
  },
  {
    id: "toan8-pythagore-dong-dang",
    subjectId: "toan",
    branchId: "hinh-hoc",
    illustration: "pythagore-similar",
    title: "Định lí Pythagore & tam giác đồng dạng đo chiều cao",
    description:
      "Trực quan hóa định lí Pythagore bằng diện tích hình vuông và thực hành đo chiều cao cây, tòa nhà bằng bóng nắng & tam giác đồng dạng.",
    textbookRef: "HK2 • Chương IX • Bài 33–34 (Tam giác đồng dạng), Bài 35 (Pythagore), Bài 36 & Thực hành đo chiều cao",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Kiểm chứng a² + b² = c² bằng mô hình ghép diện tích trên tam giác vuông.",
      "Nhận biết các trường hợp đồng dạng của hai tam giác và tam giác vuông.",
      "Vận dụng tam giác đồng dạng đo gián tiếp chiều cao và khoảng cách trong thực tế.",
    ],
    materials: ["Mô hình diện tích Pythagore", "Cọc tiêu, thước đo & gương phẳng", "Mô phỏng bóng nắng đo chiều cao"],
  },
];
