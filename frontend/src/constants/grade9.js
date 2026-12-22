export const GRADE_9_INFO = {
  grade: "9",
  title: "Khoa học Tự nhiên & Toán",
  subtitle:
    "Chọn môn học bên dưới để khám phá các bài học và thí nghiệm mô phỏng trực quan dành cho học sinh Lớp 9, xây dựng theo định hướng Chương trình GDPT 2018.",
  curriculumBadge: "Chương trình THCS • Lớp 9",
};

export const GRADE_9_MAIN_SUBJECTS = [
  {
    id: "khtn",
    slug: "khtn",
    name: "Khoa học tự nhiên",
    shortLabel: "KHTN 9",
    description:
      "Tổng hợp các thí nghiệm mô phỏng về chuyển hóa cơ năng, định luật Ohm, cảm ứng điện từ, quang học, dãy hoạt động hóa học của kim loại, các nhóm hợp chất hữu cơ và cơ sở di truyền học.",
    subSubjectTags: [
      { id: "vat-ly", label: "Vật lý", badgeClass: "bg-sky-100 text-sky-800" },
      { id: "hoa-hoc", label: "Hóa học", badgeClass: "bg-orange-100 text-orange-800" },
      { id: "sinh-hoc", label: "Sinh học", badgeClass: "bg-emerald-100 text-emerald-800" },
    ],
    highlights: [
      "Động năng – thế năng – chuyển hóa cơ năng, định luật Ohm, cảm ứng điện từ & khúc xạ, lăng kính, thấu kính",
      "Khảo sát an toàn dãy hoạt động hóa học kim loại (Mg, Zn, Fe, Cu) & các hoạt động riêng về hợp chất hữu cơ",
      "Quy luật di truyền Mendel, tái bản DNA – phiên mã – dịch mã và phân bào nguyên phân, giảm phân",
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
      "Ứng dụng tỉ số lượng giác của góc nhọn, khảo sát góc nội tiếp trong đường tròn, tách bạch đồ thị hàm số y = ax² với phương trình bậc hai, không gian mẫu xác suất và các khối tròn xoay.",
    subSubjectTags: [
      { id: "dai-so", label: "Parabol & Xác suất", badgeClass: "bg-amber-100 text-amber-800" },
      { id: "hinh-hoc", label: "Lượng giác, Đường tròn & Khối", badgeClass: "bg-violet-100 text-violet-800" },
    ],
    highlights: [
      "Tỉ số lượng giác của góc nhọn trong tam giác vuông & thực hành đo chiều cao bằng giác kế",
      "Đường tròn, điều kiện cung bị chắn của góc nội tiếp – góc ở tâm và tứ giác nội tiếp",
      "Hàm số y = ax² (a ≠ 0), phương trình bậc hai, không gian mẫu xác suất & hình trụ, hình nón, hình cầu",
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
    title: "Động năng, thế năng và sự chuyển hóa cơ năng",
    description:
      "Thả con lắc hoặc xe trượt trên máng cong để theo dõi biểu đồ động năng, thế năng trọng trường và tổng năng lượng trong hai chế độ: bỏ qua ma sát và có lực ma sát chuyển hóa cơ năng thành nhiệt năng.",
    textbookRef: "KHTN 9 • Động năng – Thế năng – Cơ năng",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Tính đúng động năng W_đ = (1/2)·m·v² và thế năng trọng trường W_t = P·h = m·g·h theo đơn vị chuẩn SI (m tính bằng kg, v tính bằng m/s, độ cao h so với mốc chọn thế năng tính bằng m; năng lượng tính bằng joule – J).",
      "Quan sát sự chuyển hóa qua lại giữa động năng và thế năng; kiểm chứng khi bỏ qua ma sát và lực cản, cơ năng W = W_đ + W_t được bảo toàn.",
      "Hiểu đúng bản chất bảo toàn năng lượng khi có ma sát: cơ năng của vật giảm dần không phải tự biến mất mà đã chuyển hóa thành nội năng (nhiệt năng) làm nóng vật và môi trường tiếp xúc, nên tổng năng lượng toàn phần vẫn không đổi.",
    ],
    materials: [
      "Máng trượt cong có vạch chọn mốc độ cao h = 0 & con lắc đơn mô phỏng",
      "Biểu đồ cột thời gian thực gồm: Động năng (W_đ), Thế năng (W_t), Nhiệt năng hao phí (Q) và Tổng năng lượng",
      "Thanh trượt điều chỉnh khối lượng m (kg), độ cao ban đầu h (m) và hệ số ma sát",
    ],
  },
  {
    id: "khtn9-dinh-luat-ohm",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "ohm-circuit",
    title: "Định luật Ohm, đoạn mạch nối tiếp – song song, công suất & điện năng",
    description:
      "Khảo sát sự phụ thuộc của cường độ dòng điện vào hiệu điện thế trên dây dẫn kim loại ở nhiệt độ ổn định, lắp đoạn mạch điện trở nối tiếp – song song và phân biệt công suất điện với năng lượng điện tiêu thụ.",
    textbookRef: "KHTN 9 • Định luật Ohm, đoạn mạch nối tiếp/song song, công suất điện",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Kiểm chứng định luật Ohm I = U / R (hay U = I · R, với U tính bằng V, I tính bằng A, R tính bằng Ω) kèm điều kiện áp dụng cho vật dẫn kim loại khi nhiệt độ được giữ gần như không đổi.",
      "Kiểm chứng công thức cường độ dòng điện, hiệu điện thế và điện trở tương đương của đoạn mạch nối tiếp (R_tđ = R₁ + R₂) và đoạn mạch song song (1/R_tđ = 1/R₁ + 1/R₂).",
      "Phân biệt rõ công suất điện P = U · I = I² · R = U² / R (đặc trưng cho tốc độ tiêu thụ năng lượng điện, đơn vị W, kW, đo bằng oát kế) với năng lượng điện tiêu thụ W = P · t = U · I · t (tổng điện năng tiêu thụ trong thời gian t, đơn vị J hoặc kWh trên công tơ điện, với 1 kWh = 3 600 000 J).",
    ],
    materials: [
      "Nguồn điện một chiều điều chỉnh hiệu điện thế U (0 – 12 V)",
      "Các điện trở mẫu hợp kim ổn định nhiệt R₁, R₂ (Ω) và biến trở con chạy",
      "Ampe kế (mắc nối tiếp), Vôn kế (mắc song song), đồng hồ đo thời gian t (s)",
      "Oát kế đo công suất điện (W) & mô hình công tơ điện đo điện năng tiêu thụ (kWh)",
    ],
    safetyNote:
      "Không tăng hiệu điện thế vượt quá giá trị định mức của điện trở mẫu để tránh làm điện trở nóng lên quá mức (vừa mất an toàn nhiệt, vừa làm giá trị R thay đổi theo nhiệt độ gây sai lệch khi nghiệm định luật Ohm).",
  },
  {
    id: "khtn9-cam-ung-dien-tu",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "electromagnetic-induction",
    title: "Hiện tượng cảm ứng điện từ và nguyên tắc tạo dòng điện xoay chiều",
    description:
      "Khảo sát các trường hợp có và không có dòng điện cảm ứng trong cuộn dây dẫn kín để rút ra điều kiện biến thiên số đường sức từ (từ thông), từ đó tìm hiểu cách tạo dòng điện xoay chiều.",
    textbookRef: "KHTN 9 • Cảm ứng điện từ và dòng điện xoay chiều",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Xác định đúng điều kiện xuất hiện dòng điện cảm ứng trong cuộn dây dẫn kín là số đường sức từ xuyên qua tiết diện của cuộn dây biến thiên (từ thông qua mạch kín biến thiên theo thời gian).",
      "Khẳng định rõ nếu chỉ đặt nam châm đứng yên gần hoặc nằm yên bên trong cuộn dây (hoặc cho cả nam châm và cuộn dây chuyển động cùng vận tốc sao cho số đường sức từ qua cuộn dây không đổi) thì không xuất hiện dòng điện cảm ứng; ngược lại, đóng/ngắt dòng điện qua nam châm điện đứng yên đặt cạnh cuộn dây kín vẫn tạo ra dòng điện cảm ứng do từ thông biến thiên.",
      "Giải thích sự đổi chiều luân phiên của dòng điện cảm ứng xoay chiều khi cho khung dây dẫn kín quay đều trong từ trường của nam châm (số đường sức từ xuyên qua tiết diện khung dây luân phiên tăng – giảm).",
    ],
    materials: [
      "Cuộn dây dẫn kín nhiều vòng nối với điện kế nhạy có vạch 0 ở giữa (hoặc hai đèn LED mắc song song ngược cực)",
      "Nam châm vĩnh cửu thẳng và nam châm điện có khóa K đóng/ngắt",
      "Mô hình khung dây dẫn quay trong từ trường có vành khuyên và chổi quét tạo dòng điện xoay chiều",
    ],
  },
  {
    id: "khtn9-quang-hoc-thau-kinh",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "optics-lens",
    title: "Khúc xạ, phản xạ toàn phần, tán sắc qua lăng kính & thấu kính",
    description:
      "Tách thành ba hoạt động quang học độc lập: khảo sát định luật khúc xạ và điều kiện phản xạ toàn phần, quan sát dải quang phổ liên tục qua lăng kính và phân biệt ảnh thật – ảnh ảo qua thấu kính.",
    textbookRef: "KHTN 9 • Khúc xạ ánh sáng, phản xạ toàn phần, lăng kính, thấu kính hội tụ/phân kì, đo tiêu cự, kính lúp",
    difficulty: "Nâng cao",
    stepsCount: 6,
    duration: "18 phút",
    activities: [
      {
        id: "khuc-xa-phan-xa-toan-phan",
        title: "Hoạt động 1: Khúc xạ ánh sáng và điều kiện phản xạ toàn phần",
        description:
          "Chiếu tia sáng đơn sắc qua mặt phân cách giữa không khí (chiết suất n ≈ 1) và bản bán trụ thủy tinh/nước, đo góc tới i và góc khúc xạ r (đều đo so với pháp tuyến NN') để kiểm chứng sin i / sin r = n₂ / n₁. Khi chiếu ngược từ thủy tinh/nước ra không khí (n₁ > n₂), tăng dần góc tới i vượt góc tới hạn i_th (sin i_th = n₂ / n₁) để quan sát hiện tượng phản xạ toàn phần.",
      },
      {
        id: "tan-sac-lang-kinh",
        title: "Hoạt động 2: Tán sắc ánh sáng trắng qua lăng kính",
        description:
          "Chiếu chùm tia sáng trắng hẹp qua lăng kính tam giác lên màn chắn để quan sát dải màu biến thiên liên tục từ đỏ đến tím (tia đỏ bị lệch ít nhất, tia tím bị lệch nhiều nhất — lưu ý quang phổ ánh sáng trắng là một dải màu chuyển tiếp liên tục, không phải chỉ gồm 7 màu rời rạc).",
      },
      {
        id: "thau-kinh-hoi-tu-phan-ki",
        title: "Hoạt động 3: Tạo ảnh qua thấu kính hội tụ, thấu kính phân kì và kính lúp",
        description:
          "Thay đổi khoảng cách vật d đối với thấu kính hội tụ (tiêu cự f) và thấu kính phân kì để phân biệt: ảnh thật (chùm tia ló hội tụ thực sự, hứng được trên màn chắn, ngược chiều với vật, xuất hiện ở thấu kính hội tụ khi d > f) và ảnh ảo (không hứng được trên màn chắn, cùng chiều với vật, xuất hiện ở thấu kính hội tụ khi d < f — nguyên lý kính lúp, hoặc luôn tạo bởi thấu kính phân kì với mọi vật thật).",
      },
    ],
    objectives: [
      "Đo đúng góc tới i, góc khúc xạ r so với pháp tuyến, vận dụng tỉ số chiết suất và nêu đủ hai điều kiện xảy ra phản xạ toàn phần (ánh sáng truyền từ môi trường chiết suất lớn sang môi trường chiết suất nhỏ hơn n₁ > n₂ và góc tới i ≥ i_th).",
      "Giải thích sự tán sắc ánh sáng trắng qua lăng kính tạo thành dải màu biến thiên liên tục từ đỏ đến tím do chiết suất của chất làm lăng kính tăng dần từ ánh sáng đỏ đến ánh sáng tím.",
      "Phân biệt rạch ròi ảnh thật (hứng được trên màn) và ảnh ảo (không hứng được trên màn) tạo bởi thấu kính hội tụ và thấu kính phân kì, cũng như phương pháp đo tiêu cự thấu kính hội tụ.",
    ],
    materials: [
      "Đèn chiếu tia sáng đơn sắc và khe sáng trắng hẹp kèm bàn chia độ có đường pháp tuyến NN'",
      "Bản bán trụ thủy tinh / khay nước trong suốt & lăng kính tam giác thủy tinh",
      "Giá quang học gắn thấu kính hội tụ, thấu kính phân kì, vật sáng hình chữ F & màn hứng ảnh",
    ],
    safetyNote:
      "Tuyệt đối không nhìn trực tiếp vào chùm tia laser và không dùng thấu kính hội tụ hoặc kính lúp để nhìn trực tiếp hay hội tụ ánh nắng Mặt Trời vào mắt, da hoặc vật dễ cháy.",
  },

  // ===== KHTN 9 — HÓA HỌC =====
  {
    id: "khtn9-day-hoat-dong-kim-loai",
    subjectId: "khtn",
    branchId: "hoa-hoc",
    illustration: "metal-reactivity",
    title: "Khảo sát dãy hoạt động hóa học của kim loại",
    description:
      "Sử dụng bộ mẫu kim loại an toàn và thống nhất (Mg, Zn, Fe, Cu) trong hai hoạt động thí nghiệm: so sánh mức độ phản ứng với dung dịch acid HCl loãng và phản ứng kim loại đẩy kim loại yếu hơn ra khỏi dung dịch muối.",
    textbookRef: "Chương 6 • Bài 18 (Tính chất chung của kim loại), Bài 19 (Dãy hoạt động hóa học)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    activities: [
      {
        id: "kim-loai-voi-hcl",
        title: "Hoạt động 1: So sánh phản ứng của Mg, Zn, Fe, Cu với dung dịch HCl loãng",
        description:
          "Cho lần lượt các mảnh kim loại đã làm sạch bề mặt gồm Mg, Zn, Fe và Cu vào 4 ống nghiệm chứa cùng thể tích dung dịch HCl 1 M: Mg sủi bọt khí H₂ rất mạnh; Zn sủi bọt khí khá mạnh; Fe sủi bọt khí chậm hơn tạo dung dịch FeCl₂ lục nhạt; riêng Cu không xảy ra phản ứng (không có bọt khí thoát ra).",
      },
      {
        id: "kim-loai-voi-muoi",
        title: "Hoạt động 2: Phản ứng kim loại tác dụng với dung dịch muối (Fe, Cu, AgNO₃)",
        description:
          "Nhúng đinh Fe sạch vào dung dịch CuSO₄ (xuất hiện lớp Cu màu đỏ bám lên đinh sắt, màu xanh lam dung dịch nhạt dần) và đối chứng nhúng dây Cu vào dung dịch FeSO₄ (không xảy ra phản ứng); tiếp tục nhúng dây Cu vào dung dịch AgNO₃ (tinh thể Ag màu xám bạc bám ngoài dây đồng, dung dịch chuyển sang màu xanh lam của Cu(NO₃)₂).",
      },
    ],
    objectives: [
      "Sắp xếp được dãy mức độ hoạt động hóa học giảm dần từ thực nghiệm: Mg > Zn > Fe > (H) > Cu > Ag dựa trên khả năng đẩy hydrogen khỏi dung dịch acid loãng và đẩy kim loại yếu hơn khỏi dung dịch muối.",
      "Nhận biết đúng cả các trường hợp có phản ứng và các trường hợp không xảy ra phản ứng (như Cu + HCl loãng hoặc Cu + dung dịch FeSO₄ không phản ứng).",
      "Giải thích vì sao không dùng các kim loại kiềm hoạt động rất mạnh (như Na, K, Ca) trong thí nghiệm đẩy kim loại khỏi dung dịch muối hoặc cho vào dung dịch acid (do phản ứng mãnh liệt với nước/acid gây nguy hiểm cháy nổ).",
    ],
    materials: [
      "Mẫu các kim loại đã đánh sạch lớp oxide bề mặt: mảnh Mg, viên Zn, đinh Fe, dây Cu",
      "Dung dịch acid HCl loãng (1 M)",
      "Các dung dịch muối: CuSO₄, FeSO₄ và AgNO₃",
      "Giá để ống nghiệm, ống nhỏ giọt & kẹp gắp mẫu kim loại",
    ],
    safetyNote:
      "An toàn hóa chất: Không đưa kim loại kiềm như Sodium (Na) vào thí nghiệm tác dụng với dung dịch acid HCl hay bộ thực hành cơ bản của học sinh vì phản ứng tỏa nhiệt gây nổ bắn hóa chất rất nguy hiểm. Khi thao tác với HCl, CuSO₄ và AgNO₃ cần đeo kính bảo hộ, găng tay (AgNO₃ dính vào da sẽ để lại vết đen khó rửa).",
  },
  {
    id: "khtn9-hop-chat-huu-co",
    subjectId: "khtn",
    branchId: "hoa-hoc",
    illustration: "organic-chemistry",
    title: "Khảo sát các hợp chất hữu cơ tiêu biểu (Hydrocarbon & Dẫn xuất)",
    description:
      "Tách thành năm hoạt động độc lập theo đúng nhóm chức và điều kiện phản ứng: so sánh Alkane – Alkene, tính chất Ethanol, tính acid của Acetic acid, phản ứng Ester hóa và phản ứng nhận biết riêng của Glucose.",
    textbookRef: "Chương 7 (Bài 22–24: Alkane, Alkene), Chương 8 (Bài 26–27: Alcohol, Acetic acid), Chương 9 (Bài 29: Glucose)",
    difficulty: "Nâng cao",
    stepsCount: 6,
    duration: "18 phút",
    activities: [
      {
        id: "alkane-va-alkene",
        title: "Hoạt động 1: Cấu tạo và phản ứng của Alkane (CH₄) & Alkene (C₂H₄)",
        description:
          "Lắp mô hình phân tử methane CH₄ (chỉ có liên kết đơn) và ethylene C₂H₄ (có một liên kết đôi C=C); quan sát phản ứng cháy tạo CO₂, H₂O và dẫn từng khí qua dung dịch nước bromine màu da cam: ethylene C₂H₄ làm mất màu nước bromine (phản ứng cộng vào liên kết đôi), còn methane CH₄ không làm mất màu nước bromine.",
      },
      {
        id: "ethylic-alcohol",
        title: "Hoạt động 2: Tính chất của Ethylic alcohol / Ethanol (C₂H₅OH)",
        description:
          "Quan sát tính tan vô hạn trong nước, phản ứng cháy với ngọn lửa xanh nhạt tỏa nhiều nhiệt và mô phỏng phản ứng của ethanol khan với kim loại Na giải phóng khí H₂ (2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑) do có nhóm -OH.",
      },
      {
        id: "acetic-acid",
        title: "Hoạt động 3: Tính chất acid của Acetic acid (CH₃COOH)",
        description:
          "Thử dung dịch acetic acid với quỳ tím (chuyển sang màu đỏ nhạt) và cho tác dụng với mẩu đá vôi CaCO₃ để quan sát hiện tượng sủi bọt khí CO₂ (2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + H₂O + CO₂↑).",
      },
      {
        id: "phan-ung-ester-hoa",
        title: "Hoạt động 4: Phản ứng Ester hóa tạo Ethyl acetate",
        description:
          "Đun cách thủy hỗn hợp ethylic alcohol (C₂H₅OH) và acetic acid (CH₃COOH) có mặt xúc tác H₂SO₄ đặc (phản ứng thuận nghịch), sau đó làm lạnh và thêm dung dịch NaCl bão hòa để tách lớp ester ethyl acetate (CH₃COOC₂H₅) nhẹ hơn nước, ít tan và có mùi thơm đặc trưng.",
      },
      {
        id: "nhan-biet-glucose",
        title: "Hoạt động 5: Tính chất và phản ứng tráng bạc của Glucose (C₆H₁₂O₆)",
        description:
          "Hòa tan glucose trong nước rồi nhỏ vào ống nghiệm chứa dung dịch AgNO₃ trong NH₃ dư, đun nóng nhẹ trong cốc nước nóng (60–70 °C) để quan sát lớp bạc kim loại (Ag) sáng bóng bám trên thành ống nghiệm — lưu ý trong các chất khảo sát ở trên, chỉ glucose có phản ứng tráng bạc.",
      },
    ],
    objectives: [
      "Phân biệt được cấu tạo phân tử và nhận biết ethylene (alkene) so với methane (alkane) bằng dung dịch nước bromine.",
      "Trình bày đúng tính chất đặc trưng của ethylic alcohol, acetic acid và nêu đủ chất tham gia, điều kiện xúc tác H₂SO₄ đặc, đun nóng và sản phẩm ethyl acetate của phản ứng ester hóa.",
      "Thực hiện đúng điều kiện phản ứng tráng bạc để nhận biết dung dịch glucose bằng AgNO₃/NH₃ khi đun nóng nhẹ, không gán nhầm phản ứng tráng bạc cho alkane, alkene, ethanol hay acetic acid.",
    ],
    materials: [
      "Bộ lắp ráp mô hình phân tử rỗng – đặc 3D (CH₄, C₂H₄, C₂H₅OH, CH₃COOH)",
      "Khí CH₄, khí C₂H₄ & ống nghiệm chứa dung dịch nước bromine loãng",
      "Ethylic alcohol (C₂H₅OH), dung dịch acetic acid (CH₃COOH), giấy quỳ tím & đá vôi CaCO₃",
      "Bộ mô phỏng đun cách thủy ester hóa (có xúc tác H₂SO₄ đặc & dung dịch NaCl bão hòa)",
      "Dung dịch glucose (C₆H₁₂O₆) & thuốc thử AgNO₃ trong dung dịch NH₃ loãng",
    ],
    safetyNote:
      "Cảnh báo an toàn nghiêm ngặt: Hơi bromine rất độc với đường hô hấp, H₂SO₄ đặc gây bỏng hóa chất nặng và ethanol rất dễ bắt cháy. Các phản ứng với nước bromine, Na kim loại và ester hóa dùng H₂SO₄ đặc chỉ thực hiện trên môi trường mô phỏng ảo (hoặc giáo viên biểu diễn trong tủ hút chuẩn an toàn, đun cách thủy).",
  },

  // ===== KHTN 9 — SINH HỌC =====
  {
    id: "khtn9-di-truyen-mendel",
    subjectId: "khtn",
    branchId: "sinh-hoc",
    illustration: "mendel-genetics",
    title: "Thí nghiệm lai đậu Hà Lan và các quy luật di truyền Mendel",
    description:
      "Mô phỏng phép lai một cặp tính trạng và hai cặp tính trạng ở đậu Hà Lan, lập sơ đồ lai Punnett để phân biệt tỉ lệ kiểu gene với tỉ lệ kiểu hình và kiểm tra các điều kiện nghiệm đúng của tỉ lệ 3:1 và 9:3:3:1.",
    textbookRef: "Chương 11 • Bài 37 (Các quy luật di truyền của Mendel)",
    difficulty: "Trung bình",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Phân biệt chính xác các khái niệm: tính trạng, allele trội – allele lặn, kiểu gene (đồng hợp trội AA, dị hợp Aa, đồng hợp lặn aa) và kiểu hình biểu hiện ra bên ngoài.",
      "Giải thích được ở F₂ của phép lai một cặp tính trạng (P thuần chủng AA × aa, F₁: Aa tự thụ phấn), tỉ lệ kiểu gene là 1AA : 2Aa : 1aa và tỉ lệ kiểu hình chỉ xấp xỉ 3 trội : 1 lặn khi thỏa mãn điều kiện allele trội là trội hoàn toàn, sức sống các giao tử/hợp tử như nhau và số lượng cá thể con lai F₂ đủ lớn.",
      "Nêu rõ điều kiện để xuất hiện tỉ lệ phân li kiểu hình xấp xỉ 9:3:3:1 ở F₂ trong phép lai hai cặp tính trạng (AaBb × AaBb): ngoài trội hoàn toàn và cỡ mẫu thống kê lớn, hai cặp allele quy định hai tính trạng phải nằm trên hai cặp nhiễm sắc thể tương đồng khác nhau (phân li độc lập).",
    ],
    materials: [
      "Mô hình lai cây đậu Hà Lan thuần chủng (màu hạt vàng/xanh, vỏ hạt trơn/nhăn)",
      "Khung lập bảng giao tử và sơ đồ Punnett (2×2 và 4×4) phân tách rõ kiểu gene – kiểu hình",
      "Bộ mô phỏng gieo ngẫu nhiên cỡ mẫu F₂ nhỏ (20 hạt) và cỡ mẫu lớn (1000+ hạt) để so sánh độ hội tụ về tỉ lệ lý thuyết",
    ],
  },
  {
    id: "khtn9-dna-phien-ma-dich-ma",
    subjectId: "khtn",
    branchId: "sinh-hoc",
    illustration: "dna-helix",
    title: "Cấu trúc, tái bản DNA, phiên mã, dịch mã & đột biến gene",
    description:
      "Thực hành lắp ráp hai mạch ngược chiều của DNA, phân biệt mạch khuôn (3'→5') với mạch mã hóa (5'→3') khi phiên mã tổng hợp mRNA theo chiều 5'→3' và mô phỏng ribosome dịch mã từng bộ ba codon.",
    textbookRef: "Chương 11 • Bài 38 (Nucleic acid & gene), Bài 39 (Tái bản DNA & phiên mã), Bài 40 (Dịch mã), Bài 41 (Đột biến gene)",
    difficulty: "Nâng cao",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Mô tả đúng cấu trúc xoắn kép gồm hai mạch polynucleotide song song ngược chiều (3'→5' và 5'→3') liên kết theo nguyên tắc bổ sung (A liên kết với T, G liên kết với C) và cơ chế tái bản DNA theo nguyên tắc bổ sung, bán bảo toàn.",
      "Phân biệt rõ mạch khuôn của gene (chiều 3'→5', được enzyme dùng làm khuôn phiên mã) với mạch mã hóa (chiều 5'→3'): phân tử RNA được tổng hợp theo chiều 5'→3' theo nguyên tắc bổ sung A_khuôn – U_RNA, T_khuôn – A_RNA, G_khuôn – C_RNA, C_khuôn – G_RNA.",
      "Giải thích được khái niệm bộ ba mã sao (codon) trên mRNA, vai trò của ribosome và tRNA (mang anticodon khớp bổ sung với codon) trong quá trình dịch mã tổng hợp chuỗi polypeptide, cũng như sự thay đổi trình tự amino acid khi xảy ra đột biến điểm (mất, thêm, thay thế một cặp nucleotide).",
    ],
    materials: [
      "Mô hình phân tử DNA hai mạch có đánh dấu rõ đầu 3' và đầu 5'",
      "Bộ nucleotide tự do cho tái bản DNA (A, T, G, C) và cho phiên mã RNA (A, U, G, C)",
      "Mô phỏng phức hợp ribosome trượt theo chiều 5'→3' trên mRNA, các phân tử tRNA gắn amino acid & bảng mã di truyền",
    ],
  },
  {
    id: "khtn9-nguyen-phan-giam-phan",
    subjectId: "khtn",
    branchId: "sinh-hoc",
    illustration: "cell-division",
    title: "Nhiễm sắc thể và quá trình phân bào nguyên phân, giảm phân",
    description:
      "Theo dõi diễn biến của nhiễm sắc thể qua các kì của nguyên phân (1 lần phân bào) và giảm phân (2 lần phân bào liên tiếp), phân biệt tế bào lưỡng bội (2n) – đơn bội (n) cũng như sự khác biệt khi hình thành giao tử đực và giao tử cái.",
    textbookRef: "Chương 12 • Bài 42 (Nhiễm sắc thể và bộ nhiễm sắc thể), Bài 43 (Nguyên phân và giảm phân)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Phân biệt được bộ nhiễm sắc thể lưỡng bội (2n, tồn tại thành từng cặp tương đồng ở tế bào sinh dưỡng) và bộ nhiễm sắc thể đơn bội (n, ở giao tử).",
      "So sánh chính xác số lần nhân đôi NST và số lần phân bào: Nguyên phân gồm 1 lần nhân đôi NST và 1 lần phân bào, từ 1 tế bào mẹ (2n) tạo ra 2 tế bào con có bộ NST (2n) giống hệt nhau và giống tế bào mẹ; Giảm phân xảy ra ở tế bào sinh dục chín (2n), gồm 1 lần nhân đôi NST nhưng có 2 lần phân bào liên tiếp (Giảm phân I và Giảm phân II) tạo ra 4 tế bào con có bộ NST đơn bội (n).",
      "Tránh ngộ nhận mọi quá trình giảm phân đều tạo ra 4 giao tử chức năng giống hệt nhau: các tế bào đơn bội (n) có thể khác nhau về tổ hợp NST (tạo biến dị tổ hợp), và ở động vật quá trình tạo tinh trùng từ 1 tế bào sinh tinh cho 4 tinh trùng chức năng nhưng quá trình tạo trứng từ 1 tế bào sinh trứng chỉ cho 1 tế bào trứng (giao tử chức năng) cùng 3 thể cực bị tiêu biến.",
    ],
    materials: [
      "Mô hình tế bào động vật/thực vật có bộ NST 2n = 4 phân biệt màu theo nguồn gốc bố/mẹ",
      "Thanh điều khiển từng giai đoạn: Kì trung gian, Nguyên phân (4 kì) và Giảm phân I – Giảm phân II",
      "Sơ đồ đối chiếu kết quả phát sinh giao tử đực (4 tinh trùng) và giao tử cái (1 trứng + 3 thể cực)",
    ],
  },

  // ===== TOÁN 9 =====
  {
    id: "toan9-he-thuc-luong-tam-giac",
    subjectId: "toan",
    branchId: "hinh-hoc",
    illustration: "trig-height",
    title: "Tỉ số lượng giác của góc nhọn & ứng dụng đo chiều cao",
    description:
      "Chọn góc nhọn α (0° < α < 90°) trong tam giác vuông để xác định đúng cạnh đối, cạnh kề, cạnh huyền, kiểm chứng các tỉ số sin, cos, tan, cot và vận dụng giác kế đo gián tiếp chiều cao công trình.",
    textbookRef: "Chương IV • Bài 11 (Tỉ số lượng giác góc nhọn), Bài 12 (Hệ thức cạnh – góc & thực hành tính chiều cao)",
    difficulty: "Trung bình",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Xác định đúng đối với một góc nhọn α (0° < α < 90°) được chọn trong tam giác vuông: cạnh huyền (đối diện góc vuông), cạnh đối (đối diện góc nhọn α) và cạnh kề (kề với góc nhọn α, không phải cạnh huyền) — hiểu rằng khi đổi sang góc nhọn phụ (90° - α) thì vai trò cạnh đối và cạnh kề hoán đổi cho nhau.",
      "Áp dụng chính xác định nghĩa sin α = đối / huyền, cos α = kề / huyền, tan α = đối / kề, cot α = kề / đối (chỉ xét cho góc nhọn trong tam giác vuông ở chương trình Toán 9) và các hệ thức tính cạnh góc vuông theo cạnh huyền hoặc cạnh góc vuông kia.",
      "Thiết lập đúng công thức đo chiều cao tháp trên mặt đất phẳng ngang bằng giác kế đặt cách chân tháp khoảng cách d, chiều cao đặt ống ngắm giác kế h₀ và góc nâng α: H = d · tan α + h₀.",
    ],
    materials: [
      "Tam giác vuông động cho phép chuyển đổi góc nhọn đang xét (góc B hoặc góc C) kèm nhãn màu Cạnh đối – Cạnh kề – Cạnh huyền",
      "Giác kế ảo đo góc nâng / góc hạ có hiển thị chiều cao chân đế giác kế h₀",
      "Thước đo khoảng cách mặt đất d (m) và bảng tính lượng giác đối chiếu",
    ],
  },
  {
    id: "toan9-duong-tron-goc-noi-tiep",
    subjectId: "toan",
    branchId: "hinh-hoc",
    illustration: "circle-angles",
    title: "Đường tròn, góc ở tâm, góc nội tiếp và tứ giác nội tiếp",
    description:
      "Di chuyển đỉnh góc nội tiếp trên đường tròn để kiểm chứng mối liên hệ giữa số đo góc nội tiếp và góc ở tâm cùng chắn một cung nhỏ, đồng thời khảo sát sự thay đổi khi đỉnh góc di chuyển sang cung nhỏ.",
    textbookRef: "Chương V (Bài 13–17: Đường tròn) & Chương IX (Bài 27: Góc nội tiếp, Bài 28: Đường tròn ngoại tiếp, nội tiếp)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Kiểm chứng định lí kèm đầy đủ điều kiện: trong một đường tròn, số đo của góc nội tiếp bằng nửa số đo của cung bị chắn; góc nội tiếp chỉ bằng nửa góc ở tâm (0° < ∠AOB ≤ 180°) khi hai góc cùng chắn một cung nhỏ AB (hoặc góc nội tiếp chắn nửa đường tròn có số đo bằng 90°).",
      "Phân biệt rõ vị trí đỉnh M trên cung lớn AB và trên cung nhỏ AB: khi M nằm trên cung lớn AB, ∠AMB chắn cung nhỏ AB nên ∠AMB = (1/2)·∠AOB; khi kéo M sang nằm trên cung nhỏ AB, lúc này ∠AMB chắn cung lớn AB (số đo 360° - sđ cung nhỏ AB) nên trở thành góc tù có số đo 180° - (1/2)·∠AOB (bù với góc nội tiếp chắn cung nhỏ).",
      "Vận dụng kết quả trên để kiểm chứng tổng hai góc đối diện của một tứ giác nội tiếp đường tròn luôn bằng 180° và xác định tâm đường tròn ngoại tiếp, nội tiếp tam giác và đa giác đều.",
    ],
    materials: [
      "Đường tròn tâm O tương tác có tô màu phân biệt cung nhỏ AB và cung lớn AB",
      "Bộ hiển thị trực tiếp số đo góc ở tâm ∠AOB, số đo cung bị chắn và số đo góc nội tiếp ∠AMB",
      "Công cụ dựng tiếp tuyến đường tròn, tứ giác nội tiếp và đa giác đều nội tiếp",
    ],
  },
  {
    id: "toan9-parabol-phuong-trinh",
    subjectId: "toan",
    branchId: "dai-so",
    illustration: "parabola-graph",
    title: "Đồ thị hàm số y = ax² (a ≠ 0) và phương trình bậc hai một ẩn",
    description:
      "Tách bạch hai mô hình toán học đúng chương trình Toán 9: khảo sát riêng đồ thị parabol y = ax² (a ≠ 0) theo tham số a và khảo sát nghiệm phương trình bậc hai ax² + bx + c = 0 (a ≠ 0) theo biệt thức Δ cùng tương giao đồ thị.",
    textbookRef: "Chương VI • Bài 18 (Hàm số bậc hai y = ax² với a ≠ 0), Bài 19 (Phương trình bậc hai một ẩn)",
    difficulty: "Cơ bản",
    stepsCount: 5,
    duration: "15 phút",
    activities: [
      {
        id: "khao-sat-parabol",
        title: "Hoạt động 1: Khảo sát đồ thị hàm số y = ax² (với a ≠ 0)",
        description:
          "Điều chỉnh thanh trượt duy nhất của hệ số a (a ≠ 0) để quan sát parabol (P): y = ax² luôn đi qua gốc tọa độ O(0; 0), nhận trục tung Oy làm trục đối xứng, bề lõm quay lên trên khi a > 0 (O là điểm thấp nhất) và quay xuống dưới khi a < 0 (O là điểm cao nhất).",
      },
      {
        id: "phuong-trinh-bac-hai",
        title: "Hoạt động 2: Giải phương trình bậc hai ax² + bx + c = 0 (a ≠ 0) và minh họa tương giao",
        description:
          "Nhập hoặc điều chỉnh bộ ba hệ số a (a ≠ 0), b, c để tính biệt thức Δ = b² - 4ac: Δ > 0 phương trình có hai nghiệm phân biệt x₁,₂ = (-b ± √Δ)/(2a); Δ = 0 có nghiệm kép x₁ = x₂ = -b/(2a); Δ < 0 phương trình vô nghiệm thực. Minh họa hình học nhất quán với hàm số Lớp 9 qua số giao điểm của parabol (P): y = ax² và đường thẳng (d): y = -bx - c (vì ax² + bx + c = 0 ⇔ ax² = -bx - c).",
      },
    ],
    objectives: [
      "Không trộn lẫn mô hình hàm số y = ax² (chỉ có một tham số a ≠ 0, đỉnh tại gốc tọa độ O) với ba hệ số a, b, c của phương trình bậc hai tổng quát ax² + bx + c = 0 (a ≠ 0).",
      "Tính đúng biệt thức Δ = b² - 4ac (hoặc Δ' = b'² - ac), xác định số nghiệm, tính giá trị nghiệm theo công thức nghiệm và kiểm tra hệ thức Viète (x₁ + x₂ = -b/a, x₁·x₂ = c/a khi Δ ≥ 0).",
      "Liên hệ được số nghiệm thực của phương trình ax² + bx + c = 0 với số giao điểm (2, 1 hoặc 0 giao điểm) giữa parabol y = ax² và đường thẳng y = -bx - c trên mặt phẳng tọa độ Oxy.",
    ],
    materials: [
      "Tab 1 – Mặt phẳng tọa độ Oxy khảo sát riêng đồ thị parabol y = ax² với thanh trượt hệ số a ≠ 0",
      "Tab 2 – Bộ giải phương trình ax² + bx + c = 0 (a ≠ 0) với ba tham số a, b, c, bảng tính biệt thức Δ & hệ thức Viète",
      "Biểu diễn tương giao đồ thị giữa parabol (P): y = ax² và đường thẳng (d): y = -bx - c",
    ],
  },
  {
    id: "toan9-xac-suat-khong-gian-mau",
    subjectId: "toan",
    branchId: "dai-so",
    illustration: "probability",
    title: "Phép thử ngẫu nhiên, không gian mẫu và xác suất của biến cố",
    description:
      "Xác định rõ quy tắc phép thử (có hoàn lại hay không hoàn lại, có xét thứ tự hay không xét thứ tự) để liệt kê chính xác không gian mẫu Ω gồm các kết quả đồng khả năng và tính xác suất P(A) = n(A) / n(Ω).",
    textbookRef: "Chương VIII • Bài 25–26 (Phép thử ngẫu nhiên, không gian mẫu và xác suất)",
    difficulty: "Trung bình",
    stepsCount: 4,
    duration: "12 phút",
    activities: [
      {
        id: "hai-xuc-xac",
        title: "Hoạt động 1: Không gian mẫu 36 cặp có thứ tự khi gieo hai xúc xắc cân đối",
        description:
          "Gieo hai xúc xắc cân đối và đồng chất (phân biệt xúc xắc thứ nhất và xúc xắc thứ hai), lập bảng 6×6 để xác nhận không gian mẫu Ω gồm đúng 36 cặp kết quả có thứ tự (i; j) với i, j ∈ {1, 2, 3, 4, 5, 6} đồng khả năng (lưu ý (1; 2) và (2; 1) là hai kết quả khác nhau trong Ω).",
      },
      {
        id: "rut-qua-cau",
        title: "Hoạt động 2: Phân biệt rút có hoàn lại, rút lần lượt không hoàn lại và lấy đồng thời",
        description:
          "Từ hộp chứa các quả cầu có cùng kích thước và khối lượng được đánh số khác nhau, dùng sơ đồ cây để so sánh không gian mẫu Ω trong 3 quy tắc khác nhau: (a) lấy lần lượt 2 lần có hoàn lại (xét thứ tự, được lặp số); (b) lấy lần lượt 2 lần không hoàn lại (xét thứ tự (a; b) với a ≠ b); (c) lấy ngẫu nhiên đồng thời 2 quả cầu cùng lúc (không xét thứ tự {a; b}).",
      },
    ],
    objectives: [
      "Kiểm tra điều kiện các kết quả có thể của phép thử phải đồng khả năng (xúc xắc cân đối đồng chất; các quả cầu cùng kích thước và khối lượng) trước khi áp dụng công thức xác suất cổ điển P(A) = n(A) / n(Ω).",
      "Xác định đúng số phần tử n(Ω) = 36 khi gieo hai xúc xắc cân đối và đếm chính xác số kết quả thuận lợi n(A) cho biến cố (ví dụ tổng số chấm bằng 7 có 6 cặp kết quả thuận lợi nên P = 6/36 = 1/6).",
      "Phân biệt chính xác cách mô tả phần tử của không gian mẫu khi rút có hoàn lại với không hoàn lại, có thứ tự với không thứ tự để tránh đếm thừa hoặc đếm thiếu.",
    ],
    materials: [
      "Cặp xúc xắc 6 mặt cân đối, đồng chất phân biệt màu & bảng lưới không gian mẫu 6×6 (36 ô)",
      "Hộp quả cầu đồng chất đánh số kèm bộ chuyển chế độ: Có hoàn lại / Lần lượt không hoàn lại / Lấy đồng thời",
      "Sơ đồ cây tự động và bộ đếm kết quả thuận lợi n(A) / n(Ω)",
    ],
  },
  {
    id: "toan9-hinh-tru-non-cau",
    subjectId: "toan",
    branchId: "hinh-hoc",
    illustration: "solids-3d",
    title: "Hình trụ, hình nón và hình cầu trong thực tiễn",
    description:
      "Tạo lập hình trụ, hình nón, hình cầu bằng phép quay hình phẳng quanh trục cố định; khai triển phẳng mặt xung quanh và đáy của hình trụ, hình nón, đồng thời dùng mặt cắt 3D để khảo sát hình cầu và tính diện tích, thể tích.",
    textbookRef: "HK2 • Chương X • Bài 31 (Hình trụ và hình nón), Bài 32 (Hình cầu)",
    difficulty: "Cơ bản",
    stepsCount: 5,
    duration: "12 phút",
    activities: [
      {
        id: "khai-trien-hinh-tru-non",
        title: "Hoạt động 1: Khai triển phẳng và công thức của Hình trụ & Hình nón",
        description:
          "Hình trụ (bán kính đáy r, chiều cao h): khai triển mặt xung quanh thành hình chữ nhật kích thước (2πr × h) và hai đáy là hai hình tròn bán kính r (S_xq = 2πrh, V = πr²h). Hình nón (bán kính đáy r, chiều cao h, đường sinh l = √(r² + h²)): khai triển mặt xung quanh thành hình quạt tròn bán kính l có độ dài cung bằng chu vi đáy 2πr và một đáy là hình tròn bán kính r (S_xq = πrl, V = (1/3)πr²h).",
      },
      {
        id: "mo-hinh-hinh-cau",
        title: "Hoạt động 2: Minh họa 3D, mặt cắt và công thức của Hình cầu",
        description:
          "Quay nửa hình tròn tâm O bán kính R quanh đường kính cố định để tạo hình cầu (đường kính d = 2R); cắt hình cầu bởi mặt phẳng để quan sát mặt cắt luôn là hình tròn (lớn nhất là đường tròn lớn bán kính R khi mặt phẳng đi qua tâm O) và tính diện tích mặt cầu S = 4πR², thể tích hình cầu V = (4/3)πR³ — lưu ý mặt cầu không thể trải phẳng chính xác thành một hình khai triển phẳng không biến dạng.",
      },
    ],
    objectives: [
      "Mô tả đúng hình khai triển phẳng của hình trụ (mặt xung quanh là hình chữ nhật, hai đáy là hai hình tròn bằng nhau) và hình nón (mặt xung quanh là hình quạt tròn bán kính bằng đường sinh l, đáy là hình tròn).",
      "Hiểu rõ tính chất hình học rằng mặt cầu không thể trải phẳng chính xác thành một hình khai triển 2D (khác với mặt trụ và mặt nón), do đó sử dụng mô hình 3D, bán kính R, đường kính 2R và các mặt cắt phẳng để khảo sát hình cầu.",
      "Vận dụng đúng các công thức và đơn vị đo diện tích xung quanh, diện tích mặt cầu và thể tích của hình trụ (V = πr²h), hình nón (V = (1/3)πr²h) và hình cầu (S = 4πR², V = (4/3)πR³).",
    ],
    materials: [
      "Mô phỏng quay hình chữ nhật, tam giác vuông và nửa hình tròn quanh trục tạo khối tròn xoay 3D",
      "Công cụ khai triển phẳng (net 2D) dành riêng cho hình trụ, hình nón & công cụ mặt phẳng cắt 3D dành cho hình cầu",
      "Mô hình bình đong đối chiếu tỉ số thể tích (V_nón = 1/3 · V_trụ có cùng bán kính đáy và chiều cao)",
    ],
  },
];
