export const GRADE_8_INFO = {
  grade: "8",
  title: "Khoa học Tự nhiên, Công nghệ & Toán",
  subtitle:
    "Chọn môn học bên dưới để khám phá các bài học và thí nghiệm mô phỏng trực quan dành cho học sinh Lớp 8, xây dựng theo định hướng Chương trình GDPT 2018.",
  curriculumBadge: "Chương trình THCS • Lớp 8",
};

export const GRADE_8_MAIN_SUBJECTS = [
  {
    id: "khtn",
    slug: "khtn",
    name: "Khoa học tự nhiên",
    shortLabel: "KHTN 8",
    description:
      "Thực hành các thí nghiệm tách biệt về khối lượng riêng, áp suất chất lỏng, lực đẩy Archimedes, moment lực – đòn bẩy, mạch điện, truyền nhiệt – nở vì nhiệt cùng định luật bảo toàn khối lượng, nồng độ dung dịch, tốc độ phản ứng và các hợp chất vô cơ.",
    subSubjectTags: [
      { id: "vat-ly", label: "Vật lý", badgeClass: "bg-sky-100 text-sky-800" },
      { id: "hoa-hoc", label: "Hóa học", badgeClass: "bg-orange-100 text-orange-800" },
    ],
    highlights: [
      "Khối lượng riêng, áp suất chất lỏng, lực đẩy Archimedes, moment lực & truyền nhiệt – nở vì nhiệt",
      "Lắp mạch điện một chiều, quy tắc mắc ampe kế nối tiếp, vôn kế song song và bảo vệ chống đoản mạch",
      "Bảo toàn khối lượng trong hệ kín, pha dung dịch C% – C_M, tốc độ phản ứng & tính chất Acid – Base – Oxide – Muối",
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
      "Khám phá phương pháp chiếu góc thứ nhất trong vẽ kỹ thuật với ba hình chiếu vuông góc và mô phỏng tỉ số truyền, cơ cấu biến đổi chuyển động trong cơ khí.",
    subSubjectTags: [
      { id: "ve-ky-thuat", label: "Vẽ kỹ thuật", badgeClass: "bg-amber-100 text-amber-800" },
      { id: "co-khi", label: "Cơ khí", badgeClass: "bg-teal-100 text-teal-800" },
    ],
    highlights: [
      "Hình chiếu vuông góc theo phương pháp chiếu góc thứ nhất: đứng, bằng, cạnh",
      "Phân biệt cạnh thấy (nét liền đậm), cạnh khuất (nét đứt mảnh) trên bản vẽ kỹ thuật",
      "Truyền động đai, truyền động ăn khớp bánh răng và cơ cấu tay quay – con trượt",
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
      "Khảo sát đồ thị hàm số bậc nhất y = ax + b (a ≠ 0), phân biệt định lí Thalès, đường trung bình, tính chất đường phân giác và vận dụng định lí Pythagore, tam giác đồng dạng.",
    subSubjectTags: [
      { id: "dai-so", label: "Hàm số & Đồ thị", badgeClass: "bg-violet-100 text-violet-800" },
      { id: "hinh-hoc", label: "Thalès & Đồng dạng", badgeClass: "bg-sky-100 text-sky-800" },
    ],
    highlights: [
      "Định lí Thalès (điều kiện song song), đường trung bình & tính chất đường phân giác của tam giác",
      "Đồ thị hàm số bậc nhất y = ax + b (a ≠ 0), hệ số góc và vị trí tương đối của hai đường thẳng",
      "Kiểm chứng định lí Pythagore và ứng dụng tam giác vuông đồng dạng đo gián tiếp chiều cao",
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
    id: "khtn8-khoi-luong-rieng",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "density-measure",
    title: "Xác định khối lượng riêng của vật rắn",
    description:
      "Đo khối lượng vật bằng cân điện tử, đo thể tích bằng thước hoặc bình chia độ để tính khối lượng riêng D = m/V và phân biệt các chất liệu.",
    textbookRef: "Chương 3 • Bài 13–14 (Khối lượng riêng và thực hành xác định khối lượng riêng)",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "10 phút",
    objectives: [
      "Thực hành đo khối lượng m (g, kg) bằng cân điện tử và đo thể tích V (cm³, mL) bằng thước (vật hình hộp đều) hoặc bình chia độ (vật rắn không thấm nước, chìm hoàn toàn).",
      "Tính đúng khối lượng riêng theo công thức D = m / V và quy đổi thành thạo giữa đơn vị g/cm³ và kg/m³ (1 g/cm³ = 1000 kg/m³).",
      "Phân biệt rõ khối lượng riêng của vật (D_vật) với khối lượng riêng của chất lỏng (D_lỏng) và liên hệ với trọng lượng riêng d = P / V = 10·D (N/m³ khi lấy g ≈ 10 N/kg).",
    ],
    materials: [
      "Cân điện tử (ĐCNN 0,1 g)",
      "Bình chia độ (mL / cm³) & thước thẳng chia mm",
      "Các khối vật rắn đặc không thấm nước: nhôm, sắt, đồng, gỗ phủ chống thấm",
      "Bảng tra khối lượng riêng của một số chất thông dụng",
    ],
  },
  {
    id: "khtn8-ap-suat-chat-long",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "liquid-pressure",
    title: "Khảo sát áp suất chất lỏng theo độ sâu",
    description:
      "Di chuyển đầu dò áp suất xuống các độ sâu khác nhau và thay đổi loại chất lỏng để kiểm chứng quy luật áp suất chất lỏng p = d·h.",
    textbookRef: "Chương 3 • Bài 15–16 (Áp suất trên một bề mặt, áp suất chất lỏng)",
    difficulty: "Trung bình",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Kiểm chứng chất lỏng đứng yên gây áp suất theo mọi phương (lên đáy bình, thành bình và các vật ở trong lòng nó) và tại cùng một độ sâu áp suất theo mọi hướng đều bằng nhau.",
      "Khảo sát và kiểm chứng công thức áp suất chất lỏng p = d · h (đơn vị Pa = N/m²), trong đó h là độ sâu tính từ mặt thoáng chất lỏng đến điểm xét (m) và d là trọng lượng riêng của chất lỏng (N/m³).",
      "So sánh áp suất ở cùng một độ sâu trong các chất lỏng có trọng lượng riêng khác nhau (dầu ăn, nước ngọt, nước muối) và giải thích ứng dụng như thiết kế đập thủy điện có chân dày hơn mặt đập.",
    ],
    materials: [
      "Bình trụ cao trong suốt có thước chia độ sâu h tính từ mặt thoáng",
      "Cảm biến áp suất chất lỏng (hoặc hộp áp kế màng cao su nối ống chữ U, đơn vị Pa / kPa)",
      "Các chất lỏng thay đổi: dầu ăn, nước cất, nước muối",
    ],
  },
  {
    id: "khtn8-ap-suat-archimedes",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "archimedes",
    title: "Kiểm chứng lực đẩy Archimedes",
    description:
      "Đo trọng lượng vật trong không khí và trọng lượng biểu kiến khi nhúng vào chất lỏng để xác định lực đẩy Archimedes và kiểm chứng F_A = d·V.",
    textbookRef: "Chương 3 • Bài 17 (Lực đẩy Archimedes)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "12 phút",
    objectives: [
      "Đo trọng lượng vật trong không khí (P) và số chỉ lực kế khi nhúng vật vào chất lỏng (P'), từ đó xác định độ lớn lực đẩy Archimedes F_A = P - P' (đơn vị N).",
      "Hứng và đo trọng lượng phần chất lỏng tràn ra từ bình tràn để kiểm chứng công thức F_A = d · V, với d là trọng lượng riêng của chất lỏng (N/m³) và V là thể tích phần chất lỏng bị vật chiếm chỗ (m³).",
      "Phân biệt chính xác thể tích phần chất lỏng bị chiếm chỗ (V_chìm) với tổng thể tích vật (V_vật): chỉ bằng nhau khi vật chìm hoàn toàn; với vật nổi một phần trên mặt thoáng thì V_chìm < V_vật.",
    ],
    materials: [
      "Lực kế lò xo (GHĐ 5 N, ĐCNN 0,05 N) & giá đỡ điều chỉnh độ nhúng",
      "Bình tràn, cốc hứng chia vạch (mL / cm³) & cân đo trọng lượng nước tràn",
      "Các khối vật mẫu (nhôm, đồng chìm hoàn toàn và khối gỗ nổi một phần) cùng nước, nước muối",
    ],
  },
  {
    id: "khtn8-moment-don-bay",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "lever-moment",
    title: "Moment lực và điều kiện cân bằng của đòn bẩy",
    description:
      "Khảo sát tác dụng làm quay của lực quanh trục cố định, xác định đúng cánh tay đòn vuông góc với giá của lực và kiểm chứng điều kiện cân bằng moment lực trên thanh đòn bẩy nằm ngang.",
    textbookRef: "Chương 4 • Bài 18 (Tác dụng làm quay của lực. Moment lực), Bài 19 (Đòn bẩy và ứng dụng)",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Xác định chính xác cánh tay đòn d là khoảng cách vuông góc từ trục quay (điểm tựa O) đến giá của lực và tính moment lực M = F · d (đơn vị N·m); hiểu rằng khoảng cách từ O đến điểm treo trên thanh chia vạch chỉ bằng cánh tay đòn khi thanh đòn bẩy cân bằng nằm ngang và lực tác dụng có phương thẳng đứng.",
      "Kiểm chứng quy tắc cân bằng của đòn bẩy có trục quay cố định: tổng moment các lực làm thanh quay theo chiều kim đồng hồ bằng tổng moment các lực làm thanh quay ngược chiều kim đồng hồ (F₁ · d₁ = F₂ · d₂).",
      "Phân tích được trường hợp đòn bẩy cho lợi về lực (khi cánh tay đòn của lực tác dụng lớn hơn cánh tay đòn của lực cản) và nhận diện các loại đòn bẩy trong cơ thể người và dụng cụ đời sống.",
    ],
    materials: [
      "Thanh đòn bẩy cứng chia vạch đều có chốt chỉnh thăng bằng ngang & trục quay O trên giá đỡ",
      "Bộ quả nặng chuẩn 50 g (≈ 0,5 N), 100 g (≈ 1,0 N), 200 g (≈ 2,0 N)",
      "Lực kế đo lực kéo theo phương thẳng đứng hoặc phương xiên kèm thước ê-ke hiển thị cánh tay đòn vuông góc",
    ],
  },
  {
    id: "khtn8-mach-dien-don-gian",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "simple-circuit",
    title: "Mạch điện đơn giản & đo cường độ dòng điện, hiệu điện thế",
    description:
      "Lắp ráp sơ đồ mạch điện một chiều gồm nguồn điện, công tắc, bóng đèn/điện trở tải và thực hành mắc ampe kế nối tiếp, vôn kế song song đúng chốt cực kèm cơ chế cảnh báo khi đấu nối sai.",
    textbookRef: "Chương 5 • Bài 21–22 (Mạch điện đơn giản), Bài 24–25 (Thực hành đo I bằng ampe kế và U bằng vôn kế)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Lắp đúng mạch điện kín theo sơ đồ nguyên lý và nhận biết chiều quy ước của dòng điện trong mạch ngoài (từ cực dương qua dây dẫn, thiết bị điện tới cực âm của nguồn điện).",
      "Thực hiện đúng quy tắc đo cường độ dòng điện (đơn vị A, mA): mắc ampe kế nối tiếp với thiết bị cần đo, chốt (+) nối về phía cực dương nguồn điện và tuyệt đối không mắc trực tiếp hai chốt ampe kế vào hai cực nguồn điện (hoặc song song với tải) vì điện trở ampe kế rất nhỏ sẽ gây đoản mạch.",
      "Thực hiện đúng quy tắc đo hiệu điện thế (đơn vị V, mV): mắc vôn kế song song với hai đầu đoạn mạch hoặc hai cực nguồn điện, đúng cực (+) và (-) và chọn thang đo phù hợp.",
    ],
    materials: [
      "Nguồn điện một chiều an toàn (1,5 V – 6 V) có cầu chì / bảo vệ quá dòng",
      "Bóng đèn dây tóc nhỏ, điện trở bảo vệ & công tắc (khóa K)",
      "Ampe kế (GHĐ 1 A / 3 A) & Vôn kế (GHĐ 6 V / 12 V) có đánh dấu chốt (+), (-)",
      "Dây nối mạch điện và bộ cảnh báo lỗi đấu mạch / đoản mạch trong mô phỏng",
    ],
    safetyNote:
      "Luôn ngắt khóa K khi lắp hoặc thay đổi sơ đồ mạch điện. Nghiêm cấm mắc ampe kế song song với nguồn điện hoặc bóng đèn vì gây đoản mạch làm cháy hỏng dụng cụ đo và nguồn điện.",
  },
  {
    id: "khtn8-truyen-nhiet-no-vi-nhiet",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "thermal-expansion",
    title: "Các hình thức truyền nhiệt và sự nở vì nhiệt của các chất",
    description:
      "Tách biệt hoàn toàn các mô hình khảo sát ba hình thức truyền nhiệt (dẫn nhiệt, đối lưu, bức xạ nhiệt) với thí nghiệm đo độ nở dài vì nhiệt của các thanh kim loại và băng kép.",
    textbookRef: "Chương 6 • Bài 26–27 (Năng lượng nhiệt), Bài 28 (Truyền nhiệt), Bài 29 (Sự nở vì nhiệt)",
    difficulty: "Cơ bản",
    stepsCount: 6,
    duration: "15 phút",
    activities: [
      {
        id: "ba-hinh-thuc-truyen-nhiet",
        title: "Hoạt động 1: Phân biệt dẫn nhiệt, đối lưu và bức xạ nhiệt",
        description:
          "Thực hiện 3 mô hình riêng: (a) Dẫn nhiệt (chủ yếu ở chất rắn): đun một đầu các thanh đồng, nhôm, thủy tinh có gắn đinh ghim bằng sáp để so sánh tốc độ sáp chảy rơi đinh; (b) Đối lưu (ở chất lỏng và chất khí): đun đáy cốc nước có thả vài hạt thuốc tím/mùn cưa để quan sát dòng chất lỏng nóng dâng lên, lạnh chìm xuống; (c) Bức xạ nhiệt: chiếu đèn nhiệt vào bình cầu sơn đen nối ống nằm ngang chứa giọt nước màu để chứng tỏ truyền nhiệt bằng tia nhiệt đi thẳng (truyền được cả trong chân không).",
      },
      {
        id: "su-no-vi-nhiet",
        title: "Hoạt động 2: Khảo sát sự nở vì nhiệt của chất rắn, lỏng, khí",
        description:
          "Đun nóng các thanh nhôm, đồng, sắt có cùng chiều dài ban đầu và cùng độ tăng nhiệt độ Δt trên giá đo độ dãn dài để kiểm chứng các kim loại khác nhau nở vì nhiệt khác nhau (nhôm > đồng > sắt), quan sát băng kép cong về phía kim loại nở vì nhiệt ít hơn khi bị đốt nóng, và đối chiếu mức nở vì nhiệt: chất khí > chất lỏng > chất rắn.",
      },
    ],
    objectives: [
      "Phân biệt đúng bản chất và môi trường xảy ra chủ yếu của ba hình thức truyền nhiệt: dẫn nhiệt (truyền năng lượng nhiệt trực tiếp qua va chạm hạt, tốt ở kim loại), đối lưu (truyền nhiệt bằng các dòng chất lỏng/khí chuyển động) và bức xạ nhiệt (truyền nhiệt bằng các tia nhiệt đi thẳng, xảy ra được cả trong chân không).",
      "Không dùng một thí nghiệm đun thanh kim loại để suy ra đối lưu hay bức xạ nhiệt; giải thích được cách giữ nhiệt của bình giữ nhiệt (phích nước).",
      "So sánh được sự nở vì nhiệt của các kim loại khác nhau và giải thích ứng dụng của băng kép trong rơ-le nhiệt cũng như khe hở giãn nở nhiệt ở cầu, đường ray.",
    ],
    materials: [
      "Bộ giá dẫn nhiệt gồm thanh đồng, nhôm, thủy tinh gắn đinh ghim bằng sáp",
      "Cốc thủy tinh chịu nhiệt chứa nước và hạt chỉ thị dòng đối lưu; bình cầu sơn đen có giọt nước màu khảo sát bức xạ nhiệt",
      "Bộ đo độ nở dài của thanh nhôm, đồng, sắt kèm đồng hồ chỉ thị & thanh băng kép đồng – thép",
      "Nguồn nhiệt đèn cồn & nhiệt kế phòng thí nghiệm",
    ],
    safetyNote:
      "Các thanh kim loại sau khi đun có nhiệt độ rất cao dù nhìn bề ngoài không đổi màu: tuyệt đối không chạm tay trực tiếp vào thanh kim loại, kiềng đun hoặc cốc nước nóng.",
  },

  // ===== KHTN 8 — HÓA HỌC =====
  {
    id: "khtn8-bao-toan-khoi-luong",
    subjectId: "khtn",
    branchId: "hoa-hoc",
    illustration: "mass-conservation",
    title: "Phản ứng hóa học và định luật bảo toàn khối lượng",
    description:
      "Cân toàn bộ hệ kín chứa các chất trước và sau phản ứng tạo kết tủa BaSO₄ (và đối chiếu với phản ứng sinh khí trong hệ kín so với hệ hở) để kiểm chứng định luật bảo toàn khối lượng.",
    textbookRef: "Chương 1 • Bài 2 (Phản ứng hóa học), Bài 5 (Định luật bảo toàn khối lượng và phương trình hóa học)",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Nhận biết phản ứng hóa học xảy ra qua sự xuất hiện kết tủa trắng barium sulfate (BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl) và giải thích bản chất bảo toàn khối lượng là do số lượng nguyên tử của mỗi nguyên tố không thay đổi trước và sau phản ứng.",
      "Thực hiện đúng nguyên tắc cân toàn bộ hệ (gồm cả bình chứa và tất cả các chất) trước và sau khi nghiêng bình trộn dung dịch để kiểm chứng tổng khối lượng các chất tham gia bằng tổng khối lượng các sản phẩm.",
      "Giải thích được vai trò bắt buộc của hệ kín khi kiểm chứng định luật bảo toàn khối lượng bằng cân (đặc biệt với phản ứng có chất khí thoát ra hoặc có khí oxygen từ không khí tham gia phản ứng).",
    ],
    materials: [
      "Cân điện tử độ chia 0,01 g",
      "Bình tam giác có nút đậy kín bên trong đặt ống nghiệm nhỏ (bình Landolt / hệ kín hai ngăn)",
      "Dung dịch sodium sulfate (Na₂SO₄) loãng & dung dịch barium chloride (BaCl₂) loãng",
      "Mô hình đối chiếu phản ứng CaCO₃ + dung dịch HCl trong bình đậy nút kín và bình mở nắp",
    ],
    safetyNote:
      "Cảnh báo hóa chất độc: Barium chloride (BaCl₂) là muối tan có độc tính cao! Thí nghiệm được ưu tiên thực hiện trên mô phỏng số; nếu giáo viên biểu diễn thực tế phải đeo găng tay, kính bảo hộ, tuyệt đối không để hóa chất tiếp xúc da/miệng và phải thu gom chất thải chứa muối barium riêng theo quy định.",
  },
  {
    id: "khtn8-dung-dich-toc-do",
    subjectId: "khtn",
    branchId: "hoa-hoc",
    illustration: "solution-rate",
    title: "Nồng độ dung dịch và các yếu tố ảnh hưởng tốc độ phản ứng",
    description:
      "Tách thành hai hoạt động độc lập: tính toán – pha chế dung dịch theo nồng độ phần trăm (C%) và nồng độ mol (C_M), sau đó khảo sát riêng các yếu tố ảnh hưởng đến tốc độ phản ứng hóa học.",
    textbookRef: "Chương 1 • Bài 4 (Dung dịch và nồng độ), Bài 7 (Tốc độ phản ứng và chất xúc tác)",
    difficulty: "Trung bình",
    stepsCount: 6,
    duration: "15 phút",
    activities: [
      {
        id: "pha-che-dung-dich",
        title: "Hoạt động 1: Pha chế dung dịch theo nồng độ C% và C_M",
        description:
          "Tính khối lượng chất tan và dung môi để pha dung dịch theo nồng độ phần trăm C% = (m_ct / m_dd) · 100% (với m_dd = m_ct + m_dm); tính số mol chất tan n để pha dung dịch theo nồng độ mol C_M = n / V trong bình định mức (lưu ý V là thể tích của dung dịch sau khi định mức tính bằng lít – L, không phải thể tích nước đổ thêm vào).",
      },
      {
        id: "toc-do-phan-ung",
        title: "Hoạt động 2: Khảo sát các yếu tố ảnh hưởng đến tốc độ phản ứng và chất xúc tác",
        description:
          "Phần A: Cho cùng khối lượng đá vôi CaCO₃ (dạng viên và dạng bột) tác dụng với dung dịch HCl loãng ở các nồng độ (0,5 M và 1,5 M) và nhiệt độ khác nhau để so sánh tốc độ thoát bọt khí CO₂. Phần B: So sánh tốc độ phân hủy dung dịch H₂O₂ loãng ở điều kiện thường (rất chậm) với khi thêm một lượng nhỏ bột MnO₂ làm chất xúc tác (2H₂O₂ --[MnO₂]--> 2H₂O + O₂↑).",
      },
    ],
    objectives: [
      "Áp dụng đúng công thức C% = (m_ct / m_dd)·100% và C_M = n / V (đơn vị mol/L hay M, với V là thể tích dung dịch tính bằng L) để pha chế dung dịch chuẩn xác bằng cân và bình định mức.",
      "Chứng minh bằng thực nghiệm ảnh hưởng của nồng độ dung dịch HCl, nhiệt độ và diện tích bề mặt tiếp xúc của CaCO₃ (bột phản ứng nhanh hơn viên có cùng khối lượng) đến tốc độ phản ứng.",
      "Giải thích được vai trò của chất xúc tác MnO₂ trong phản ứng phân hủy H₂O₂: làm tăng tốc độ phản ứng nhưng vẫn giữ nguyên khối lượng và bản chất hóa học sau khi phản ứng kết thúc.",
    ],
    materials: [
      "Cân điện tử, bình định mức (100 mL, 250 mL), ống đong, cốc thủy tinh, đũa khuấy & nước cất",
      "Muối ăn (NaCl) hoặc copper(II) sulfate (CuSO₄) dùng cho hoạt động pha chế dung dịch",
      "Đá vôi CaCO₃ (dạng viên và dạng bột mịn có cùng khối lượng) & dung dịch acid HCl (0,5 M và 1,5 M)",
      "Dung dịch hydrogen peroxide (H₂O₂ 3–5%), bột xúc tác manganese dioxide (MnO₂), ống nghiệm & đồng hồ bấm giây",
    ],
    safetyNote:
      "Đeo kính bảo hộ và găng tay khi thao tác với dung dịch acid HCl, muối đồng CuSO₄ và dung dịch H₂O₂; không cúi sát mặt vào miệng ống nghiệm đang sủi khí mạnh.",
  },
  {
    id: "khtn8-acid-base-ph",
    subjectId: "khtn",
    branchId: "hoa-hoc",
    illustration: "ph-scale",
    title: "Nhận biết và tính chất hóa học của Acid, Base, Oxide, Muối",
    description:
      "Thực hiện chuỗi ba hoạt động thí nghiệm riêng biệt thay vì gộp chung: (1) dùng chất chỉ thị và thang pH nhận biết môi trường acid – base, (2) khảo sát phản ứng của acid với kim loại và oxide base, (3) khảo sát phản ứng trao đổi của muối.",
    textbookRef: "Chương 2 • Bài 8 (Acid), Bài 9 (Base – thang pH), Bài 10 (Oxide), Bài 11 (Muối)",
    difficulty: "Trung bình",
    stepsCount: 6,
    duration: "18 phút",
    activities: [
      {
        id: "chi-thi-va-thang-ph",
        title: "Hoạt động 1: Nhận biết dung dịch acid, base bằng chất chỉ thị và thang pH",
        description:
          "Thử quỳ tím, dung dịch phenolphthalein và giấy đo pH với các dung dịch mẫu (HCl, nước cất, NaCl, NaOH): môi trường acid có pH < 7 (quỳ tím hóa đỏ, phenolphthalein không màu), trung tính pH = 7, môi trường kiềm pH > 7 (quỳ tím hóa xanh, phenolphthalein hóa hồng); sau đó nhỏ từ từ dung dịch HCl vào dung dịch NaOH có phenolphthalein để quan sát phản ứng trung hòa.",
      },
      {
        id: "phan-ung-acid-oxide",
        title: "Hoạt động 2: Tính chất hóa học của Acid với kim loại và Oxide base",
        description:
          "Cho dung dịch HCl loãng tác dụng với viên kẽm (Zn + 2HCl → ZnCl₂ + H₂↑, sủi bọt khí không màu) và tác dụng với bột copper(II) oxide không tan trong nước (CuO màu đen tan dần trong HCl tạo dung dịch CuCl₂ màu xanh lam); qua đó hiểu rằng không thể chỉ dùng giấy pH để kết luận tính chất của các oxide không tan.",
      },
      {
        id: "phan-ung-cua-muoi",
        title: "Hoạt động 3: Khảo sát phản ứng trao đổi tạo kết tủa hoặc khí của Muối",
        description:
          "Thực hiện phản ứng giữa dung dịch muối CuSO₄ với dung dịch NaOH tạo kết tủa xanh lam Cu(OH)₂ và phản ứng giữa muối Na₂CO₃ với dung dịch HCl giải phóng khí CO₂ để rút ra điều kiện xảy ra phản ứng trao đổi trong dung dịch.",
      },
    ],
    objectives: [
      "Sử dụng đúng giấy quỳ tím, phenolphthalein và thang đo pH để phân biệt môi trường dung dịch acid (pH < 7), trung tính (pH = 7) và kiềm/base tan (pH > 7) — không dùng giấy pH để kết luận toàn bộ tính chất của oxide hay muối.",
      "Mô tả đúng hiện tượng và viết được phương trình hóa học của acid tác dụng với kim loại hoạt động (Zn, Mg), với base và với oxide base (CuO).",
      "Phân biệt được bốn loại hợp chất vô cơ (oxide, acid, base, muối) qua thành phần phân tử và các phản ứng hóa học đặc trưng của từng nhóm.",
    ],
    materials: [
      "Giá ống nghiệm, ống nhỏ giọt, giấy quỳ tím, giấy chỉ thị pH (thang chuẩn 1–14) & dung dịch phenolphthalein",
      "Dung dịch HCl loãng, dung dịch NaOH loãng, nước cất",
      "Viên kẽm (Zn), bột copper(II) oxide (CuO màu đen)",
      "Dung dịch muối CuSO₄, Na₂CO₃ và NaCl",
    ],
    safetyNote:
      "Dung dịch HCl và NaOH có tính ăn mòn da, mắt: chỉ dùng dung dịch loãng trong mô phỏng/thực hành THCS, luôn mang kính bảo hộ và rửa ngay dưới vòi nước sạch nếu hóa chất văng vào tay.",
  },

  // ===== CÔNG NGHỆ 8 =====
  {
    id: "cn8-truyen-bien-doi-chuyen-dong",
    subjectId: "cong-nghe",
    branchId: "co-khi",
    illustration: "gear-mechanism",
    title: "Truyền và biến đổi chuyển động cơ khí",
    description:
      "Lắp ghép bộ truyền động đai, bộ truyền động ăn khớp (bánh răng, xích) và cơ cấu tay quay – con trượt để kiểm chứng công thức tỉ số truyền i, chiều quay và sự biến đổi dạng chuyển động.",
    textbookRef: "Chương II (Cơ khí) • Bài 7 (Truyền và biến đổi chuyển động: đai, bánh răng, tay quay – con trượt)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Kiểm chứng công thức tỉ số truyền i = n₁ / n₂ = D₂ / D₁ (với truyền động đai, D₁ và D₂ là đường kính bánh dẫn và bánh bị dẫn) và i = n₁ / n₂ = Z₂ / Z₁ (với bánh răng hoặc đĩa xích, Z₁ và Z₂ là số răng bánh dẫn và bánh bị dẫn; bánh nào có ít răng hơn thì quay nhanh hơn).",
      "Xác định đúng chiều quay: hai bánh răng ăn khớp ngoài quay ngược chiều nhau; bộ truyền xích và bộ truyền đai mắc song song quay cùng chiều (đai mắc chéo quay ngược chiều).",
      "Phân biệt rõ bộ truyền chuyển động (giữ nguyên dạng chuyển động quay) với cơ cấu biến đổi chuyển động (tay quay – con trượt biến đổi chuyển động quay thành chuyển động tịnh tiến khứ hồi hoặc ngược lại; tay quay – thanh lắc biến đổi chuyển động quay thành chuyển động lắc).",
    ],
    materials: [
      "Bộ bánh răng ăn khớp có số răng xác định (Z = 20, 40, 60 răng) & bộ truyền xích",
      "Bánh đai nhiều đường kính (D₁, D₂) & dây đai (kiểu mắc thẳng và mắc chéo)",
      "Mô hình cơ cấu tay quay – thanh truyền – con trượt và đồng hồ đo tốc độ vòng quay n (vòng/phút)",
    ],
    safetyNote:
      "Trong thực hành lắp ráp mô hình cơ khí thực tế, không đưa ngón tay vào vùng ăn khớp của bánh răng hoặc dây đai đang quay.",
  },
  {
    id: "cn8-hinh-chieu-vuong-goc",
    subjectId: "cong-nghe",
    branchId: "ve-ky-thuat",
    illustration: "orthographic-view",
    title: "Hình chiếu vuông góc và biểu diễn bản vẽ kỹ thuật",
    description:
      "Chiếu vuông góc khối vật thể 3D lên ba mặt phẳng chiếu theo phương pháp chiếu góc thứ nhất (tiêu chuẩn TCVN) để xác định đúng vị trí, sự tương quan kích thước và nét vẽ của hình chiếu đứng, bằng, cạnh.",
    textbookRef: "Chương I (Vẽ kĩ thuật) • Bài 2 (Hình chiếu vuông góc), tham khảo Bài 3 (Bản vẽ chi tiết) & Bài 4 (Bản vẽ lắp)",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Áp dụng đúng phương pháp chiếu góc thứ nhất (TCVN): hình chiếu bằng (chiếu từ trên xuống) đặt ngay bên dưới hình chiếu đứng (chiếu từ trước tới); hình chiếu cạnh (chiếu từ trái sang) đặt ngay bên phải hình chiếu đứng.",
      "Đảm bảo sự thống nhất kích thước giữa ba hình chiếu và khối 3D: hình chiếu đứng và hình chiếu bằng có cùng chiều dài; hình chiếu đứng và hình chiếu cạnh có cùng chiều cao; hình chiếu bằng và hình chiếu cạnh có cùng chiều rộng.",
      "Phân biệt và sử dụng đúng quy ước nét vẽ kỹ thuật: cạnh thấy, đường bao thấy vẽ bằng nét liền đậm; cạnh khuất, đường bao khuất vẽ bằng nét đứt mảnh; đường tâm, đường trục đối xứng vẽ bằng nét gạch chấm mảnh.",
    ],
    materials: [
      "Các khối hình học và chi tiết máy 3D có rãnh/lỗ xuyên (hình hộp có rãnh chữ U, khối chữ L, hình trụ có lỗ)",
      "Hệ 3 mặt phẳng chiếu vuông góc có hiệu ứng mở phẳng 90° về cùng mặt phẳng bản vẽ",
      "Bảng lưới kỹ thuật 2D có chế độ bật/tắt đường gióng kích thước và nét đứt cạnh khuất",
    ],
  },

  // ===== TOÁN 8 =====
  {
    id: "toan8-ham-so-bac-nhat",
    subjectId: "toan",
    branchId: "dai-so",
    illustration: "linear-graph",
    title: "Đồ thị hàm số bậc nhất y = ax + b (a ≠ 0) và hệ số góc",
    description:
      "Điều chỉnh các hệ số a (với a ≠ 0) và b trên mặt phẳng tọa độ Oxy để khảo sát hệ số góc, tọa độ giao điểm với hai trục tọa độ và vị trí tương đối của hai đường thẳng.",
    textbookRef: "HK2 • Chương VII • Bài 27 (Hàm số & đồ thị), Bài 28 (Hàm số bậc nhất), Bài 29 (Hệ số góc)",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Xác định rõ điều kiện a ≠ 0 để y = ax + b là hàm số bậc nhất và vẽ đúng đồ thị là đường thẳng cắt trục tung Oy tại điểm (0; b), cắt trục hoành Ox tại điểm (-b/a; 0) (phân biệt với trường hợp a = 0 trở thành hàm hằng y = b song song hoặc trùng với trục Ox).",
      "Nhận biết ý nghĩa của hệ số góc a đối với góc α tạo bởi đường thẳng y = ax + b (a ≠ 0) và tia Ox: khi a > 0 góc α là góc nhọn (đồ thị đi lên từ trái sang phải); khi a < 0 góc α là góc tù (đồ thị đi xuống từ trái sang phải).",
      "Phân biệt đầy đủ ba vị trí tương đối của hai đường thẳng d: y = ax + b và d': y = a'x + b' (a ≠ 0, a' ≠ 0): cắt nhau khi a ≠ a'; song song khi a = a' và b ≠ b'; trùng nhau khi a = a' và b = b'.",
    ],
    materials: [
      "Mặt phẳng tọa độ Oxy tương tác có đánh dấu giao điểm với trục Ox và Oy",
      "Hai bộ thanh trượt tham số (a, b) và (a', b') có khóa cảnh báo điểm đặc biệt a = 0",
      "Công cụ hiển thị góc α hợp bởi đường thẳng với chiều dương trục Ox",
    ],
  },
  {
    id: "toan8-dinh-li-thales",
    subjectId: "toan",
    branchId: "hinh-hoc",
    illustration: "thales-theorem",
    title: "Định lí Thalès, đường trung bình và đường phân giác của tam giác",
    description:
      "Tách biệt ba mô hình hình học động để phân biệt điều kiện đường thẳng song song trong định lí Thalès, tính chất đường trung bình và tỉ số cạnh của đường phân giác trong tam giác.",
    textbookRef: "HK1 • Chương IV • Bài 15 (Định lí Thalès), Bài 16 (Đường trung bình), Bài 17 (Tính chất đường phân giác)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    activities: [
      {
        id: "thales-va-he-qua",
        title: "Hoạt động 1: Định lí Thalès thuận, đảo và hệ quả (điều kiện B'C' // BC)",
        description:
          "Cho đường thẳng d // BC cắt hai cạnh AB, AC của tam giác ABC lần lượt tại B', C' để kiểm chứng AB'/AB = AC'/AC và AB'/B'B = AC'/C'C; phân biệt với hệ quả định lí Thalès cho thêm tỉ số đoạn song song AB'/AB = AC'/AC = B'C'/BC (và lưu ý ở định lí Thalès đảo, cần tỉ số tương ứng trên hai cạnh cắt nhau AB, AC để kết luận B'C' // BC).",
      },
      {
        id: "duong-trung-binh",
        title: "Hoạt động 2: Tính chất đường trung bình của tam giác",
        description:
          "Nối trung điểm M của AB và trung điểm N của AC để kiểm chứng đường trung bình MN luôn song song với cạnh thứ ba BC và có độ dài MN = 1/2 · BC khi kéo thả các đỉnh tam giác.",
      },
      {
        id: "duong-phan-giac",
        title: "Hoạt động 3: Tính chất đường phân giác của tam giác (không có điều kiện song song)",
        description:
          "Dựng tia phân giác góc A cắt cạnh đối diện BC tại D để kiểm chứng tỉ số DB / DC = AB / AC (đường phân giác chia cạnh đối diện thành hai đoạn tỉ lệ với hai cạnh kề hai đoạn ấy — tránh nhầm với các tỉ số của đường thẳng song song trong định lí Thalès).",
      },
    ],
    objectives: [
      "Viết đúng các cặp đoạn thẳng tỉ lệ trong định lí Thalès và hệ quả khi có điều kiện đường thẳng song song với một cạnh của tam giác.",
      "Phát biểu và vận dụng đúng tính chất đường trung bình của tam giác (nối trung điểm hai cạnh thì song song và bằng nửa cạnh thứ ba).",
      "Phân biệt rõ tỉ số của đường phân giác (DB/DC = AB/AC, không liên quan đến đường thẳng song song) với các tỉ số trong định lí Thalès.",
    ],
    materials: [
      "Bảng hình học động tam giác ABC với đường thẳng trượt B'C' // BC",
      "Chế độ dựng trung điểm (đường trung bình MN) và chế độ dựng tia phân giác AD",
      "Bảng đo độ dài đoạn thẳng và hiển thị giá trị tỉ số theo thời gian thực",
    ],
  },
  {
    id: "toan8-pythagore-dong-dang",
    subjectId: "toan",
    branchId: "hinh-hoc",
    illustration: "pythagore-similar",
    title: "Định lí Pythagore và ứng dụng tam giác đồng dạng",
    description:
      "Tách thành hai hoạt động độc lập: kiểm chứng định lí Pythagore trên tam giác vuông và vận dụng các điều kiện của tam giác vuông đồng dạng để đo gián tiếp chiều cao trong thực tế.",
    textbookRef: "HK2 • Chương IX • Bài 33–34 (Tam giác đồng dạng), Bài 35 (Định lí Pythagore), Bài 36 & Thực hành đo chiều cao",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    activities: [
      {
        id: "kiem-chung-pythagore",
        title: "Hoạt động 1: Kiểm chứng định lí Pythagore trong tam giác vuông",
        description:
          "Xác định đúng góc vuông, cạnh huyền c (cạnh đối diện góc vuông) và hai cạnh góc vuông a, b của tam giác vuông; sử dụng mô hình ghép diện tích các hình vuông dựng trên ba cạnh để kiểm chứng a² + b² = c² cũng như định lí Pythagore đảo.",
      },
      {
        id: "do-chieu-cao-dong-dang",
        title: "Hoạt động 2: Đo gián tiếp chiều cao bằng hai tam giác vuông đồng dạng",
        description:
          "Dựng mô hình cây/cột cờ và cọc tiêu cùng đặt thẳng đứng vuông góc với mặt đất nằm ngang tại cùng một thời điểm có nắng: do các tia nắng mặt trời chiếu gần như song song tạo góc nghiêng bằng nhau với mặt đất, hai tam giác vuông tạo bởi vật – bóng nắng đồng dạng (trường hợp góc nhọn), suy ra h_cây / h_cọc = l_bóng_cây / l_bóng_cọc (hoặc phương pháp ngắm qua đầu cọc có cộng chiều cao mắt người ngắm).",
      },
    ],
    objectives: [
      "Xác định chính xác cạnh huyền và hai cạnh góc vuông trong mọi tư thế của tam giác vuông để áp dụng đúng hệ thức Pythagore a² + b² = c².",
      "Nêu đầy đủ điều kiện về góc (hai góc vuông và một cặp góc nhọn bằng nhau) trước khi kết luận hai tam giác vuông đồng dạng trong bài toán đo đạc thực tế.",
      "Lập đúng tỉ số các cặp cạnh tương ứng của hai tam giác đồng dạng để tính gián tiếp chiều cao vật thể hoặc khoảng cách không thể đo trực tiếp.",
    ],
    materials: [
      "Mô hình ghép diện tích hình vuông dựng trên ba cạnh của tam giác vuông động",
      "Mô phỏng hiện trường phẳng ngang gồm vật cần đo chiều cao, cọc tiêu chuẩn biết trước độ cao & nguồn tia nắng song song",
      "Thước dây đo độ dài bóng trên mặt đất và bảng kiểm tra cặp góc tương ứng bằng nhau",
    ],
  },
];
