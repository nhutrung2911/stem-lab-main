export const GRADE_7_INFO = {
  grade: "7",
  title: "Khoa học Tự nhiên & Toán",
  subtitle:
    "Chọn môn học bên dưới để khám phá các bài học và thí nghiệm mô phỏng trực quan dành cho học sinh Lớp 7, bám sát chương trình SGK Kết nối tri thức.",
  curriculumBadge: "Chương trình THCS • Lớp 7",
};

export const GRADE_7_MAIN_SUBJECTS = [
  {
    id: "khtn",
    slug: "khtn",
    name: "Khoa học tự nhiên",
    shortLabel: "KHTN 7",
    description:
      "Tích hợp Vật lý, Hóa học và Sinh học với các thí nghiệm tốc độ, sóng âm, ánh sáng, nam châm điện, nguyên tử, quang hợp và hô hấp tế bào.",
    subSubjectTags: [
      { id: "vat-ly", label: "Vật lý", badgeClass: "bg-sky-100 text-sky-800" },
      { id: "hoa-hoc", label: "Hóa học", badgeClass: "bg-orange-100 text-orange-800" },
      { id: "sinh-hoc", label: "Sinh học", badgeClass: "bg-emerald-100 text-emerald-800" },
    ],
    highlights: [
      "Đo tốc độ, đồ thị s–t, sóng âm, phản xạ ánh sáng & nam châm điện",
      "Mô hình nguyên tử Rutherford–Bohr, phân tử & liên kết hóa học",
      "Quang hợp, hô hấp tế bào, vận chuyển nước ở thân & thoát hơi nước",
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
    shortLabel: "Toán 7",
    description:
      "Trực quan hóa các trường hợp bằng nhau và đường đồng quy trong tam giác, khám phá biến cố xác suất cùng các hình khối không gian.",
    subSubjectTags: [
      { id: "hinh-hoc", label: "Hình học phẳng & khối", badgeClass: "bg-violet-100 text-violet-800" },
      { id: "xac-suat", label: "Biến cố & Xác suất", badgeClass: "bg-amber-100 text-amber-800" },
    ],
    highlights: [
      "Tam giác bằng nhau & sự đồng quy trong tam giác (Chương IV & IX)",
      "Biến cố ngẫu nhiên và xác suất của biến cố (HK2 • Chương VIII)",
      "Hình hộp chữ nhật, hình lập phương & lăng trụ đứng (HK2 • Chương X)",
    ],
    topBarClass: "bg-violet-600",
    badgeClass: "bg-violet-100 text-violet-800",
    iconWrapClass: "bg-violet-100 text-violet-600",
    bannerClass: "from-violet-50/95 via-purple-50/50 to-surface",
    ctaClass: "bg-violet-600 text-white hover:bg-violet-700",
  },
];

export const KHTN_7_BRANCHES = [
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

export const TOAN_7_BRANCHES = [
  {
    id: "hinh-hoc",
    name: "Hình học",
    badgeClass: "bg-violet-100 text-violet-800",
    bannerClass: "from-violet-50/95 via-purple-50/50 to-surface",
  },
  {
    id: "xac-suat",
    name: "Xác suất",
    badgeClass: "bg-amber-100 text-amber-800",
    bannerClass: "from-amber-50/95 via-yellow-50/50 to-surface",
  },
];

export const GRADE_7_EXPERIMENTS = [
  // ===== KHTN 7 — VẬT LÝ =====
  {
    id: "khtn7-toc-do-do-thi",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "speed-graph",
    title: "Đo tốc độ và đồ thị quãng đường – thời gian (s–t)",
    description:
      "Thả vật chuyển động qua cổng quang điện, đo thời gian và vẽ tự động đồ thị quãng đường theo thời gian.",
    textbookRef: "Chương III • Bài 8 (Tốc độ chuyển động), Bài 9 (Đo tốc độ), Bài 10 (Đồ thị s–t)",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Đo được tốc độ chuyển động của vật bằng đồng hồ bấm giây và cổng quang điện.",
      "Lập bảng số liệu và vẽ đồ thị quãng đường – thời gian (s–t).",
      "Xác định tốc độ và quãng đường đi được từ đồ thị s–t.",
    ],
    materials: ["Xe mô hình", "Máng trượt chia vạch", "Cổng quang điện & đồng hồ đo thời gian", "Biểu đồ s–t trực quan"],
  },
  {
    id: "khtn7-song-am",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "sound-wave",
    title: "Sóng âm, độ to – độ cao và phản xạ âm",
    description:
      "Điều chỉnh biên độ và tần số dao động để quan sát dạng sóng âm, nghe sự thay đổi độ to – độ cao và hiện tượng tiếng vang.",
    textbookRef: "Chương IV • Bài 12 (Sóng âm), Bài 13 (Độ to & độ cao), Bài 14 (Phản xạ âm)",
    difficulty: "Cơ bản",
    stepsCount: 5,
    duration: "12 phút",
    objectives: [
      "Nhận biết mối liên hệ giữa biên độ dao động với độ to của âm.",
      "Nhận biết mối liên hệ giữa tần số dao động với độ cao (trầm/bổng) của âm.",
      "Phân biệt vật phản xạ âm tốt, vật hấp thụ âm tốt và cách chống ô nhiễm tiếng ồn.",
    ],
    materials: ["Âm thoa & bộ phát tần số", "Dao động ký mô phỏng", "Tấm phản xạ & tấm tiêu âm"],
  },
  {
    id: "khtn7-anh-sang-guong-phang",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "light-mirror",
    title: "Tia sáng, phản xạ ánh sáng và ảnh qua gương phẳng",
    description:
      "Chiếu chùm tia tới lên gương phẳng ở các góc khác nhau để kiểm chứng định luật phản xạ ánh sáng và dựng ảnh ảo.",
    textbookRef: "Chương V • Bài 15 (Tia sáng, vùng tối), Bài 16 (Phản xạ ánh sáng), Bài 17 (Ảnh qua gương phẳng)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Kiểm chứng góc phản xạ luôn bằng góc tới (i' = i).",
      "Phân biệt phản xạ gương và phản xạ khuếch tán trên các bề mặt khác nhau.",
      "Xác định tính chất và vị trí ảnh của vật tạo bởi gương phẳng.",
    ],
    materials: ["Đèn laser chiếu tia", "Gương phẳng", "Thước đo góc bán nguyệt", "Màn hứng & vật mẫu"],
  },
  {
    id: "khtn7-nam-cham-dien",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "electromagnet",
    title: "Nam châm, từ trường và chế tạo nam châm điện",
    description:
      "Khảo sát đường sức từ bằng mạt sắt, quấn dây dẫn quanh lõi sắt non và thay đổi số vòng dây, cường độ dòng điện.",
    textbookRef: "Chương VI • Bài 18 (Nam châm), Bài 19 (Từ trường), Bài 20 (Chế tạo nam châm điện đơn giản)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Quan sát từ phổ và xác định chiều đường sức từ quanh nam châm thẳng.",
      "Chế tạo nam châm điện đơn giản từ pin, dây đồng và đinh sắt.",
      "Khảo sát các yếu tố làm tăng hoặc giảm lực từ của nam châm điện.",
    ],
    materials: ["Nam châm thẳng & kim la bàn", "Đinh sắt & cuộn dây đồng", "Nguồn pin & công tắc", "Kẹp giấy sắt"],
  },

  // ===== KHTN 7 — HÓA HỌC =====
  {
    id: "khtn7-nguyen-tu-bohr",
    subjectId: "khtn",
    branchId: "hoa-hoc",
    illustration: "bohr-atom",
    title: "Mô hình nguyên tử Rutherford – Bohr",
    description:
      "Tự tay lắp ráp proton, neutron vào hạt nhân và sắp xếp các lớp electron để tạo thành nguyên tử của các nguyên tố.",
    textbookRef: "Chương I • Bài 2 (Nguyên tử)",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Nhận biết cấu tạo nguyên tử gồm hạt nhân (proton, neutron) và vỏ electron.",
      "Sắp xếp đúng số electron tối đa trên các lớp theo mô hình Bohr.",
      "Xác định điện tích hạt nhân và tính khối lượng nguyên tử theo đơn vị amu.",
    ],
    materials: ["Trình dựng nguyên tử 2D/3D", "Hạt proton (+), neutron (0), electron (-)", "Bảng tuần hoàn rút gọn"],
  },
  {
    id: "khtn7-phan-tu-lien-ket",
    subjectId: "khtn",
    branchId: "hoa-hoc",
    illustration: "molecule-bond",
    title: "Phân tử, liên kết hóa học và hóa trị",
    description:
      "Mô phỏng sự cho – nhận electron tạo liên kết ion và sự góp chung electron tạo liên kết cộng hóa trị giữa các nguyên tử.",
    textbookRef: "Chương II • Bài 5 (Phân tử), Bài 6 (Liên kết hóa học), Bài 7 (Hóa trị & công thức hóa học)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Phân biệt đơn chất và hợp chất thông qua mô hình phân tử.",
      "Mô tả được sự hình thành liên kết ion (NaCl) và liên kết cộng hóa trị (H2O, CO2).",
      "Lập công thức hóa học đúng dựa trên quy tắc hóa trị.",
    ],
    materials: ["Mô hình nguyên tử H, O, C, Na, Cl", "Sơ đồ lớp electron ngoài cùng", "Bảng hóa trị"],
  },

  // ===== KHTN 7 — SINH HỌC =====
  {
    id: "khtn7-quang-hop",
    subjectId: "khtn",
    branchId: "sinh-hoc",
    illustration: "photosynthesis",
    title: "Quang hợp và các yếu tố ảnh hưởng",
    description:
      "Thay đổi cường độ ánh sáng, nồng độ CO2 và nhiệt độ để quan sát tốc độ tạo bọt khí oxygen của rong đuôi chó.",
    textbookRef: "Chương VII • Bài 22–24 (Quang hợp và thực hành quang hợp)",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Nhận biết nguyên liệu (nước, CO2, ánh sáng) và sản phẩm (glucose, oxygen) của quang hợp.",
      "Chứng minh vai trò của ánh sáng đối với quá trình tạo tinh bột ở lá xanh.",
      "Đánh giá ảnh hưởng của ánh sáng, nước, CO2 và nhiệt độ đến cường độ quang hợp.",
    ],
    materials: ["Cây rong đuôi chó", "Cốc thủy tinh & phễu úp ngược", "Đèn điều chỉnh độ sáng", "Dung dịch iodine"],
  },
  {
    id: "khtn7-ho-hap-te-bao",
    subjectId: "khtn",
    branchId: "sinh-hoc",
    illustration: "cellular-respiration",
    title: "Thí nghiệm hô hấp tế bào ở hạt nảy mầm",
    description:
      "Quan sát sự tiêu thụ oxygen, thải khí CO2 làm đục nước vôi trong và sự tỏa nhiệt ở hạt đang nảy mầm.",
    textbookRef: "Chương VII • Bài 25–27 (Hô hấp tế bào và thực hành)",
    difficulty: "Trung bình",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Chứng minh quá trình hô hấp tế bào ở hạt nảy mầm thải ra khí CO2 và tỏa nhiệt.",
      "So sánh mối quan hệ giữa hô hấp tế bào và quang hợp.",
      "Vận dụng kiến thức vào bảo quản nông sản (hạt giống, rau củ).",
    ],
    materials: ["Hạt đậu xanh nảy mầm", "Bình thủy tinh kín & nhiệt kế", "Cốc nước vôi trong"],
  },
  {
    id: "khtn7-van-chuyen-nuoc",
    subjectId: "khtn",
    branchId: "sinh-hoc",
    illustration: "plant-water",
    title: "Vận chuyển nước ở thân và thoát hơi nước ở lá",
    description:
      "Cắm cành hoa trắng vào nước pha màu để theo dõi mạch gỗ vận chuyển nước và đo lượng hơi nước thoát ra qua khí khổng.",
    textbookRef: "Chương VII • Bài 30 & Bài 32 (Trao đổi nước và thực hành thân vận chuyển nước, lá thoát hơi nước)",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "10 phút",
    objectives: [
      "Quan sát con đường vận chuyển nước và muối khoáng qua mạch gỗ của thân cây.",
      "Chứng minh quá trình thoát hơi nước chủ yếu diễn ra qua mặt dưới của lá.",
      "Hiểu vai trò của thoát hơi nước đối với sự điều hòa nhiệt độ và hút nước ở rễ.",
    ],
    materials: ["Cành hoa trắng / cần tây", "Cốc nước pha màu thực phẩm", "Giấy tẩm cobalt chloride", "Túi nylon trong"],
  },

  // ===== TOÁN 7 =====
  {
    id: "toan7-tam-giac-dong-quy",
    subjectId: "toan",
    branchId: "hinh-hoc",
    illustration: "triangle-concurrency",
    title: "Tam giác bằng nhau và đường đồng quy trong tam giác",
    description:
      "Kéo thả các đỉnh tam giác để kiểm chứng các trường hợp bằng nhau (c.c.c, c.g.c, g.c.g) và quan sát 4 điểm đồng quy đặc biệt.",
    textbookRef: "HK1 Chương IV (Bài 13–15) & HK2 Chương IX (Bài 34–35: Trung tuyến, phân giác, trung trực, đường cao)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Kiểm chứng trực quan các trường hợp bằng nhau của tam giác thường và tam giác vuông.",
      "Khám phá trọng tâm, trực tâm, tâm đường tròn nội tiếp và ngoại tiếp của tam giác.",
      "Quan sát tính chất đồng quy luôn đúng khi thay đổi hình dạng tam giác.",
    ],
    materials: ["Bảng hình học động", "Thước đo độ & compa ảo", "Công cụ dựng trung tuyến, phân giác, đường cao"],
  },
  {
    id: "toan7-bien-co-xac-suat",
    subjectId: "toan",
    branchId: "xac-suat",
    illustration: "probability",
    title: "Biến cố ngẫu nhiên và xác suất của biến cố",
    description:
      "Thực hiện rút thẻ số, quay vòng quay may mắn và tính toán xác suất của biến cố chắc chắn, không thể và ngẫu nhiên.",
    textbookRef: "HK2 • Chương VIII • Bài 29–30 (Biến cố và xác suất)",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "10 phút",
    objectives: [
      "Phân biệt biến cố chắc chắn, biến cố không thể và biến cố ngẫu nhiên.",
      "Tính xác suất của các biến cố đồng khả năng trong trò chơi thực tế.",
      "So sánh xác suất lý thuyết với kết quả mô phỏng nhiều lần.",
    ],
    materials: ["Hộp thẻ số 1–12", "Vòng quay chia phần đều", "Bảng thống kê xác suất"],
  },
  {
    id: "toan7-hinh-khoi-3d",
    subjectId: "toan",
    branchId: "hinh-hoc",
    illustration: "prism-3d",
    title: "Hình hộp chữ nhật, hình lập phương và lăng trụ đứng",
    description:
      "Xoay 3D, trải phẳng (khai triển) các hình khối để trực tiếp tính diện tích xung quanh và thể tích.",
    textbookRef: "HK2 • Chương X • Bài 36 (Hình hộp chữ nhật, hình lập phương), Bài 37 (Hình lăng trụ đứng)",
    difficulty: "Trung bình",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Nhận biết đỉnh, cạnh, mặt bên và mặt đáy của hình hộp, hình lập phương và lăng trụ đứng.",
      "Quan sát mối liên hệ giữa hình khai triển 2D và diện tích xung quanh của hình khối 3D.",
      "Thay đổi kích thước để tính nhanh diện tích xung quanh và thể tích.",
    ],
    materials: ["Mô hình 3D xoay tương tác", "Công cụ trải phẳng (Net 2D)", "Thanh trượt chỉnh chiều dài, rộng, cao"],
  },
];
