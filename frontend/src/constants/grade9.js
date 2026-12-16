export const GRADE_9_INFO = {
  grade: "9",
  title: "Khoa học Tự nhiên & Toán",
  subtitle:
    "Chọn môn học bên dưới để khám phá các bài học và thí nghiệm mô phỏng trực quan dành cho học sinh Lớp 9, bám sát chương trình SGK Kết nối tri thức.",
  curriculumBadge: "Chương trình THCS • Lớp 9",
};

export const GRADE_9_MAIN_SUBJECTS = [
  {
    id: "khtn",
    slug: "khtn",
    name: "Khoa học tự nhiên",
    shortLabel: "KHTN 9",
    description:
      "Tổng hợp các thí nghiệm chuyên sâu về cơ năng, định luật Ohm, cảm ứng điện từ, quang học, kim loại, hợp chất hữu cơ và di truyền học.",
    subSubjectTags: [
      { id: "vat-ly", label: "Vật lý", badgeClass: "bg-sky-100 text-sky-800" },
      { id: "hoa-hoc", label: "Hóa học", badgeClass: "bg-orange-100 text-orange-800" },
      { id: "sinh-hoc", label: "Sinh học", badgeClass: "bg-emerald-100 text-emerald-800" },
    ],
    highlights: [
      "Cơ năng, định luật Ohm, mạch điện, cảm ứng điện từ & thấu kính, lăng kính",
      "Dãy hoạt động kim loại & hợp chất hữu cơ (Alkane, Alkene, Alcohol, Acid, Glucose)",
      "Quy luật Mendel, cấu trúc – tái bản DNA, phiên mã, dịch mã & nguyên phân, giảm phân",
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
    shortLabel: "Toán 9",
    description:
      "Ứng dụng tỉ số lượng giác đo chiều cao, khảo sát đường tròn, đồ thị parabol y = ax², xác suất cổ điển và các khối tròn xoay thực tiễn.",
    subSubjectTags: [
      { id: "dai-so", label: "Parabol & Xác suất", badgeClass: "bg-amber-100 text-amber-800" },
      { id: "hinh-hoc", label: "Lượng giác, Đường tròn & Khối", badgeClass: "bg-violet-100 text-violet-800" },
    ],
    highlights: [
      "Hệ thức lượng trong tam giác vuông & thực hành tính chiều cao, khoảng cách",
      "Đường tròn, góc nội tiếp, đường tròn ngoại tiếp – nội tiếp (Chương V & IX)",
      "Hàm số y = ax², xác suất & hình trụ, hình nón, hình cầu (Chương VI, VIII, X)",
    ],
    topBarClass: "bg-violet-600",
    badgeClass: "bg-violet-100 text-violet-800",
    iconWrapClass: "bg-violet-100 text-violet-600",
    bannerClass: "from-violet-50/95 via-purple-50/50 to-surface",
    ctaClass: "bg-violet-600 text-white hover:bg-violet-700",
  },
];

export const KHTN_9_BRANCHES = [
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
  {
    id: "sinh-hoc",
    name: "Sinh học",
    badgeClass: "bg-primary-light text-primary-dark",
    bannerClass: "from-emerald-50/95 via-green-50/50 to-surface",
  },
];

export const TOAN_9_BRANCHES = [
  {
    id: "hinh-hoc",
    name: "Hình học",
    badgeClass: "bg-violet-100 text-violet-800",
    bannerClass: "from-violet-50/95 via-purple-50/50 to-surface",
  },
  {
    id: "dai-so",
    name: "Đại số & Xác suất",
    badgeClass: "bg-amber-100 text-amber-800",
    bannerClass: "from-amber-50/95 via-yellow-50/50 to-surface",
  },
];

export const GRADE_9_EXPERIMENTS = [
  // ===== KHTN 9 — VẬT LÝ =====
  {
    id: "khtn9-co-nang",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "mechanical-energy",
    title: "Động năng, thế năng và bảo toàn cơ năng",
    description:
      "Thả con lắc hoặc xe trượt trên đường cong để theo dõi biểu đồ chuyển hóa liên tục giữa động năng và thế năng.",
    textbookRef: "KHTN 9 • Động năng – Thế năng – Cơ năng",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Tính động năng và thế năng trọng trường theo khối lượng, tốc độ và độ cao.",
      "Quan sát sự chuyển hóa qua lại giữa động năng và thế năng khi bỏ qua ma sát.",
      "Nhận biết ảnh hưởng của lực cản đến sự hao hụt cơ năng.",
    ],
    materials: ["Đường ray chữ U & con lắc đơn", "Biểu đồ cột Động năng / Thế năng", "Thanh chỉnh khối lượng & ma sát"],
  },
  {
    id: "khtn9-dinh-luat-ohm",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "ohm-circuit",
    title: "Định luật Ohm, mạch nối tiếp – song song & công suất điện",
    description:
      "Thay đổi hiệu điện thế U và mắc các điện trở nối tiếp, song song để kiểm chứng định luật Ohm (I = U/R) và tính công suất điện.",
    textbookRef: "KHTN 9 • Định luật Ohm, đoạn mạch nối tiếp/song song, công suất điện",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Kiểm chứng cường độ dòng điện tỉ lệ thuận với hiệu điện thế và tỉ lệ nghịch với điện trở.",
      "So sánh điện trở tương đương, dòng điện và hiệu điện thế trong mạch nối tiếp và song song.",
      "Tính công suất tiêu thụ điện P = U·I và năng lượng điện tiêu thụ.",
    ],
    materials: ["Nguồn điện thay đổi U (0–12V)", "Điện trở R1, R2, biến trở", "Ampe kế, Vôn kế & công tơ đo công suất"],
  },
  {
    id: "khtn9-cam-ung-dien-tu",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "electromagnetic-induction",
    title: "Cảm ứng điện từ và dòng điện xoay chiều",
    description:
      "Di chuyển nam châm lại gần/ra xa cuộn dây hoặc quay khung dây trong từ trường để tạo ra dòng điện cảm ứng và dòng xoay chiều.",
    textbookRef: "KHTN 9 • Cảm ứng điện từ và dòng điện xoay chiều",
    difficulty: "Trung bình",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Xác định điều kiện xuất hiện dòng điện cảm ứng (số đường sức từ xuyên qua cuộn dây biến thiên).",
      "Quan sát sự đổi chiều dòng điện khi đảo chiều chuyển động của nam châm.",
      "Hiểu nguyên tắc hoạt động của máy phát điện xoay chiều đơn giản.",
    ],
    materials: ["Cuộn dây dẫn kín", "Nam châm vĩnh cửu", "Điện kế kim 0 ở giữa & bóng đèn LED", "Mô hình máy phát điện"],
  },
  {
    id: "khtn9-quang-hoc-thau-kinh",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "optics-lens",
    title: "Khúc xạ, phản xạ toàn phần, lăng kính & thấu kính",
    description:
      "Chiếu tia sáng qua nước, lăng kính tách ánh sáng trắng thành 7 màu, dựng ảnh qua thấu kính hội tụ/phân kì và thực hành đo tiêu cự.",
    textbookRef: "KHTN 9 • Khúc xạ ánh sáng, phản xạ toàn phần, lăng kính, thấu kính hội tụ/phân kì, đo tiêu cự, kính lúp",
    difficulty: "Nâng cao",
    stepsCount: 6,
    duration: "18 phút",
    objectives: [
      "Quan sát hiện tượng khúc xạ, góc giới hạn phản xạ toàn phần và tán sắc ánh sáng qua lăng kính.",
      "Dựng ảnh thật, ảnh ảo qua thấu kính hội tụ và thấu kính phân kì theo vị trí vật.",
      "Thực hành đo tiêu cự thấu kính hội tụ và tìm hiểu cách dùng kính lúp.",
    ],
    materials: ["Đèn chiếu tia sáng trắng/đơn sắc", "Bản thủy tinh & lăng kính tam giác", "Thấu kính hội tụ, phân kì & màn ảnh"],
  },

  // ===== KHTN 9 — HÓA HỌC =====
  {
    id: "khtn9-day-hoat-dong-kim-loai",
    subjectId: "khtn",
    branchId: "hoa-hoc",
    illustration: "metal-reactivity",
    title: "Dãy hoạt động hóa học của kim loại",
    description:
      "Cho các mẫu kim loại (Na, Mg, Fe, Cu, Ag) tác dụng với nước, dung dịch acid HCl và dung dịch muối để sắp xếp mức độ hoạt động.",
    textbookRef: "Chương 6 • Bài 18 (Tính chất chung của kim loại), Bài 19 (Dãy hoạt động hóa học)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Quan sát mức độ phản ứng khác nhau của kim loại với nước và dung dịch HCl.",
      "Thực hiện phản ứng kim loại đẩy kim loại yếu hơn ra khỏi dung dịch muối (Fe + CuSO4).",
      "Xây dựng và ghi nhớ ý nghĩa của dãy hoạt động hóa học kim loại.",
    ],
    materials: ["Mẫu kim loại Mg, Zn, Fe, Cu, Ag", "Ống nghiệm nước, HCl, CuSO4, AgNO3", "Kẹp gắp & bảng đối chiếu"],
  },
  {
    id: "khtn9-hop-chat-huu-co",
    subjectId: "khtn",
    branchId: "hoa-hoc",
    illustration: "organic-chemistry",
    title: "Hợp chất hữu cơ: Alkane, Alkene, Alcohol, Acid & Glucose",
    description:
      "Lắp mô hình phân tử hữu cơ và thực hiện các phản ứng đặc trưng: làm mất màu nước bromine, phản ứng tráng bạc của glucose và ester hóa.",
    textbookRef: "Chương 7 (Bài 22–24: Alkane, Alkene), Chương 8 (Bài 26–27: Alcohol, Acetic acid), Chương 9 (Bài 29: Glucose)",
    difficulty: "Nâng cao",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Phân biệt cấu tạo mạch carbon và liên kết đôi của Alkane (CH4) và Alkene (C2H4).",
      "Quan sát phản ứng đặc trưng của Ethylic alcohol, Acetic acid (với đá vôi, quỳ tím).",
      "Thực hiện phản ứng tráng bạc nhận biết Glucose trong dung dịch AgNO3/NH3.",
    ],
    materials: ["Mô hình phân tử hữu cơ 3D", "Dung dịch bromine, quỳ tím, CaCO3", "Dung dịch Glucose & AgNO3/NH3"],
  },

  // ===== KHTN 9 — SINH HỌC =====
  {
    id: "khtn9-di-truyen-mendel",
    subjectId: "khtn",
    branchId: "sinh-hoc",
    illustration: "mendel-genetics",
    title: "Thí nghiệm lai và các quy luật di truyền Mendel",
    description:
      "Thực hiện phép lai một cặp tính trạng và hai cặp tính trạng ở đậu Hà Lan, lập bảng Punnett và quan sát tỉ lệ phân li kiểu hình F1, F2.",
    textbookRef: "Chương 11 • Bài 37 (Các quy luật di truyền của Mendel)",
    difficulty: "Trung bình",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Phân biệt tính trạng trội – lặn, kiểu gene đồng hợp – dị hợp và kiểu hình.",
      "Kiểm chứng quy luật phân li (tỉ lệ 3:1) và quy luật phân li độc lập (tỉ lệ 9:3:3:1) ở F2.",
      "Vận dụng sơ đồ lai Punnett dự đoán kết quả phép lai.",
    ],
    materials: ["Cây đậu Hà Lan (hạt vàng/xanh, trơn/nhăn)", "Bảng Punnett tương tác", "Biểu đồ thống kê tỉ lệ F2"],
  },
  {
    id: "khtn9-dna-phien-ma-dich-ma",
    subjectId: "khtn",
    branchId: "sinh-hoc",
    illustration: "dna-helix",
    title: "Cấu trúc & tái bản DNA, phiên mã, dịch mã & đột biến gene",
    description:
      "Lắp ghép các nucleotide theo nguyên tắc bổ sung (A–T, G–C), theo dõi quá trình nhân đôi DNA, tổng hợp mRNA và chuỗi polypeptide.",
    textbookRef: "Chương 11 • Bài 38 (Nucleic acid & gene), Bài 39 (Tái bản DNA & phiên mã), Bài 40 (Dịch mã), Bài 41 (Đột biến gene)",
    difficulty: "Nâng cao",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Mô tả cấu trúc xoắn kép DNA và quy tắc bổ sung A–T, G–C (A–U khi phiên mã).",
      "Theo dõi trực quan quá trình tái bản DNA, phiên mã tạo mRNA và dịch mã tại ribosome.",
      "Quan sát hậu quả khi thay thế, thêm hoặc mất một cặp nucleotide (đột biến gene).",
    ],
    materials: ["Mô hình chuỗi xoắn kép DNA", "Các nucleotide tự do A, T, G, C, U", "Ribosome & bảng mã di truyền"],
  },
  {
    id: "khtn9-nguyen-phan-giam-phan",
    subjectId: "khtn",
    branchId: "sinh-hoc",
    illustration: "cell-division",
    title: "Nhiễm sắc thể, nguyên phân và giảm phân",
    description:
      "Theo dõi từng kì (kì đầu, kì giữa, kì sau, kì cuối) của quá trình phân bào nguyên phân và giảm phân tạo giao tử.",
    textbookRef: "Chương 12 • Bài 42 (Nhiễm sắc thể và bộ nhiễm sắc thể), Bài 43 (Nguyên phân và giảm phân)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Nhận biết hình thái nhiễm sắc thể và phân biệt bộ NST lưỡng bội (2n) với đơn bội (n).",
      "Quan sát diễn biến của NST qua 4 kì của nguyên phân tạo 2 tế bào con giống hệt mẹ.",
      "So sánh điểm khác biệt của giảm phân tạo 4 giao tử có bộ NST giảm đi một nửa.",
    ],
    materials: ["Mô phỏng tế bào 2n = 4", "Thanh tua từng kì phân bào", "Bảng so sánh Nguyên phân – Giảm phân"],
  },

  // ===== TOÁN 9 =====
  {
    id: "toan9-he-thuc-luong-tam-giac",
    subjectId: "toan",
    branchId: "hinh-hoc",
    illustration: "trig-height",
    title: "Hệ thức lượng trong tam giác vuông & ứng dụng đo chiều cao",
    description:
      "Thay đổi góc nhọn trong tam giác vuông để khảo sát sin, cos, tan, cot và sử dụng giác kế ảo đo chiều cao tháp, khoảng cách sông.",
    textbookRef: "Chương IV • Bài 11 (Tỉ số lượng giác góc nhọn), Bài 12 (Hệ thức cạnh – góc & thực hành tính chiều cao)",
    difficulty: "Trung bình",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Hiểu trực quan định nghĩa và giá trị của sin, cos, tan, cot góc nhọn.",
      "Giải tam giác vuông khi biết cạnh và góc bằng hệ thức lượng.",
      "Vận dụng giác kế mô phỏng để tính chiều cao công trình và khoảng cách không đo trực tiếp được.",
    ],
    materials: ["Tam giác vuông động", "Giác kế đo góc nâng ảo", "Thước dây & bản đồ thực địa"],
  },
  {
    id: "toan9-duong-tron-goc-noi-tiep",
    subjectId: "toan",
    branchId: "hinh-hoc",
    illustration: "circle-angles",
    title: "Đường tròn, góc nội tiếp & đường tròn ngoại tiếp, nội tiếp",
    description:
      "Di chuyển các điểm trên đường tròn để kiểm chứng góc nội tiếp bằng nửa góc ở tâm và khám phá tứ giác nội tiếp.",
    textbookRef: "Chương V (Bài 13–17: Đường tròn) & Chương IX (Bài 27: Góc nội tiếp, Bài 28: Đường tròn ngoại tiếp, nội tiếp)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Khảo sát vị trí tương đối giữa đường thẳng và đường tròn, tính chất tiếp tuyến.",
      "Kiểm chứng số đo góc nội tiếp luôn bằng nửa số đo cung bị chắn và góc ở tâm cùng chắn cung.",
      "Xác định tâm đường tròn ngoại tiếp, nội tiếp của tam giác và đa giác đều.",
    ],
    materials: ["Bảng hình học đường tròn động", "Thước đo góc cung tròn", "Công cụ dựng tiếp tuyến & tứ giác nội tiếp"],
  },
  {
    id: "toan9-parabol-phuong-trinh",
    subjectId: "toan",
    branchId: "dai-so",
    illustration: "parabola-graph",
    title: "Hàm số bậc hai y = ax² và phương trình bậc hai",
    description:
      "Điều chỉnh hệ số a để quan sát hình dạng, bề lõm của đồ thị Parabol và tìm giao điểm với đường thẳng giải phương trình bậc hai.",
    textbookRef: "Chương VI • Bài 18 (Hàm số bậc hai y = ax² với a ≠ 0), Bài 19 (Phương trình bậc hai một ẩn)",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Nhận biết tính đối xứng qua trục Oy và chiều bề lõm của đồ thị y = ax² theo dấu của a.",
      "Liên hệ số nghiệm của phương trình bậc hai với biệt thức Δ và giao điểm đồ thị.",
      "Khám phá ứng dụng hình dạng parabol trong cầu vòm, chảo thu sóng và quỹ đạo ném vật.",
    ],
    materials: ["Hệ trục tọa độ Oxy động", "Thanh trượt chỉnh hệ số a, b, c", "Bộ tính biệt thức Δ tự động"],
  },
  {
    id: "toan9-xac-suat-khong-gian-mau",
    subjectId: "toan",
    branchId: "dai-so",
    illustration: "probability",
    title: "Phép thử ngẫu nhiên, không gian mẫu và xác suất",
    description:
      "Mô phỏng phép thử kép (gieo 2 xúc xắc, rút 2 quả cầu) để liệt kê đầy đủ không gian mẫu Ω bằng sơ đồ cây và tính xác suất.",
    textbookRef: "Chương VIII • Bài 25–26 (Phép thử ngẫu nhiên, không gian mẫu và xác suất)",
    difficulty: "Trung bình",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Liệt kê chính xác không gian mẫu Ω của phép thử 1 bước và 2 bước.",
      "Sử dụng sơ đồ cây và bảng 2 chiều để đếm số kết quả thuận lợi cho biến cố.",
      "Tính xác suất cổ điển và đối chiếu với mô phỏng hàng trăm phép thử.",
    ],
    materials: ["Cặp xúc xắc 6 mặt & hộp bi màu", "Sơ đồ cây tự động", "Bảng không gian mẫu Ω"],
  },
  {
    id: "toan9-hinh-tru-non-cau",
    subjectId: "toan",
    branchId: "hinh-hoc",
    illustration: "solids-3d",
    title: "Hình trụ, hình nón và hình cầu trong thực tiễn",
    description:
      "Quay hình chữ nhật, tam giác vuông và nửa hình tròn quanh trục để tạo khối tròn xoay 3D, trải phẳng và tính diện tích, thể tích.",
    textbookRef: "HK2 • Chương X • Bài 31 (Hình trụ và hình nón), Bài 32 (Hình cầu)",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Quan sát cách tạo hình trụ, hình nón và hình cầu bằng phép quay quanh trục cố định.",
      "Kiểm chứng trực quan thể tích hình nón bằng 1/3 thể tích hình trụ cùng đáy và chiều cao.",
      "Tính nhanh diện tích xung quanh, diện tích mặt cầu và thể tích các vật dụng thực tế.",
    ],
    materials: ["Mô phỏng quay tạo khối 3D", "Thanh trượt bán kính R & chiều cao h", "Công cụ đổ nước so sánh thể tích"],
  },
];
