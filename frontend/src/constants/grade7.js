export const GRADE_7_INFO = {
  grade: "7",
  title: "Khoa học Tự nhiên & Toán",
  subtitle:
    "Chọn môn học bên dưới để khám phá các bài học và thí nghiệm mô phỏng trực quan dành cho học sinh Lớp 7, xây dựng theo định hướng Chương trình GDPT 2018.",
  curriculumBadge: "Chương trình THCS • Lớp 7",
};

export const GRADE_7_MAIN_SUBJECTS = [
  {
    id: "khtn",
    slug: "khtn",
    name: "Khoa học tự nhiên",
    shortLabel: "KHTN 7",
    description:
      "Thực hành đo tốc độ và phân tích đồ thị s–t, khảo sát sóng âm, định luật phản xạ ánh sáng, từ trường và nam châm điện, mô hình nguyên tử – liên kết hóa học cùng quang hợp, hô hấp tế bào và trao đổi nước ở thực vật.",
    subSubjectTags: [
      { id: "vat-ly", label: "Vật lý", badgeClass: "bg-sky-100 text-sky-800" },
      { id: "hoa-hoc", label: "Hóa học", badgeClass: "bg-orange-100 text-orange-800" },
      { id: "sinh-hoc", label: "Sinh học", badgeClass: "bg-emerald-100 text-emerald-800" },
    ],
    highlights: [
      "Đo tốc độ, đồ thị quãng đường – thời gian, sóng âm, phản xạ ánh sáng & nam châm điện",
      "Mô hình nguyên tử trực quan Rutherford – Bohr, đơn chất – hợp chất, liên kết ion & cộng hóa trị",
      "Thí nghiệm quang hợp, hô hấp tế bào ở hạt nảy mầm, vận chuyển nước ở thân & thoát hơi nước ở lá",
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
      "Trực quan hóa các trường hợp bằng nhau của hai tam giác, phân biệt bốn bộ đường đồng quy trong tam giác, khám phá biến cố – xác suất và các hình khối lăng trụ đứng trong thực tiễn.",
    subSubjectTags: [
      { id: "hinh-hoc", label: "Hình học phẳng & khối", badgeClass: "bg-violet-100 text-violet-800" },
      { id: "xac-suat", label: "Biến cố & Xác suất", badgeClass: "bg-amber-100 text-amber-800" },
    ],
    highlights: [
      "Các trường hợp bằng nhau của tam giác và phân biệt 4 tâm đồng quy riêng biệt trong tam giác",
      "Biến cố chắc chắn, không thể, ngẫu nhiên và xác suất của biến cố đồng khả năng",
      "Hình hộp chữ nhật, hình lập phương và hình lăng trụ đứng tam giác, tứ giác",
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
      "Sử dụng cổng quang điện đo thời gian vật đi qua quãng đường xác định để tính tốc độ trung bình v = s/t, đồng thời đối chiếu dạng đồ thị s–t giữa chuyển động có tốc độ không đổi, trạng thái đứng yên và chuyển động có tốc độ thay đổi.",
    textbookRef: "Chương III • Bài 8 (Tốc độ chuyển động), Bài 9 (Đo tốc độ), Bài 10 (Đồ thị s–t)",
    difficulty: "Cơ bản",
    stepsCount: 5,
    duration: "12 phút",
    activities: [
      {
        id: "do-toc-do-cong-quang-dien",
        title: "Hoạt động 1: Đo tốc độ trung bình bằng hai cổng quang điện",
        description:
          "Đặt hai cổng quang điện cách nhau quãng đường s (m), đo khoảng thời gian t (s) xe đi giữa hai cổng để tính tốc độ trung bình v = s/t (đơn vị SI: m/s; đơn vị thông dụng: km/h với 1 m/s = 3,6 km/h) và phân biệt với tốc độ tại một thời điểm (tốc độ tức thời đọc trên tốc kế).",
      },
      {
        id: "phan-tich-do-thi-s-t",
        title: "Hoạt động 2: Vẽ và đọc đồ thị quãng đường – thời gian (s–t)",
        description:
          "Khảo sát xe chuyển động thẳng với tốc độ không đổi (đồ thị s–t là đoạn thẳng đi lên), xe dừng nghỉ (đoạn thẳng nằm ngang song song trục thời gian Ot) và đối chiếu với xe trượt nhanh dần trên máng nghiêng (đồ thị s–t là đường cong có độ dốc tăng dần, không phải đường thẳng).",
      },
    ],
    objectives: [
      "Tính đúng tốc độ trung bình trên một quãng đường theo công thức v = s/t và quy đổi chính xác giữa hai đơn vị m/s và km/h.",
      "Phân biệt được tốc độ trung bình trên cả quãng đường với tốc độ tại một thời điểm cụ thể.",
      "Vẽ và đọc được thông tin từ đồ thị s–t của chuyển động có tốc độ không đổi (xác định quãng đường, thời gian, tốc độ và nhận diện giai đoạn vật đứng yên), tránh ngộ nhận mọi chuyển động đều có đồ thị là đường thẳng.",
    ],
    materials: [
      "Xe thí nghiệm (chế độ chạy đều bằng động cơ nhỏ & chế độ trượt trên máng nghiêng)",
      "Máng dẫn hướng có thước chia vạch (cm, m)",
      "Hai cổng quang điện kết nối đồng hồ đo thời gian hiện số (ĐCNN 0,001 s)",
      "Bảng ghi số liệu và hệ trục tọa độ vẽ đồ thị s–t",
    ],
  },
  {
    id: "khtn7-song-am",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "sound-wave",
    title: "Sóng âm, độ cao – độ to của âm và phản xạ âm",
    description:
      "Quan sát dao động của nguồn âm trên màn hình dao động ký để khảo sát mối liên hệ giữa tần số với độ cao của âm, giữa biên độ dao động của nguồn âm và khoảng cách nghe với độ to của âm, cùng hiện tượng phản xạ âm.",
    textbookRef: "Chương IV • Bài 12 (Sóng âm), Bài 13 (Độ to & độ cao), Bài 14 (Phản xạ âm)",
    difficulty: "Cơ bản",
    stepsCount: 5,
    duration: "12 phút",
    objectives: [
      "Xác định được mối quan hệ giữa tần số dao động f (số dao động trong 1 giây, đơn vị hertz – Hz) với độ cao của âm: tần số càng lớn âm phát ra càng cao (bổng), tần số càng nhỏ âm càng thấp (trầm).",
      "Phân biệt rõ biên độ dao động của nguồn âm với độ to của âm nghe được (đơn vị decibel – dB): tại cùng một vị trí nghe, biên độ nguồn âm càng lớn thì âm nghe càng to, nhưng độ to tại tai còn giảm khi tăng khoảng cách tới nguồn âm và không đồng nhất với biên độ.",
      "Giải thích được hiện tượng phản xạ âm, điều kiện nghe thấy tiếng vang (âm phản xạ đến tai chậm hơn âm trực tiếp ít nhất 1/15 giây) và phân biệt vật liệu phản xạ âm tốt với vật liệu hấp thụ âm tốt để giảm ô nhiễm tiếng ồn.",
    ],
    materials: [
      "Âm thoa, dùi gõ & máy phát âm có chỉnh tần số (Hz) và biên độ",
      "Micro thu âm đặt trên thanh trượt khoảng cách & dao động ký mô phỏng",
      "Máy đo mức cường độ / độ to của âm (dB)",
      "Vách cứng phẳng (kính, gạch) và tấm vật liệu xốp, mút tiêu âm",
    ],
    safetyNote:
      "Khi nghe thử âm thanh mô phỏng bằng loa hoặc tai nghe, giữ âm lượng ở mức vừa phải (tránh âm tần số cao hoặc cường độ lớn kéo dài gây hại thính giác).",
  },
  {
    id: "khtn7-anh-sang-guong-phang",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "light-mirror",
    title: "Định luật phản xạ ánh sáng và tạo ảnh bởi gương phẳng",
    description:
      "Chiếu tia sáng hẹp tới gương phẳng trên bảng chia độ có vẽ sẵn đường pháp tuyến vuông góc với mặt gương để kiểm chứng định luật phản xạ ánh sáng và khảo sát tính chất ảnh ảo tạo bởi gương phẳng.",
    textbookRef: "Chương V • Bài 15 (Tia sáng, vùng tối), Bài 16 (Phản xạ ánh sáng), Bài 17 (Ảnh qua gương phẳng)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    objectives: [
      "Xác định đúng điểm tới I, đường pháp tuyến IN vuông góc với mặt gương tại I, góc tới i (hợp bởi tia tới và pháp tuyến IN) và góc phản xạ i' (hợp bởi tia phản xạ và pháp tuyến IN) — không đo nhầm góc hợp với mặt gương.",
      "Kiểm chứng định luật phản xạ ánh sáng: tia phản xạ nằm trong mặt phẳng chứa tia tới và pháp tuyến tại điểm tới; góc phản xạ bằng góc tới (i' = i), đồng thời phân biệt phản xạ gương với phản xạ khuếch tán.",
      "Kiểm chứng ảnh của vật tạo bởi gương phẳng là ảnh ảo (không hứng được trên màn chắn), có kích thước bằng vật và đối xứng với vật qua mặt gương (khoảng cách từ vật đến gương bằng khoảng cách từ ảnh đến gương).",
    ],
    materials: [
      "Nguồn phát tia sáng hẹp & bảng chia độ có vạch pháp tuyến IN ⊥ mặt gương",
      "Gương phẳng & tấm kính mỏng trong suốt (dùng đối chiếu vị trí ảnh ảo)",
      "Hai cây nến mô hình giống hệt nhau, thước thẳng chia mm & màn chắn kiểm tra ảnh ảo",
      "Bề mặt nhẵn bóng và bề mặt nhám để đối chiếu phản xạ gương – phản xạ khuếch tán",
    ],
    safetyNote:
      "Trong thực hành thực tế với nguồn đèn laser chiếu tia, tuyệt đối không chiếu tia laser trực tiếp hoặc qua gương phản xạ vào mắt người khác.",
  },
  {
    id: "khtn7-nam-cham-dien",
    subjectId: "khtn",
    branchId: "vat-ly",
    illustration: "electromagnet",
    title: "Từ trường của nam châm và khảo sát nam châm điện",
    description:
      "Tách biệt thao tác quan sát hình dạng từ phổ bằng mạt sắt với việc xác định chiều đường sức từ bằng kim nam châm thử, sau đó lắp mạch chế tạo nam châm điện lõi sắt non để khảo sát các yếu tố ảnh hưởng đến lực từ.",
    textbookRef: "Chương VI • Bài 18 (Nam châm), Bài 19 (Từ trường), Bài 20 (Chế tạo nam châm điện đơn giản)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    activities: [
      {
        id: "tu-pho-duong-suc-tu",
        title: "Hoạt động 1: Quan sát từ phổ và xác định chiều đường sức từ của nam châm vĩnh cửu",
        description:
          "Rắc đều mạt sắt lên tấm nhựa trong đặt trên thanh nam châm và gõ nhẹ để quan sát hình dạng từ phổ (mạt sắt chỉ cho biết hình dạng và độ mau/thưa của đường sức từ, không cho biết chiều). Sau đó đặt các kim nam châm nhỏ (la bàn) dọc theo một đường sức từ để xác định chiều quy ước: bên ngoài nam châm, đường sức từ đi ra từ cực Bắc (N) và đi vào cực Nam (S).",
      },
      {
        id: "che-tao-nam-cham-dien",
        title: "Hoạt động 2: Chế tạo và khảo sát nam châm điện",
        description:
          "Quấn dây đồng có vỏ cách điện quanh lõi sắt non nối với nguồn pin, khóa K và biến trở. Khảo sát sự thay đổi lực hút các kẹp giấy sắt khi tăng cường độ dòng điện hoặc tăng số vòng dây, đổi chiều dòng điện để quan sát sự đảo cực từ và ngắt khóa K để đối chiếu với nam châm vĩnh cửu.",
      },
    ],
    objectives: [
      "Phân biệt được vai trò của mạt sắt (hiển thị hình dạng từ phổ) và vai trò của kim nam châm thử / la bàn (xác định chiều đường sức từ đi ra từ cực Bắc N, đi vào cực Nam S ở bên ngoài nam châm).",
      "Phân biệt được nam châm vĩnh cửu (từ tính và cực từ ổn định lâu dài) với nam châm điện dùng lõi sắt non (chỉ có từ tính khi có dòng điện chạy qua, thay đổi được độ mạnh lực từ và đảo được cực từ khi đổi chiều dòng điện).",
      "Kiểm chứng được lực từ của nam châm điện tăng khi tăng cường độ dòng điện chạy qua ống dây hoặc tăng số vòng dây của ống dây.",
    ],
    materials: [
      "Thanh nam châm vĩnh cửu (ghi cực N – S), tấm nhựa trong & hộp mạt sắt",
      "Bộ kim nam châm thử có trục quay / la bàn nhỏ xác định chiều từ trường",
      "Ống dây đồng có vỏ cách điện (loại 100 vòng và 200 vòng) & lõi sắt non",
      "Nguồn điện một chiều (1,5 V – 4,5 V), biến trở hạn dòng, công tắc & các kẹp giấy bằng sắt",
    ],
    safetyNote:
      "Cuộn dây nam châm điện có điện trở nhỏ nên cần mắc nối tiếp biến trở hạn dòng và không đóng công tắc liên tục quá lâu để tránh nóng dây dẫn và làm hỏng nguồn pin.",
  },

  // ===== KHTN 7 — HÓA HỌC =====
  {
    id: "khtn7-nguyen-tu-bohr",
    subjectId: "khtn",
    branchId: "hoa-hoc",
    illustration: "bohr-atom",
    title: "Cấu tạo nguyên tử và mô hình trực quan Rutherford – Bohr",
    description:
      "Lắp ráp hạt proton, neutron vào hạt nhân và phân bố electron trên các lớp cho 20 nguyên tố đầu bảng tuần hoàn (Z ≤ 20) theo mô hình trực quan Rutherford – Bohr, đồng thời tìm hiểu ý nghĩa và giới hạn của mô hình.",
    textbookRef: "Chương I • Bài 2 (Nguyên tử)",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Xác định đúng cấu tạo nguyên tử gồm hạt nhân mang điện tích dương (chứa proton mang điện +1, neutron không mang điện) và vỏ nguyên tử chứa các electron mang điện -1; trong nguyên tử trung hòa về điện, số proton luôn bằng số electron.",
      "Sắp xếp đúng electron vào các lớp từ trong ra ngoài cho các nguyên tố từ Hydrogen đến Calcium (Z = 1 ÷ 20): lớp thứ nhất tối đa 2 electron, lớp thứ hai tối đa 8 electron, lớp ngoài cùng không quá 8 electron.",
      "Tính được khối lượng nguyên tử xấp xỉ theo đơn vị khối lượng nguyên tử amu (m ≈ số p + số n do khối lượng electron rất nhỏ ≈ 0,00055 amu) và hiểu rằng mô hình các vòng tròn đồng tâm Rutherford – Bohr chỉ là mô hình trực quan giản lược ở cấp THCS, không phải quỹ đạo phẳng cố định tuyệt đối của electron trong thực tế.",
    ],
    materials: [
      "Trình dựng mô hình nguyên tử trực quan (phạm vi Z = 1 đến Z = 20)",
      "Các hạt thành phần: proton (+1, ~1 amu), neutron (0, ~1 amu), electron (-1, ~0,00055 amu)",
      "Bảng tuần hoàn rút gọn 20 nguyên tố đầu tiên để đối chiếu số hiệu nguyên tử",
    ],
    safetyNote:
      "Lưu ý khoa học: Mô hình Rutherford – Bohr biểu diễn electron trên các vòng tròn đồng tâm nhằm minh họa trực quan sự phân lớp năng lượng của electron ở cấp THCS; trong thực tế electron chuyển động rất nhanh trong không gian quanh hạt nhân (mô hình đám mây electron).",
  },
  {
    id: "khtn7-phan-tu-lien-ket",
    subjectId: "khtn",
    branchId: "hoa-hoc",
    illustration: "molecule-bond",
    title: "Đơn chất, hợp chất, liên kết hóa học và hóa trị",
    description:
      "Phân biệt rõ hai cơ chế hình thành liên kết hóa học: sự nhường – nhận electron tạo các ion trái dấu hút nhau trong hợp chất ion và sự góp chung cặp electron tạo phân tử trong chất cộng hóa trị, từ đó vận dụng quy tắc hóa trị.",
    textbookRef: "Chương II • Bài 5 (Phân tử), Bài 6 (Liên kết hóa học), Bài 7 (Hóa trị & công thức hóa học)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    activities: [
      {
        id: "lien-ket-ion",
        title: "Hoạt động 1: Mô phỏng sự hình thành liên kết ion (NaCl, MgO)",
        description:
          "Quan sát nguyên tử kim loại điển hình (Na, Mg) nhường electron lớp ngoài cùng tạo ion dương (Na⁺, Mg²⁺) và nguyên tử phi kim điển hình (Cl, O) nhận electron tạo ion âm (Cl⁻, O²⁻) để đạt cấu hình bền của khí hiếm; các ion trái dấu hút nhau bằng lực hút tĩnh điện tạo hợp chất ion (tồn tại ở dạng mạng tinh thể ion ở thể rắn, không phải phân tử dùng chung electron).",
      },
      {
        id: "lien-ket-cong-hoa-tri",
        title: "Hoạt động 2: Mô phỏng liên kết cộng hóa trị và quy tắc hóa trị",
        description:
          "Quan sát các nguyên tử phi kim (H, O, N, C, Cl) góp chung một hay nhiều cặp electron để tạo các phân tử đơn chất (H₂, O₂, N₂) và phân tử hợp chất cộng hóa trị (H₂O, CO₂, NH₃), sau đó vận dụng quy tắc hóa trị (a·x = b·y cho hợp chất AₓBᵧ) để lập công thức hóa học.",
      },
    ],
    objectives: [
      "Phân biệt được đơn chất (tạo nên từ một nguyên tố hóa học như O₂, Cu) và hợp chất (tạo nên từ hai hay nhiều nguyên tố hóa học như H₂O, NaCl).",
      "Phân biệt chính xác bản chất liên kết ion (sự nhường – nhận electron tạo ion dương và ion âm hút nhau, thường giữa kim loại điển hình và phi kim điển hình) với liên kết cộng hóa trị (sự dùng chung một hay nhiều cặp electron, thường giữa các nguyên tử phi kim) — không áp dụng cơ chế nhường – nhận electron của liên kết ion cho phân tử cộng hóa trị.",
      "Tính được khối lượng phân tử (theo amu) và lập đúng công thức hóa học của hợp chất hai nguyên tố dựa vào quy tắc hóa trị.",
    ],
    materials: [
      "Bộ mô phỏng lớp electron ngoài cùng của H, C, N, O, F, Na, Mg, Cl và khí hiếm He, Ne, Ar",
      "Mô hình cấu trúc phân tử cộng hóa trị (H₂, O₂, H₂O, CO₂) & mô hình mạng tinh thể ion NaCl",
      "Bảng hóa trị của một số nguyên tố và nhóm nguyên tử thông dụng",
    ],
  },

  // ===== KHTN 7 — SINH HỌC =====
  {
    id: "khtn7-quang-hop",
    subjectId: "khtn",
    branchId: "sinh-hoc",
    illustration: "photosynthesis",
    title: "Quang hợp ở thực vật và các yếu tố ảnh hưởng",
    description:
      "Tách biệt hai thí nghiệm kinh điển về quang hợp: thí nghiệm phát hiện tinh bột tạo thành ở lá cây được chiếu sáng và thí nghiệm khảo sát ảnh hưởng của ánh sáng, nồng độ CO₂, nhiệt độ qua tốc độ thoát bọt khí ở cành rong đuôi chó.",
    textbookRef: "Chương VII • Bài 22–24 (Quang hợp và thực hành quang hợp)",
    difficulty: "Trung bình",
    stepsCount: 6,
    duration: "15 phút",
    activities: [
      {
        id: "phat-hien-tinh-bot",
        title: "Hoạt động 1: Chứng minh quang hợp tạo tinh bột khi có ánh sáng",
        description:
          "Đặt chậu cây trong bóng tối 48 giờ để làm tiêu hết tinh bột dự trữ ở lá, dùng băng giấy đen bịt kín một phần cả hai mặt lá rồi đưa cây ra chiếu sáng 4–6 giờ. Ngắt lá, đun sôi trong nước rồi đun cách thủy trong cồn 90° để tẩy sạch diệp lục trước khi nhỏ dung dịch iodine: chỉ phần lá không bị che sáng chuyển màu xanh tím đặc trưng của hồ tinh bột.",
      },
      {
        id: "khao-sat-bot-khi-rong",
        title: "Hoạt động 2: Khảo sát tốc độ thoát bọt khí ở rong đuôi chó và thử khí oxygen",
        description:
          "Đặt cành rong đuôi chó dưới phễu thủy tinh úp ngược trong cốc nước (có bổ sung NaHCO₃ loãng cung cấp CO₂), thay đổi khoảng cách nguồn sáng và nhiệt độ nước (10 °C – 45 °C) để đếm số bọt khí thoát ra mỗi phút; dùng que đóm còn tàn đỏ đưa vào ống nghiệm thu khí để kiểm chứng khí giàu oxygen làm tàn đóm bùng cháy.",
      },
    ],
    objectives: [
      "Viết được sơ đồ tổng quát của quang hợp (Nước + Carbon dioxide --[Ánh sáng, Diệp lục]--> Glucose + Oxygen) và giải thích vì sao phải để cây trong tối trước thí nghiệm và tẩy diệp lục trước khi thử iodine.",
      "Hiểu rằng tốc độ xuất hiện bọt khí ở rong đuôi chó trong nước chỉ là dấu hiệu gián tiếp để đánh giá tương đối cường độ quang hợp theo thời gian.",
      "Phân tích đúng ảnh hưởng của ánh sáng, nồng độ CO₂ và nhiệt độ: cường độ quang hợp chỉ tăng trong giới hạn thích hợp và sẽ giảm mạnh nếu nhiệt độ vượt quá ngưỡng tối ưu của cây (ví dụ trên 40–45 °C).",
    ],
    materials: [
      "Chậu cây lá xanh (đã để tối 48 giờ), băng giấy đen, cốc nước sôi, cồn 90° đun cách thủy & dung dịch iodine",
      "Cành rong đuôi chó tươi, cốc nước có pha NaHCO₃ loãng, phễu & ống nghiệm thu khí úp ngược",
      "Đèn chiếu sáng trên thước trượt khoảng cách, nhiệt kế & que đóm còn tàn đỏ",
    ],
    safetyNote:
      "Cồn 90° rất dễ bắt lửa: trong thí nghiệm tẩy diệp lục của lá, bắt buộc phải đun cồn cách thủy (đặt cốc cồn trong cốc nước nóng và đã tắt ngọn lửa đèn cồn), tuyệt đối không đun cồn trực tiếp trên ngọn lửa.",
  },
  {
    id: "khtn7-ho-hap-te-bao",
    subjectId: "khtn",
    branchId: "sinh-hoc",
    illustration: "cellular-respiration",
    title: "Thí nghiệm khảo sát hô hấp tế bào ở hạt nảy mầm",
    description:
      "Thực hiện hai bố trí thí nghiệm riêng biệt có bình đối chứng (chứa hạt đã luộc chín để nguội) nhằm kiểm chứng độc lập sự tỏa nhiệt và sự thải khí carbon dioxide (CO₂) trong quá trình hô hấp tế bào ở hạt đang nảy mầm.",
    textbookRef: "Chương VII • Bài 25–27 (Hô hấp tế bào và thực hành)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    activities: [
      {
        id: "ho-hap-toa-nhiet",
        title: "Hoạt động 1: Kiểm chứng sự tỏa nhiệt của hạt nảy mầm trong bình cách nhiệt",
        description:
          "Chuẩn bị hai bình giữ nhiệt (bình cách nhiệt) giống nhau: Bình A chứa hạt đậu xanh đang nảy mầm, Bình B (đối chứng) chứa hạt đậu xanh đã luộc chín để nguội và khử khuẩn bề mặt; cắm nhiệt kế qua nút bông kín ở mỗi bình để so sánh độ tăng nhiệt độ ở Bình A so với Bình B sau 2–4 giờ.",
      },
      {
        id: "ho-hap-thai-co2",
        title: "Hoạt động 2: Nhận biết khí CO₂ thải ra bằng dung dịch nước vôi trong",
        description:
          "Ủ hạt đang nảy mầm trong bình thủy tinh kín (và một bình đối chứng chứa hạt đã luộc chín), sau đó dẫn khí từ mỗi bình sục qua ống nghiệm chứa nước vôi trong Ca(OH)₂: khí từ bình hạt nảy mầm làm nước vôi trong vẩn đục (tạo kết tủa CaCO₃), chứng tỏ quá trình hô hấp thải ra khí CO₂.",
      },
    ],
    objectives: [
      "Hiểu nguyên tắc mỗi thiết bị/thuốc thử chỉ dùng để kiểm chứng một dấu hiệu cụ thể: nhiệt kế đặt trong bình cách nhiệt dùng khảo sát sự tỏa nhiệt, còn nước vôi trong dùng nhận biết khí CO₂ (không suy diễn một dụng cụ chứng minh đồng thời mọi sản phẩm của hô hấp tế bào).",
      "Giải thích được vai trò bắt buộc của bình đối chứng (chứa hạt đã làm chết phôi) trong thí nghiệm sinh học.",
      "Nêu được mối quan hệ ngược chiều nhưng gắn bó giữa quang hợp và hô hấp tế bào, từ đó giải thích các biện pháp bảo quản nông sản (phơi sấy khô hạt giống, bảo quản mát rau quả).",
    ],
    materials: [
      "Hai phần hạt đậu xanh có khối lượng bằng nhau: mẫu đang nảy mầm & mẫu đối chứng đã luộc chín để nguội",
      "Hai bình giữ nhiệt (cách nhiệt) có nút bông & hai nhiệt kế phòng thí nghiệm",
      "Hai bình thủy tinh kín có ống dẫn khí & ống nghiệm đựng dung dịch nước vôi trong Ca(OH)₂",
    ],
  },
  {
    id: "khtn7-van-chuyen-nuoc",
    subjectId: "khtn",
    branchId: "sinh-hoc",
    illustration: "plant-water",
    title: "Vận chuyển nước ở thân và sự thoát hơi nước qua lá",
    description:
      "Tách rõ hai hoạt động thực nghiệm: dùng cành cây cắm trong nước màu để minh họa con đường vận chuyển nước qua mạch gỗ ở thân và dùng giấy tẩm cobalt chloride (hoặc túi kín có đối chứng) để khảo sát sự thoát hơi nước ở lá.",
    textbookRef: "Chương VII • Bài 30 & Bài 32 (Trao đổi nước và thực hành thân vận chuyển nước, lá thoát hơi nước)",
    difficulty: "Cơ bản",
    stepsCount: 5,
    duration: "12 phút",
    activities: [
      {
        id: "van-chuyen-nuoc-mach-go",
        title: "Hoạt động 1: Minh họa sự vận chuyển nước từ thân lên lá – hoa qua mạch gỗ",
        description:
          "Cắm cành hoa cúc trắng (hoặc cuống cần tây) vào cốc nước pha màu thực phẩm để nơi thoáng sáng; sau 1–2 giờ quan sát sự đổi màu trên cánh hoa và cắt ngang thân cành quan sát dưới kính lúp để thấy các bó mạch gỗ bị nhuộm màu (thí nghiệm này dùng để chứng minh con đường vận chuyển nước, không dùng để đo thoát hơi nước).",
      },
      {
        id: "thoat-hoi-nuoc-o-la",
        title: "Hoạt động 2: Khảo sát sự thoát hơi nước ở hai mặt lá",
        description:
          "Áp hai mảnh giấy lọc tẩm CoCl₂ đã sấy khô (màu xanh lam) đối xứng lên mặt trên và mặt dưới của cùng một chiếc lá tươi trên cây, cố định kín bằng băng keo trong/lam kính để ngăn ẩm không khí bên ngoài và bấm giờ so sánh tốc độ giấy chuyển sang màu hồng ở hai mặt lá (kèm thí nghiệm đối chứng bọc túi nylon trong quanh cành có lá và cành đã ngắt lá).",
      },
    ],
    objectives: [
      "Phân biệt rõ thí nghiệm chứng minh dòng vận chuyển nước đi lên qua mạch gỗ ở thân với thí nghiệm chứng minh và so sánh sự thoát hơi nước qua khí khổng ở lá.",
      "Giải thích được vì sao ở phần lớn cây trên cạn có lá mọc ngang, giấy tẩm CoCl₂ ở mặt dưới lá chuyển từ màu xanh lam sang màu hồng nhanh hơn mặt trên (do mặt dưới thường tập trung nhiều khí khổng hơn).",
      "Trình bày được vai trò của thoát hơi nước trong việc tạo động lực đầu trên giúp vận chuyển nước – muối khoáng từ rễ lên lá và làm mát bề mặt lá khi trời nắng.",
    ],
    materials: [
      "Cành hoa trắng / cuống cần tây tươi, cốc nước pha màu thực phẩm, dao cắt lát mỏng & kính lúp",
      "Chậu cây lá tươi (và hai cành tương đương: một cành còn lá, một cành bỏ lá cùng túi nylon trong buộc kín phần cành)",
      "Giấy lọc tẩm cobalt chloride (CoCl₂) sấy khô màu xanh lam, kẹp giữ trong suốt & đồng hồ bấm giây",
    ],
    safetyNote:
      "Dùng kẹp gắp khi thao tác với giấy tẩm hóa chất cobalt chloride (CoCl₂ — vừa tránh hơi ẩm từ ngón tay làm giấy đổi màu sớm, vừa đảm bảo an toàn hóa chất), rửa tay sạch sau thí nghiệm và cẩn thận khi dùng dao cắt ngang thân cây.",
  },

  // ===== TOÁN 7 =====
  {
    id: "toan7-tam-giac-dong-quy",
    subjectId: "toan",
    branchId: "hinh-hoc",
    illustration: "triangle-concurrency",
    title: "Tam giác bằng nhau và bốn bộ đường đồng quy trong tam giác",
    description:
      "Thực hành hai hoạt động hình học động: kiểm chứng các trường hợp bằng nhau của hai tam giác và khảo sát riêng từng bộ ba đường đặc biệt để phân biệt rõ tính chất, vị trí của trọng tâm, trực tâm, tâm đường tròn nội tiếp và tâm đường tròn ngoại tiếp.",
    textbookRef: "HK1 Chương IV (Bài 13–15) & HK2 Chương IX (Bài 34–35: Trung tuyến, phân giác, trung trực, đường cao)",
    difficulty: "Trung bình",
    stepsCount: 5,
    duration: "15 phút",
    activities: [
      {
        id: "tam-giac-bang-nhau",
        title: "Hoạt động 1: Kiểm chứng các trường hợp bằng nhau của hai tam giác",
        description:
          "Dựng hai tam giác từ bộ ba yếu tố cho trước để kiểm chứng trực quan ba trường hợp bằng nhau của tam giác thường (c.c.c, c.g.c, g.c.g) và các trường hợp bằng nhau của tam giác vuông (hai cạnh góc vuông, cạnh góc vuông – góc nhọn kề, cạnh huyền – góc nhọn, cạnh huyền – cạnh góc vuông).",
      },
      {
        id: "bon-tam-dac-biet",
        title: "Hoạt động 2: Phân biệt 4 bộ đường đồng quy và 4 tâm đặc biệt của tam giác",
        description:
          "Bật/tắt riêng từng bộ đường và kéo đỉnh tam giác từ nhọn sang vuông, tù để quan sát 4 điểm đồng quy riêng biệt: (1) 3 đường trung tuyến đồng quy tại trọng tâm G; (2) 3 đường phân giác trong đồng quy tại tâm đường tròn nội tiếp I; (3) 3 đường trung trực đồng quy tại tâm đường tròn ngoại tiếp O; (4) 3 đường cao đồng quy tại trực tâm H.",
      },
    ],
    objectives: [
      "Nhận diện đúng điều kiện cạnh và góc xen giữa/kề trong các trường hợp bằng nhau của tam giác thường và tam giác vuông.",
      "Nêu đúng tính chất riêng của từng tâm đặc biệt trong tam giác: trọng tâm G cách mỗi đỉnh bằng 2/3 độ dài đường trung tuyến tương ứng; tâm nội tiếp I cách đều ba cạnh; tâm ngoại tiếp O cách đều ba đỉnh; trực tâm H là giao điểm ba đường cao.",
      "Tránh ngộ nhận bốn tâm đặc biệt cùng đồng quy tại một điểm: trong tam giác bất kì, G, I, O, H nói chung là bốn điểm phân biệt (G và I luôn nằm trong tam giác, còn O và H có thể nằm trong, trên cạnh hoặc ngoài tam giác tùy tam giác nhọn, vuông hay tù; bốn tâm chỉ trùng nhau tại một điểm duy nhất khi là tam giác đều).",
    ],
    materials: [
      "Bảng hình học động cho phép kéo thả ba đỉnh A, B, C",
      "Thước thẳng chia vạch, thước đo góc & compa dựng hình ảo",
      "Bộ công tắc bật/tắt độc lập từng nhóm đường: trung tuyến (G), phân giác (I), trung trực (O), đường cao (H) kèm đường tròn nội tiếp & ngoại tiếp",
    ],
  },
  {
    id: "toan7-bien-co-xac-suat",
    subjectId: "toan",
    branchId: "xac-suat",
    illustration: "probability",
    title: "Biến cố và xác suất của biến cố trong một số trò chơi đơn giản",
    description:
      "Khảo sát biến cố chắc chắn, biến cố không thể, biến cố ngẫu nhiên qua trò chơi rút thẻ đồng chất và quay đĩa tròn chia quạt có góc ở tâm xác định, đồng thời đối chiếu xác suất lý thuyết với tần suất thực nghiệm.",
    textbookRef: "HK2 • Chương VIII • Bài 29–30 (Biến cố và xác suất)",
    difficulty: "Cơ bản",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Phân biệt được biến cố chắc chắn (xác suất bằng 1), biến cố không thể (xác suất bằng 0) và biến cố ngẫu nhiên (xác suất lớn hơn 0 và nhỏ hơn 1).",
      "Kiểm tra điều kiện đồng khả năng trước khi tính xác suất: với hộp n thẻ giống hệt nhau về kích thước, khối lượng hay vòng quay cân đối được chia thành n hình quạt có góc ở tâm (diện tích) bằng nhau, mỗi kết quả đơn lẻ có xác suất 1/n; nếu các vùng quạt có diện tích khác nhau thì xác suất tỉ lệ với số đo góc ở tâm (diện tích) của vùng đó trên 360°.",
      "Phân biệt rõ xác suất lý thuyết (xác định từ tính đối xứng, đồng khả năng của mô hình) với xác suất thực nghiệm (tỉ số số lần biến cố xảy ra trên tổng số lần thử nghiệm lặp lại).",
    ],
    materials: [
      "Hộp kín chứa 12 tấm thẻ đánh số từ 1 đến 12 có cùng kích thước, chất liệu",
      "Đĩa quay cân đối có chế độ chia n hình quạt bằng nhau và chế độ chia góc quạt tùy chỉnh (kèm hiển thị góc ở tâm)",
      "Bảng thống kê đối chiếu xác suất lý thuyết và tần suất tương đối sau N lần quay",
    ],
  },
  {
    id: "toan7-hinh-khoi-3d",
    subjectId: "toan",
    branchId: "hinh-hoc",
    illustration: "prism-3d",
    title: "Hình hộp chữ nhật, hình lập phương & lăng trụ đứng tam giác, tứ giác",
    description:
      "Xoay mô hình 3D và mở phẳng hình khai triển 2D của hình hộp chữ nhật, hình lập phương, hình lăng trụ đứng tam giác và lăng trụ đứng tứ giác để kiểm chứng công thức diện tích xung quanh và thể tích.",
    textbookRef: "HK2 • Chương X • Bài 36 (Hình hộp chữ nhật, hình lập phương), Bài 37 (Hình lăng trụ đứng)",
    difficulty: "Trung bình",
    stepsCount: 4,
    duration: "12 phút",
    objectives: [
      "Xác định đúng số đỉnh, số cạnh, mặt đáy và các mặt bên là hình chữ nhật của hình hộp chữ nhật, hình lập phương, hình lăng trụ đứng tam giác và hình lăng trụ đứng tứ giác.",
      "Quan sát hình khai triển phẳng (net 2D) để giải thích công thức diện tích xung quanh S_xq = C_đáy · h (chu vi đáy nhân chiều cao, không bao gồm hai mặt đáy) và phân biệt với diện tích toàn phần S_tp = S_xq + 2·S_đáy.",
      "Tính đúng thể tích V = S_đáy · h với các đơn vị đo độ dài cùng loại (diện tích theo cm², m²; thể tích theo cm³, dm³ = L, m³).",
    ],
    materials: [
      "Mô hình 3D tương tác: hình hộp chữ nhật, hình lập phương, lăng trụ đứng tam giác, lăng trụ đứng tứ giác",
      "Công cụ mở phẳng mặt bên và hai mặt đáy sang lưới khai triển 2D",
      "Thanh trượt điều chỉnh kích thước cạnh đáy, chiều cao h (cùng đơn vị cm) và bảng tính S_xq, S_tp, V",
    ],
  },
];
