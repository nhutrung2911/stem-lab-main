export const GRADE_6_INFO = {
  grade: "6",
  title: "Khoa học Tự nhiên & Toán",
  subtitle:
    "Chọn môn học bên dưới để khám phá các bài học và thí nghiệm mô phỏng trực quan dành cho học sinh Lớp 6, bám sát chương trình SGK Kết nối tri thức.",
  curriculumBadge: "Chương trình THCS • Lớp 6",
};

export const GRADE_6_MAIN_SUBJECTS = [
  {
    id: "khtn",
    slug: "khtn",
    name: "Khoa học tự nhiên",
    shortLabel: "KHTN 6",
    description:
      "Tích hợp 3 phân môn Vật lý, Hóa học và Sinh học giúp học sinh trực tiếp thực hành các phép đo, sự chuyển thể, tách chất và quan sát thế giới tế bào.",
    subSubjectTags: [
      { id: "vat-ly", label: "Vật lý", badgeClass: "bg-sky-100 text-sky-800" },
      { id: "hoa-hoc", label: "Hóa học", badgeClass: "bg-orange-100 text-orange-800" },
      { id: "sinh-hoc", label: "Sinh học", badgeClass: "bg-emerald-100 text-emerald-800" },
    ],
    highlights: [
      "Phép đo cơ bản, chuyển thể rắn – lỏng – khí, lực & năng lượng",
      "Xác định % oxygen trong không khí, hòa tan & tách chất khỏi hỗn hợp",
      "Sử dụng kính hiển vi quang học, quan sát tế bào & vi sinh vật",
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
      "Trải nghiệm trực quan về tính đối xứng của các hình phẳng trong tự nhiên và thực hành thí nghiệm xác suất thực nghiệm qua trò chơi tương tác.",
    subSubjectTags: [
      { id: "hinh-hoc", label: "Hình học trực quan", badgeClass: "bg-violet-100 text-violet-800" },
      { id: "xac-suat", label: "Xác suất thực nghiệm", badgeClass: "bg-amber-100 text-amber-800" },
    ],
    highlights: [
      "Hình có trục đối xứng trong tự nhiên (HK1 • Chương V • Bài 21)",
      "Hình có tâm đối xứng qua phép quay 180° (HK1 • Chương V • Bài 22)",
      "Kết quả có thể, sự kiện & xác suất thực nghiệm (HK2 • Chương IX • Bài 42–43)",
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
      "Lựa chọn dụng cụ phù hợp và thực hành đo chiều dài, khối lượng, thời gian và nhiệt độ đúng quy tắc.",
    textbookRef: "Chương I • Bài 5, 6, 7, 8 (Đo chiều dài, khối lượng, thời gian, nhiệt độ)",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "10 phút",
    objectives: [
      "Xác định giới hạn đo (GHĐ) và độ chia nhỏ nhất (ĐCNN) của dụng cụ đo.",
      "Thực hiện đúng thao tác đặt thước, hiệu chỉnh cân, bấm đồng hồ và đọc nhiệt kế.",
      "Ghi nhận kết quả đo chính xác theo đúng đơn vị chuẩn.",
    ],
    materials: ["Thước kẻ chia mm", "Cân đồng hồ / cân điện tử", "Đồng hồ bấm giây", "Nhiệt kế thủy ngân / y tế"],
  },
  {
    id: "khtn6-chuyen-the",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "phase-change",
    title: "Sự chuyển thể rắn – lỏng – khí",
    description:
      "Điều chỉnh nhiệt độ để quan sát quá trình nóng chảy, đông đặc, bay hơi và ngưng tụ của nước.",
    textbookRef: "Chương II • Bài 10 (Các thể của chất và sự chuyển thể)",
    difficulty: "Cơ bản",
    stepsCount: 5,
    duration: "12 phút",
    objectives: [
      "Nhận biết đặc điểm cơ bản của ba thể: rắn, lỏng, khí.",
      "Quan sát sự thay đổi nhiệt độ và trạng thái khi đun nóng hoặc làm lạnh nước đá.",
      "Giải thích các hiện tượng chuyển thể thường gặp trong tự nhiên.",
    ],
    materials: ["Cốc thủy tinh chịu nhiệt", "Nước đá", "Đèn cồn / bếp nhiệt", "Nhiệt kế & giá đỡ"],
  },
  {
    id: "khtn6-luc-nang-luong",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "force-spring",
    title: "Lực đàn hồi, lực ma sát và năng lượng",
    description:
      "Khảo sát độ giãn của lò xo khi treo quả nặng, so sánh lực ma sát trên các bề mặt và chuyển hóa năng lượng.",
    textbookRef: "Chương VIII (Lực trong đời sống) & Chương IX (Năng lượng)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Khám phá mối liên hệ giữa trọng lượng vật treo và độ biến dạng của lò xo.",
      "So sánh lực ma sát trượt trên bề mặt nhẵn, gỗ và giấy nhám.",
      "Nhận biết sự chuyển hóa giữa các dạng năng lượng trong thí nghiệm.",
    ],
    materials: ["Lò xo & lực kế", "Bộ quả nặng 50g – 200g", "Khối gỗ kéo", "Mặt phẳng gỗ, kính, nhám"],
  },

  // ===== KHTN 6 — HÓA HỌC =====
  {
    id: "khtn6-oxygen-khong-khi",
    subjectId: "khtn",
    branchId: "hoa-hoc",
    illustration: "oxygen-air",
    title: "Xác định % thể tích oxygen trong không khí",
    description:
      "Thực hiện thí nghiệm úp ống thủy tinh chia vạch lên ngọn nến đang cháy để xác định tỉ lệ thể tích oxygen.",
    textbookRef: "Chương II • Bài 11 (Oxygen. Không khí)",
    difficulty: "Trung bình",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Quan sát mực nước dâng lên trong ống thủy tinh sau khi nến tắt.",
      "Tính toán và rút ra kết luận oxygen chiếm khoảng 21% (~1/5) thể tích không khí.",
      "Hiểu vai trò của oxygen đối với sự cháy và sự sống.",
    ],
    materials: ["Chậu nước pha màu", "Nến đốt & bật lửa", "Ống thủy tinh chia 5 vạch đều"],
  },
  {
    id: "khtn6-hoa-tan-tach-chat",
    subjectId: "khtn",
    branchId: "hoa-hoc",
    illustration: "separation",
    title: "Hòa tan chất rắn & tách chất khỏi hỗn hợp",
    description:
      "Thực hành hòa tan hỗn hợp muối – cát, sau đó dùng phương pháp lọc và cô cạn để tách riêng từng chất.",
    textbookRef: "Chương IV • Bài 16 (Hỗn hợp các chất), Bài 17 (Tách chất khỏi hỗn hợp)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Phân biệt chất tan (muối ăn) và chất không tan (cát) trong nước.",
      "Thực hiện đúng kỹ thuật lọc qua giấy lọc để tách chất rắn không tan.",
      "Sử dụng phương pháp cô cạn để thu hồi muối tinh khiết từ dung dịch.",
    ],
    materials: ["Hỗn hợp muối ăn & cát", "Cốc nước & đũa thủy tinh", "Phễu lọc & giấy lọc", "Bát sứ & đèn cồn"],
  },

  // ===== KHTN 6 — SINH HỌC =====
  {
    id: "khtn6-kinh-hien-vi",
    subjectId: "khtn",
    branchId: "sinh-hoc",
    illustration: "microscope",
    title: "Sử dụng kính lúp và kính hiển vi quang học",
    description:
      "Làm quen với cấu tạo kính hiển vi quang học, cách điều chỉnh ánh sáng, vật kính và ốc sơ cấp – vi cấp.",
    textbookRef: "Chương I • Bài 3 (Sử dụng kính lúp), Bài 4 (Sử dụng kính hiển vi quang học)",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "10 phút",
    objectives: [
      "Nhận biết đầy đủ các bộ phận chính của kính hiển vi quang học.",
      "Biết cách cố định tiêu bản trên bàn kính và điều chỉnh độ phóng đại.",
      "Lấy nét hình ảnh rõ ràng bằng ốc sơ cấp và ốc vi cấp.",
    ],
    materials: ["Kính lúp cầm tay", "Kính hiển vi quang học", "Tiêu bản mẫu", "Nguồn sáng / gương phản chiếu"],
  },
  {
    id: "khtn6-quan-sat-te-bao",
    subjectId: "khtn",
    branchId: "sinh-hoc",
    illustration: "cells",
    title: "Quan sát tế bào hành tây và tế bào động vật",
    description:
      "Làm tiêu bản tạm thời và quan sát cấu tạo tế bào biểu bì vảy hành tây, so sánh với tế bào niêm mạc miệng.",
    textbookRef: "Chương I & Tế bào • Thực hành quan sát tế bào thực vật, động vật",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Thực hiện các bước làm tiêu bản hiển vi và nhuộm màu bằng xanh methylene.",
      "Nhận diện thành tế bào, màng tế bào, tế bào chất và nhân tế bào.",
      "Chỉ ra điểm giống và khác nhau giữa tế bào thực vật và tế bào động vật.",
    ],
    materials: ["Củ hành tây tươi", "Lam kính & lamen", "Dung dịch xanh methylene", "Kính hiển vi quang học"],
  },
  {
    id: "khtn6-vi-khuan-nguyen-sinh",
    subjectId: "khtn",
    branchId: "sinh-hoc",
    illustration: "microbes",
    title: "Quan sát vi khuẩn sữa chua và nguyên sinh vật",
    description:
      "Khám phá thế giới vi sinh vật: quan sát hình dạng vi khuẩn lactic trong sữa chua và trùng roi, trùng giày.",
    textbookRef: "KHTN 6 • Thực hành quan sát vi khuẩn và nguyên sinh vật",
    difficulty: "Nâng cao",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Quan sát hình dạng đặc trưng của vi khuẩn có lợi trong sữa chua (Lactobacillus).",
      "Nhận biết sự di chuyển và cấu tạo cơ thể đơn bào của nguyên sinh vật.",
      "Hiểu vai trò của vi sinh vật trong tự nhiên và đời sống con người.",
    ],
    materials: ["Mẫu sữa chua loãng", "Mẫu nước ao hồ", "Ống nhỏ giọt & lam kính", "Kính hiển vi quang học"],
  },

  // ===== TOÁN 6 =====
  {
    id: "toan6-tinh-doi-xung",
    subjectId: "toan",
    branchId: "hinh-hoc",
    illustration: "symmetry",
    title: "Khám phá tính đối xứng của hình phẳng",
    description:
      "Thao tác gấp hình, vẽ trục đối xứng và xoay 180° quanh tâm để nhận diện hình có trục và tâm đối xứng.",
    textbookRef: "HK1 • Chương V • Bài 21 (Hình có trục đối xứng), Bài 22 (Hình có tâm đối xứng)",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "10 phút",
    objectives: [
      "Xác định đúng số trục đối xứng của hình vuông, hình chữ nhật, tam giác đều, hình tròn.",
      "Kiểm tra tâm đối xứng bằng phép quay nửa vòng (180°) trực quan.",
      "Nhận biết tính đối xứng trong kiến trúc và tự nhiên.",
    ],
    materials: ["Bảng lưới tọa độ tương tác", "Các hình phẳng đa giác", "Công cụ gấp & xoay 180°"],
  },
  {
    id: "toan6-xac-suat-thuc-nghiem",
    subjectId: "toan",
    branchId: "xac-suat",
    illustration: "probability",
    title: "Thí nghiệm xác suất thực nghiệm",
    description:
      "Thực hiện tung đồng xu, gieo xúc xắc nhiều lần và quan sát biểu đồ tần suất hội tụ về xác suất lý thuyết.",
    textbookRef: "HK2 • Chương IX • Bài 42 (Kết quả có thể và sự kiện), Bài 43 (Xác suất thực nghiệm)",
    difficulty: "Trung bình",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Liệt kê được các kết quả có thể xảy ra của phép thử ngẫu nhiên.",
      "Tính xác suất thực nghiệm của một sự kiện qua số lần thực hiện thí nghiệm.",
      "Quan sát sự ổn định của xác suất thực nghiệm khi tăng số lần thử.",
    ],
    materials: ["Đồng xu mô phỏng", "Xúc xắc 6 mặt", "Bảng thống kê & biểu đồ cột tự động"],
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
