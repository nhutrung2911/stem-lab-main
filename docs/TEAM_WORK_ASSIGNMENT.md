# 🧪 Phân Công Công Việc & Thư Viện JS — STEM Lab (4 Thành Viên)


## 1. Kiến trúc làm việc nhóm (0% xung đột Git)

Toàn bộ khung UI dùng chung (`simulations/common/`), 50 route mô phỏng (`/lop-6..9/:subject/:experiment`) và cơ chế tự động mở khóa nút **"Mở phòng mô phỏng →"** đã sẵn sàng.

```text
frontend/src/components/simulations/
├── common/           ← Bộ UI dùng chung (SimulationShell, ParamSlider, ActivityTabs, MetricCard, MeasurementTable, SafetyBanner, StepGuide)
├── grade6/index.js   ← Thành viên 1 (Lớp 6) chỉ code & commit trong thư mục này
├── grade7/index.js   ← Thành viên 2 (Lớp 7) chỉ code & commit trong thư mục này
├── grade8/index.js   ← Thành viên 3 (Lớp 8) chỉ code & commit trong thư mục này
├── grade9/index.js   ← Thành viên 4 (Lớp 9) chỉ code & commit trong thư mục này
├── registry.js       ← Tự động gộp cả 4 lớp (KHÔNG AI SỬA FILE NÀY)
└── SimulationHost.jsx
```

**Quy trình 3 bước cho mỗi thành viên:**
1. Tách nhánh riêng theo lớp: `feat/sim-grade-6`, `feat/sim-grade-7`, `feat/sim-grade-8`, `feat/sim-grade-9`.
2. Tạo file mô phỏng trong `simulations/gradeX/` (thêm `"use client";` ở dòng đầu, dùng `<SimulationShell />` từ `@/components/simulations/common`).
3. Đăng ký `id -> Component` trong `simulations/gradeX/index.js`, rồi commit & push — **không chỉnh sửa file ngoài thư mục lớp của mình**.

---

## 2. Tổng quan phân công 4 thành viên

| Thành viên | Khối lớp | Thư mục độc lập | Số bài | Phân bổ môn | Nhánh Git |
|---|---|---|---|---|---|
| **Thành viên 1** | **Lớp 6** | `simulations/grade6/` | **10 bài** | KHTN 6 (8) • Toán 6 (2) | `feat/sim-grade-6` |
| **Thành viên 2** | **Lớp 7** | `simulations/grade7/` | **12 bài** | KHTN 7 (9) • Toán 7 (3) | `feat/sim-grade-7` |
| **Thành viên 3** | **Lớp 8** | `simulations/grade8/` | **14 bài** | KHTN 8 (9) • Công nghệ 8 (2) • Toán 8 (3) | `feat/sim-grade-8` |
| **Thành viên 4** | **Lớp 9** | `simulations/grade9/` | **14 bài** | KHTN 9 (9) • Toán 9 (5) | `feat/sim-grade-9` |

> [!TIP]
> **Cân bằng khối lượng:** Thành viên 1 (10 bài) có thể hỗ trợ kiểm thử responsive toàn bộ mô phỏng hoặc nhận thêm 1–2 bài cơ bản ở Lớp 8/9 nếu nhóm cần đẩy nhanh tiến độ.

---

## 3. Bộ thư viện JS khuyên dùng (Next.js 16.5 + React 19.3)

Chỉ cài tối đa **3–4 thư viện lõi** nhẹ, tương thích hoàn toàn với React 19 và chạy ở Frontend (`"use client"`):

```bash
cd frontend
npm install recharts matter-js three
# (Tùy chọn cho hình học động Toán 7–9)
npm install jsxgraph
```

| Thư viện / API | Cài đặt | Dùng cho nhóm bài nào | Lưu ý kỹ thuật |
|---|---|---|---|
| **SVG + React State** | Có sẵn | Hóa học, kính hiển vi, tia sáng, mạch điện, Sinh học, hình phẳng 2D | 0 KB, nét căng, không lỗi SSR |
| **Canvas 2D API** | Có sẵn | Chuyển động 60 FPS: hạt 3 thể, đối lưu, mạt sắt, vi sinh vật, bánh răng, cảm ứng từ | Nhẹ, mượt với nhiều đối tượng |
| **Web Audio API** | Có sẵn | Sóng âm Lớp 7 (`khtn7-song-am`) | Tạo `AudioContext` sau khi click |
| **`recharts`** | `npm i recharts` | Biểu đồ `T–t`, `s–t`, `p–h`, `I–U`, tần suất xác suất, năng lượng, Mendel | Đặt trong Client Component |
| **`matter-js`** | `npm i matter-js` | Cơ học 2D: lò xo, ma sát, đòn bẩy, Archimedes, máng cong cơ năng | JS thuần, khởi tạo trong `useEffect` |
| **`three`** | `npm i three` | Khối 3D (Toán 7, 9), hình chiếu vuông góc (CN 8), phân tử 3D (KHTN 7, 9) | Import bằng `dynamic(..., { ssr: false })` |
| **`jsxgraph`** *(tùy chọn)* | `npm i jsxgraph` | Hình học động & đồ thị `Oxy` (Toán 7, 8, 9) | Khởi tạo trong `useEffect` (`ssr: false`) |

---

## 4. Chi tiết phân công từng khối lớp (50 bài)

### 🟢 Thành viên 1 — LỚP 6 (10 bài • `simulations/grade6/`)

#### Bảng tóm tắt nhanh

| # | Mã ID | Tên bài mô phỏng | Môn | Thư viện JS gợi ý |
|---|---|---|---|---|
| 1 | `khtn6-phep-do` | Thực hành các phép đo cơ bản | KHTN 6 | SVG tương tác |
| 2 | `khtn6-chuyen-the` | Sự chuyển thể của chất (rắn – lỏng – khí) | KHTN 6 | Canvas 2D + `recharts` |
| 3 | `khtn6-luc-nang-luong` | Biến dạng lò xo, lực ma sát và chuyển hóa năng lượng | KHTN 6 | `matter-js` (hoặc SVG) + `recharts` |
| 4 | `khtn6-oxygen-khong-khi` | Tìm hiểu tỉ lệ thể tích oxygen trong không khí | KHTN 6 | SVG tương tác |
| 5 | `khtn6-hoa-tan-tach-chat` | Hòa tan chất rắn & tách chất khỏi hỗn hợp | KHTN 6 | SVG + Canvas 2D |
| 6 | `khtn6-kinh-hien-vi` | Phân biệt và sử dụng kính lúp, kính hiển vi quang học | KHTN 6 | SVG + CSS `scale`/`blur` |
| 7 | `khtn6-quan-sat-te-bao` | Quan sát tế bào biểu bì thực vật và tế bào động vật | KHTN 6 | SVG tương tác |
| 8 | `khtn6-vi-khuan-nguyen-sinh` | Quan sát nguyên sinh vật và hình dạng vi khuẩn sữa chua | KHTN 6 | Canvas 2D + SVG |
| 9 | `toan6-tinh-doi-xung` | Khám phá trục đối xứng và tâm đối xứng của hình phẳng | Toán 6 | SVG + CSS 3D |
| 10 | `toan6-xac-suat-thuc-nghiem` | Phép thử nghiệm, sự kiện và xác suất thực nghiệm | Toán 6 | `recharts` + SVG |

#### Yêu cầu chi tiết từng bài (Lớp 6)

- [ ] **1. `khtn6-phep-do` — Thực hành các phép đo cơ bản**
  - **Tương tác:** 4 tab đo độc lập (kéo thước đo chiều dài + chọn góc nhìn mắt; hiệu chỉnh cân trừ bì; bấm đồng hồ đo giây; đo nước lạnh/ấm bằng nhiệt kế rượu `-10..110 °C`).
  - **Khoa học & An toàn:** Hiển thị GHĐ, ĐCNN, đơn vị chuẩn (`m/cm/mm`, `kg/g`, `s`, `°C/K`); cảnh báo lỗi vỡ nếu thử dùng nhiệt kế y tế (`35..42 °C`) đo nước nóng.
- [ ] **2. `khtn6-chuyen-the` — Sự chuyển thể của chất (rắn – lỏng – khí)**
  - **Tương tác:** Đun nước đá từ `-10 °C` đến `110 °C`, xem mô hình hạt 3 thể, tấm kính lạnh ngưng tụ hơi nước và đồ thị `T–t` trực tiếp.
  - **Khoa học & An toàn:** Đồ thị phải có 2 đoạn **nằm ngang** ở `0 °C` (đang nóng chảy) và `100 °C` (đang sôi ở `1 atm`); phân biệt bay hơi với sôi.
- [ ] **3. `khtn6-luc-nang-luong` — Biến dạng lò xo, lực ma sát và chuyển hóa năng lượng**
  - **Tương tác:** 3 tab riêng — (1) treo quả nặng đo `Δl = l - l₀`; (2) kéo khối gỗ trên kính/gỗ/nhám; (3) trượt máng nghiêng kèm cột cơ năng & nhiệt năng.
  - **Khoa học & An toàn:** Thể hiện **giới hạn đàn hồi** (quá tải lò xo dãn vĩnh viễn); phân biệt ma sát nghỉ vs trượt và cơ năng chuyển hóa thành nhiệt năng.
- [ ] **4. `khtn6-oxygen-khong-khi` — Tìm hiểu tỉ lệ thể tích oxygen trong không khí**
  - **Tương tác:** Châm nến, úp ống chia 5 vạch lên chậu dung dịch kiềm loãng pha màu, theo dõi nến tắt và mực nước dâng xấp xỉ `1/5` sau khi hệ nguội.
  - **Khoa học & An toàn:** Nêu rõ kết quả chỉ mang tính **gần đúng** và giải thích 3 nguyên nhân sai số (`CO₂`, nến tắt sớm, thay đổi nhiệt độ – áp suất).
- [ ] **5. `khtn6-hoa-tan-tach-chat` — Hòa tan chất rắn & tách chất khỏi hỗn hợp**
  - **Tương tác:** Quy trình 4 bước — trộn muối–cát vào nước → khuấy tan → rót qua phễu giấy lọc tách cát → đun cô cạn bát sứ.
  - **Khoa học & An toàn:** Ghi kết quả là **muối ăn kết tinh** (không khẳng định tinh khiết tuyệt đối); thêm cảnh báo bỏng nhiệt khi cô cạn.
- [ ] **6. `khtn6-kinh-hien-vi` — Phân biệt và sử dụng kính lúp, kính hiển vi quang học**
  - **Tương tác:** 2 tab — (1) kéo khoảng cách kính lúp (`5x–10x`) lấy nét gân lá; (2) chọn vật kính `4x → 10x → 40x`, vặn ốc sơ cấp & vi cấp.
  - **Khoa học & An toàn:** Tự tính độ phóng đại (`thị kính × vật kính`); cảnh báo chạm vỡ lamen và không hướng gương hứng nắng trực tiếp vào mắt.
- [ ] **7. `khtn6-quan-sat-te-bao` — Quan sát tế bào biểu bì thực vật và tế bào động vật**
  - **Tương tác:** 2 tab — làm tiêu bản vảy hành nhuộm iodine loãng và soi tiêu bản cố định tế bào niêm mạc miệng nhuộm xanh methylene; bấm vào từng bào quan để so sánh.
  - **Khoa học & An toàn:** Làm rõ biểu bì vảy hành **không có lục lạp** và sự hiện diện của thành tế bào ở thực vật.
- [ ] **8. `khtn6-vi-khuan-nguyen-sinh` — Quan sát nguyên sinh vật và hình dạng vi khuẩn sữa chua**
  - **Tương tác:** 2 tab có thanh tỉ lệ `μm` — nước ao ở `100x–400x` (trùng giày, trùng roi bơi) và tiêu bản sữa chua nhuộm ở `400x–1000x` (hình que/cầu nhỏ).
  - **Khoa học & An toàn:** Giải thích giới hạn độ phân giải kính hiển vi quang học với vi khuẩn (`1–5 μm`) và lưu ý vệ sinh mẫu nước ao.
- [ ] **9. `toan6-tinh-doi-xung` — Khám phá trục đối xứng và tâm đối xứng của hình phẳng**
  - **Tương tác:** Chọn 8 hình phẳng mẫu; gấp đôi kiểm tra trục đối xứng và xoay `180°` quanh điểm tâm.
  - **Khoa học:** Nêu rõ hình tròn có **vô số** trục đối xứng; tam giác đều chỉ có trục (không có tâm); hình bình hành tổng quát chỉ có tâm (không có trục).
- [ ] **10. `toan6-xac-suat-thuc-nghiem` — Phép thử nghiệm, sự kiện và xác suất thực nghiệm**
  - **Tương tác:** Chọn đồng xu hoặc xúc xắc cân đối, tung `1 / 10 / 50 / 200 / 1000` lần kèm bảng kiểm đếm và biểu đồ tỉ số `k/N`.
  - **Khoa học:** Giữ đúng thuật ngữ Toán 6, minh họa tỉ số `k/N` ổn định dần khi số lần thử `N` tăng lớn.

---

### 🔵 Thành viên 2 — LỚP 7 (12 bài • `simulations/grade7/`)

#### Bảng tóm tắt nhanh

| # | Mã ID | Tên bài mô phỏng | Môn | Thư viện JS gợi ý |
|---|---|---|---|---|
| 1 | `khtn7-toc-do-do-thi` | Đo tốc độ và đồ thị quãng đường – thời gian (s–t) | KHTN 7 | Canvas 2D + `recharts` |
| 2 | `khtn7-song-am` | Sóng âm, độ cao – độ to của âm và phản xạ âm | KHTN 7 | Web Audio API + Canvas 2D |
| 3 | `khtn7-anh-sang-guong-phang` | Định luật phản xạ ánh sáng và tạo ảnh bởi gương phẳng | KHTN 7 | SVG tương tác |
| 4 | `khtn7-nam-cham-dien` | Từ trường của nam châm và khảo sát nam châm điện | KHTN 7 | Canvas 2D + SVG |
| 5 | `khtn7-nguyen-tu-bohr` | Cấu tạo nguyên tử và mô hình trực quan Rutherford – Bohr | KHTN 7 | SVG (tùy chọn `three`) |
| 6 | `khtn7-phan-tu-lien-ket` | Đơn chất, hợp chất, liên kết hóa học và hóa trị | KHTN 7 | SVG + `three` (tùy chọn) |
| 7 | `khtn7-quang-hop` | Quang hợp ở thực vật và các yếu tố ảnh hưởng | KHTN 7 | SVG + Canvas 2D + `recharts` |
| 8 | `khtn7-ho-hap-te-bao` | Thí nghiệm khảo sát hô hấp tế bào ở hạt nảy mầm | KHTN 7 | SVG + `recharts` |
| 9 | `khtn7-van-chuyen-nuoc` | Vận chuyển nước ở thân và sự thoát hơi nước qua lá | KHTN 7 | SVG tương tác |
| 10 | `toan7-tam-giac-dong-quy` | Tam giác bằng nhau và bốn bộ đường đồng quy trong tam giác | Toán 7 | `jsxgraph` (hoặc SVG) |
| 11 | `toan7-bien-co-xac-suat` | Biến cố và xác suất của biến cố trong một số trò chơi đơn giản | Toán 7 | SVG + `recharts` |
| 12 | `toan7-hinh-khoi-3d` | Hình hộp chữ nhật, hình lập phương & lăng trụ đứng tam giác, tứ giác | Toán 7 | `three` (`ssr: false`) |

#### Yêu cầu chi tiết từng bài (Lớp 7)

- [ ] **1. `khtn7-toc-do-do-thi` — Đo tốc độ và đồ thị quãng đường – thời gian (s–t)**
  - **Tương tác:** 2 tab — (1) đặt 2 cổng quang điện đo `t`, tính `v = s/t`, đổi `m/s ↔ km/h`; (2) vẽ đồ thị `s–t` cho xe chạy đều, đứng yên và trượt máng nghiêng.
  - **Khoa học:** Đồ thị trượt nhanh dần trên máng nghiêng phải là **đường cong** đi lên; phân biệt tốc độ trung bình và tốc độ tức thời.
- [ ] **2. `khtn7-song-am` — Sóng âm, độ cao – độ to của âm và phản xạ âm**
  - **Tương tác:** Chỉnh `f (Hz)`, biên độ nguồn, khoảng cách micro (`m`), đổi vách phản xạ/tiêu âm; phát âm thật (có nút Mute) và vẽ sóng dao động ký.
  - **Khoa học & An toàn:** Tách bạch biên độ nguồn với độ to nghe được (`dB`, giảm theo khoảng cách); mô phỏng tiếng vang khi trễ `≥ 1/15 s`.
- [ ] **3. `khtn7-anh-sang-guong-phang` — Định luật phản xạ ánh sáng và tạo ảnh bởi gương phẳng**
  - **Tương tác:** Kéo tia tới trên bảng chia độ có pháp tuyến `IN`, chuyển gương phẳng/mặt nhám, kéo vật dựng ảnh ảo & đưa màn chắn kiểm tra.
  - **Khoa học & An toàn:** Đo `i` và `i'` so với **pháp tuyến `IN`**; chứng minh màn chắn không hứng được ảnh ảo; cảnh báo an toàn tia laser.
- [ ] **4. `khtn7-nam-cham-dien` — Từ trường của nam châm và khảo sát nam châm điện**
  - **Tương tác:** 2 tab — (1) rắc mạt sắt + đặt kim la bàn xác định chiều từ trường; (2) chỉnh số vòng dây, dòng điện, đảo cực pin & đếm kẹp giấy hút được.
  - **Khoa học & An toàn:** Tách rõ vai trò mạt sắt (chỉ thấy hình dạng) với kim la bàn (chiều ra Bắc `N` – vào Nam `S`); có biến trở hạn dòng.
- [ ] **5. `khtn7-nguyen-tu-bohr` — Cấu tạo nguyên tử và mô hình trực quan Rutherford – Bohr**
  - **Tương tác:** Kéo thả `p, n, e` cho `Z = 1..20` theo lớp `2/8/8`; tự nhận diện nguyên tố, điện tích hạt nhân và khối lượng (`amu`).
  - **Khoa học:** Luôn hiển thị ghi chú đây là **mô hình trực quan cấp THCS**, không phải quỹ đạo tròn phẳng tuyệt đối thực tế.
- [ ] **6. `khtn7-phan-tu-lien-ket` — Đơn chất, hợp chất, liên kết hóa học và hóa trị**
  - **Tương tác:** 2 tab — (1) nhường–nhận electron tạo `Na⁺, Cl⁻` ghép mạng tinh thể ion; (2) góp chung electron tạo `H₂, O₂, H₂O, CO₂` + ghép công thức theo hóa trị.
  - **Khoa học:** Không mô tả `NaCl` là phân tử góp chung electron; thể hiện đúng mạng tinh thể ion ở thể rắn.
- [ ] **7. `khtn7-quang-hop` — Quang hợp ở thực vật và các yếu tố ảnh hưởng**
  - **Tương tác:** 2 tab — (1) quy trình 4 bước thử tinh bột trên lá che giấy đen; (2) chỉnh đèn, `NaHCO₃`, nhiệt độ (`10–45 °C`) đếm bọt khí rong đuôi chó & thử tàn đóm đỏ.
  - **Khoa học & An toàn:** Đồ thị bọt khí theo nhiệt độ giảm mạnh khi `> 40 °C`; ghi chú bọt khí chỉ là dấu hiệu gián tiếp và cảnh báo đun cồn cách thủy.
- [ ] **8. `khtn7-ho-hap-te-bao` — Thí nghiệm khảo sát hô hấp tế bào ở hạt nảy mầm**
  - **Tương tác:** 2 tab đều có bình đối chứng (hạt luộc chín) — (1) 2 bình cách nhiệt vẽ đồ thị nhiệt độ; (2) dẫn khí qua 2 ống nước vôi trong `Ca(OH)₂`.
  - **Khoa học:** Mỗi dụng cụ kiểm chứng đúng 1 dấu hiệu (nhiệt kế → tỏa nhiệt; nước vôi trong → `CO₂`).
- [ ] **9. `khtn7-van-chuyen-nuoc` — Vận chuyển nước ở thân và sự thoát hơi nước qua lá**
  - **Tương tác:** 2 tab — (1) tua thời gian hoa trắng hút nước màu + cắt ngang thân soi mạch gỗ; (2) áp giấy `CoCl₂` lên 2 mặt lá bấm giờ chuyển hồng + đối chứng 2 cành bọc túi nylon.
  - **Khoa học & An toàn:** Phân tách rõ 2 thí nghiệm; cảnh báo dùng kẹp gắp giấy `CoCl₂`.
- [ ] **10. `toan7-tam-giac-dong-quy` — Tam giác bằng nhau và bốn bộ đường đồng quy trong tam giác**
  - **Tương tác:** 2 tab — (1) dựng tam giác kiểm chứng `c.c.c, c.g.c, g.c.g`; (2) kéo 3 đỉnh `A, B, C` (nhọn/vuông/tù) với 4 công tắc riêng cho `G, I, O, H`.
  - **Khoa học:** Khẳng định rõ 4 tâm `G, I, O, H` nói chung là **4 điểm phân biệt**, chỉ trùng nhau khi tam giác đều.
- [ ] **11. `toan7-bien-co-xac-suat` — Biến cố và xác suất của biến cố trong một số trò chơi đơn giản**
  - **Tương tác:** Rút thẻ `1–12` và vòng quay chia quạt đều (`1/n`) hoặc chỉnh góc quạt tùy ý (`góc / 360°`), đối chiếu lý thuyết với thực nghiệm.
  - **Khoa học:** Nêu rõ điều kiện đồng khả năng và giá trị `P = 0` (không thể), `P = 1` (chắc chắn), `0 < P < 1` (ngẫu nhiên).
- [ ] **12. `toan7-hinh-khoi-3d` — Hình hộp chữ nhật, hình lập phương & lăng trụ đứng tam giác, tứ giác**
  - **Tương tác:** Xoay 3D 4 khối hình, kéo thanh mở phẳng thành Net 2D, chỉnh kích thước `a, b, c, h` tự tính `S_xq`, `S_tp`, `V`.
  - **Khoa học:** Tô màu phân biệt mặt bên (`S_xq = C_đáy · h`) với 2 mặt đáy (`S_tp = S_xq + 2·S_đáy`).

---

### 🟠 Thành viên 3 — LỚP 8 (14 bài • `simulations/grade8/`)

#### Bảng tóm tắt nhanh

| # | Mã ID | Tên bài mô phỏng | Môn | Thư viện JS gợi ý |
|---|---|---|---|---|
| 1 | `khtn8-khoi-luong-rieng` | Xác định khối lượng riêng của vật rắn | KHTN 8 | SVG tương tác |
| 2 | `khtn8-ap-suat-chat-long` | Khảo sát áp suất chất lỏng theo độ sâu | KHTN 8 | SVG + `recharts` |
| 3 | `khtn8-ap-suat-archimedes` | Kiểm chứng lực đẩy Archimedes | KHTN 8 | `matter-js` (hoặc SVG) |
| 4 | `khtn8-moment-don-bay` | Moment lực và điều kiện cân bằng của đòn bẩy | KHTN 8 | `matter-js` (hoặc SVG) |
| 5 | `khtn8-mach-dien-don-gian` | Mạch điện đơn giản & đo cường độ dòng điện, hiệu điện thế | KHTN 8 | SVG (hoặc `konva`) |
| 6 | `khtn8-truyen-nhiet-no-vi-nhiet` | Các hình thức truyền nhiệt và sự nở vì nhiệt của các chất | KHTN 8 | Canvas 2D + SVG |
| 7 | `khtn8-bao-toan-khoi-luong` | Phản ứng hóa học và định luật bảo toàn khối lượng | KHTN 8 | SVG tương tác |
| 8 | `khtn8-dung-dich-toc-do` | Nồng độ dung dịch và các yếu tố ảnh hưởng tốc độ phản ứng | KHTN 8 | SVG + Canvas 2D + `recharts` |
| 9 | `khtn8-acid-base-ph` | Nhận biết và tính chất hóa học của Acid, Base, Oxide, Muối | KHTN 8 | SVG tương tác |
| 10 | `cn8-truyen-bien-doi-chuyen-dong` | Truyền và biến đổi chuyển động cơ khí | Công nghệ 8 | Canvas 2D |
| 11 | `cn8-hinh-chieu-vuong-goc` | Hình chiếu vuông góc và biểu diễn bản vẽ kỹ thuật | Công nghệ 8 | `three` (`ssr: false`) + SVG |
| 12 | `toan8-ham-so-bac-nhat` | Đồ thị hàm số bậc nhất y = ax + b (a ≠ 0) và hệ số góc | Toán 8 | `jsxgraph` (hoặc SVG) |
| 13 | `toan8-dinh-li-thales` | Định lí Thalès, đường trung bình và đường phân giác của tam giác | Toán 8 | `jsxgraph` (hoặc SVG) |
| 14 | `toan8-pythagore-dong-dang` | Định lí Pythagore và ứng dụng tam giác đồng dạng | Toán 8 | SVG (hoặc `jsxgraph`) |

#### Yêu cầu chi tiết từng bài (Lớp 8)

- [ ] **1. `khtn8-khoi-luong-rieng` — Xác định khối lượng riêng của vật rắn**
  - **Tương tác:** Kéo khối nhôm/sắt/đồng/gỗ lên cân đọc `m`, thả vào bình chia độ đọc `ΔV`, tính `D = m/V` và tra bảng chất liệu.
  - **Khoa học:** Quy đổi `g/cm³ ↔ kg/m³`, phân biệt `D_vật` với `D_lỏng` và trọng lượng riêng `d = 10·D`.
- [ ] **2. `khtn8-ap-suat-chat-long` — Khảo sát áp suất chất lỏng theo độ sâu**
  - **Tương tác:** Kéo đầu dò theo độ sâu `h`, xoay 4 hướng tại cùng `h`, đổi dầu/nước/nước muối và vẽ đồ thị `p–h`.
  - **Khoa học:** Xoay hướng ở cùng độ sâu `p` không đổi; kiểm chứng chính xác `p = d · h (Pa)`.
- [ ] **3. `khtn8-ap-suat-archimedes` — Kiểm chứng lực đẩy Archimedes**
  - **Tương tác:** Treo vật vào lực kế đo `P`, hạ vào bình tràn đo `P'`, cân nước tràn ra; có cả vật chìm hoàn toàn và khối gỗ nổi một phần.
  - **Khoa học:** Kiểm chứng `F_A = P - P' = d · V_chìm`; nhấn mạnh với vật nổi thì `V_chìm < V_vật`.
- [ ] **4. `khtn8-moment-don-bay` — Moment lực và điều kiện cân bằng của đòn bẩy**
  - **Tương tác:** Treo quả nặng trên thanh đòn bẩy, hỗ trợ lực kéo xiên góc có vẽ đường nét đứt cánh tay đòn vuông góc `d` từ trục `O`.
  - **Khoa học:** Tính `M = F·d (N·m)`, chỉ rõ khoảng cách trên thanh chỉ bằng `d` khi thanh **nằm ngang** và lực thẳng đứng; kiểm chứng `F₁d₁ = F₂d₂`.
- [ ] **5. `khtn8-mach-dien-don-gian` — Mạch điện đơn giản & đo cường độ dòng điện, hiệu điện thế**
  - **Tương tác:** Lắp nối dây nguồn pin (`1,5–6 V`), khóa K, bóng đèn, ampe kế, vôn kế (có chốt `+`/`-`).
  - **Khoa học & An toàn:** **Bắt buộc phát hiện đoản mạch** (báo `SafetyBanner variant="danger"` khi mắc song song ampe kế với nguồn/đèn) và báo đảo cực.
- [ ] **6. `khtn8-truyen-nhiet-no-vi-nhiet` — Các hình thức truyền nhiệt và sự nở vì nhiệt của các chất**
  - **Tương tác:** 2 tab — (1) 3 mô hình riêng cho Dẫn nhiệt, Đối lưu (dòng màu trong nước) và Bức xạ nhiệt; (2) Đun 3 thanh nhôm/đồng/sắt + băng kép.
  - **Khoa học & An toàn:** Không dùng thanh kim loại để kết luận đối lưu/bức xạ; thứ tự nở dài `Nhôm > Đồng > Sắt`; cảnh báo bỏng nhiệt.
- [ ] **7. `khtn8-bao-toan-khoi-luong` — Phản ứng hóa học và định luật bảo toàn khối lượng**
  - **Tương tác:** Nghiêng bình Landolt kín trộn `BaCl₂ + Na₂SO₄` trên cân `0,01 g`; tab đối chiếu `CaCO₃ + HCl` trong bình kín vs bình hở.
  - **Khoa học & An toàn:** Giải thích vai trò bắt buộc của **hệ kín** khi có khí; hiển thị cảnh báo độc tính cao của `BaCl₂`.
- [ ] **8. `khtn8-dung-dich-toc-do` — Nồng độ dung dịch và các yếu tố ảnh hưởng tốc độ phản ứng**
  - **Tương tác:** 2 tab — (1) pha chế dung dịch theo `C%` và `C_M = n/V (L)`; (2) tốc độ khí `CO₂` từ `CaCO₃` (viên vs bột) + `HCl` (`0,5 M / 1,5 M`, nhiệt độ) và `H₂O₂` có/không `MnO₂`.
  - **Khoa học & An toàn:** `V` là thể tích **dung dịch** tính bằng lít; chứng minh `MnO₂` không bị tiêu hao; cảnh báo an toàn hóa chất.
- [ ] **9. `khtn8-acid-base-ph` — Nhận biết và tính chất hóa học của Acid, Base, Oxide, Muối**
  - **Tương tác:** 3 tab — (1) thử quỳ tím, pH, phenolphthalein & trung hòa `HCl + NaOH`; (2) `HCl + Zn` và `HCl + CuO`; (3) `CuSO₄ + NaOH` và `Na₂CO₃ + HCl`.
  - **Khoa học & An toàn:** Không dùng giấy pH để kết luận tính chất oxide không tan hay muối; cảnh báo ăn mòn `HCl`/`NaOH`.
- [ ] **10. `cn8-truyen-bien-doi-chuyen-dong` — Truyền và biến đổi chuyển động cơ khí**
  - **Tương tác:** 3 chế độ — truyền động đai (thẳng/chéo), bánh răng ăn khớp (`Z₁, Z₂`), tay quay – con trượt.
  - **Khoa học:** Kiểm chứng `i = n₁/n₂ = D₂/D₁ = Z₂/Z₁` và chiều quay chính xác của từng cơ cấu.
- [ ] **11. `cn8-hinh-chieu-vuong-goc` — Hình chiếu vuông góc và biểu diễn bản vẽ kỹ thuật**
  - **Tương tác:** Xoay khối 3D có rãnh/lỗ và mở 3 mặt phẳng chiếu `90°` sang bản vẽ 2D kèm đường gióng kích thước.
  - **Khoa học:** Đúng **phương pháp chiếu góc thứ nhất (TCVN)**; cạnh thấy nét liền đậm, cạnh khuất nét đứt mảnh.
- [ ] **12. `toan8-ham-so-bac-nhat` — Đồ thị hàm số bậc nhất y = ax + b (a ≠ 0) và hệ số góc**
  - **Tương tác:** 2 đường thẳng trên `Oxy`, `ParamSlider` có `forbiddenValue={0}` cho `a, a'`, đánh dấu `(0; b)`, `(-b/a; 0)` và góc `α`.
  - **Khoa học:** Phân biệt trường hợp `a = 0` (hàm hằng `y = b`); tự kết luận cắt nhau, song song, trùng nhau.
- [ ] **13. `toan8-dinh-li-thales` — Định lí Thalès, đường trung bình và đường phân giác của tam giác**
  - **Tương tác:** 3 tab riêng — (1) trượt `B'C' // BC` tính tỉ số Thalès & hệ quả; (2) đường trung bình `MN`; (3) đường phân giác `AD` tính `DB/DC = AB/AC`.
  - **Khoa học:** Tách bạch điều kiện song song ở Tab 1–2 với tính chất đường phân giác (không song song) ở Tab 3.
- [ ] **14. `toan8-pythagore-dong-dang` — Định lí Pythagore và ứng dụng tam giác đồng dạng**
  - **Tương tác:** 2 tab — (1) ghép diện tích 3 hình vuông trên tam giác vuông xoay nhiều tư thế; (2) đo chiều cao bằng cọc tiêu và bóng nắng song song.
  - **Khoa học:** Luôn chỉ rõ cạnh huyền đối diện góc vuông; hiển thị đủ điều kiện góc bằng nhau trước khi lập tỉ số đồng dạng.

---

### 🟣 Thành viên 4 — LỚP 9 (14 bài • `simulations/grade9/`)

#### Bảng tóm tắt nhanh

| # | Mã ID | Tên bài mô phỏng | Môn | Thư viện JS gợi ý |
|---|---|---|---|---|
| 1 | `khtn9-co-nang` | Động năng, thế năng và sự chuyển hóa cơ năng | KHTN 9 | Canvas 2D (hoặc `matter-js`) + `recharts` |
| 2 | `khtn9-dinh-luat-ohm` | Định luật Ohm, đoạn mạch nối tiếp – song song, công suất & điện năng | KHTN 9 | SVG + `recharts` |
| 3 | `khtn9-cam-ung-dien-tu` | Hiện tượng cảm ứng điện từ và nguyên tắc tạo dòng điện xoay chiều | KHTN 9 | Canvas 2D |
| 4 | `khtn9-quang-hoc-thau-kinh` | Khúc xạ, phản xạ toàn phần, tán sắc qua lăng kính & thấu kính | KHTN 9 | SVG + Canvas 2D |
| 5 | `khtn9-day-hoat-dong-kim-loai` | Khảo sát dãy hoạt động hóa học của kim loại | KHTN 9 | SVG + Canvas 2D |
| 6 | `khtn9-hop-chat-huu-co` | Khảo sát các hợp chất hữu cơ tiêu biểu (Hydrocarbon & Dẫn xuất) | KHTN 9 | `three` + SVG |
| 7 | `khtn9-di-truyen-mendel` | Thí nghiệm lai đậu Hà Lan và các quy luật di truyền Mendel | KHTN 9 | SVG + `recharts` |
| 8 | `khtn9-dna-phien-ma-dich-ma` | Cấu trúc, tái bản DNA, phiên mã, dịch mã & đột biến gene | KHTN 9 | SVG tương tác |
| 9 | `khtn9-nguyen-phan-giam-phan` | Nhiễm sắc thể và quá trình phân bào nguyên phân, giảm phân | KHTN 9 | SVG / Canvas 2D |
| 10 | `toan9-he-thuc-luong-tam-giac` | Tỉ số lượng giác của góc nhọn & ứng dụng đo chiều cao | Toán 9 | SVG (hoặc `jsxgraph`) |
| 11 | `toan9-duong-tron-goc-noi-tiep` | Đường tròn, góc ở tâm, góc nội tiếp và tứ giác nội tiếp | Toán 9 | `jsxgraph` (hoặc SVG) |
| 12 | `toan9-parabol-phuong-trinh` | Đồ thị hàm số y = ax² (a ≠ 0) và phương trình bậc hai một ẩn | Toán 9 | `jsxgraph` (hoặc SVG) |
| 13 | `toan9-xac-suat-khong-gian-mau` | Phép thử ngẫu nhiên, không gian mẫu và xác suất của biến cố | Toán 9 | SVG + `recharts` |
| 14 | `toan9-hinh-tru-non-cau` | Hình trụ, hình nón và hình cầu trong thực tiễn | Toán 9 | `three` (`ssr: false`) |

#### Yêu cầu chi tiết từng bài (Lớp 9)

- [ ] **1. `khtn9-co-nang` — Động năng, thế năng và sự chuyển hóa cơ năng**
  - **Tương tác:** Con lắc đơn & máng cong; chỉnh `m, h`, mốc `h = 0`, bật/tắt ma sát kèm 4 cột (`W_đ`, `W_t`, `Q nhiệt năng`, `Tổng năng lượng`).
  - **Khoa học:** Khi có ma sát, cơ năng chuyển hóa thành nhiệt năng `Q` sao cho **Tổng năng lượng luôn bảo toàn** (đơn vị SI `J`).
- [ ] **2. `khtn9-dinh-luat-ohm` — Định luật Ohm, đoạn mạch nối tiếp – song song, công suất & điện năng**
  - **Tương tác:** Chỉnh `U (0–12 V)`, đổi 1 điện trở / nối tiếp / song song, vẽ đồ thị `I–U`, hiển thị **Oát kế (`W`)** và **Công tơ điện (`J`, `kWh`)**.
  - **Khoa học:** Nêu điều kiện nhiệt độ dây dẫn không đổi; phân biệt rõ công suất `P = U·I` với điện năng `W = P·t`.
- [ ] **3. `khtn9-cam-ung-dien-tu` — Hiện tượng cảm ứng điện từ và nguyên tắc tạo dòng điện xoay chiều**
  - **Tương tác:** Kéo nam châm quanh/trong cuộn dây nối điện kế kim `0`, đóng/ngắt nam châm điện đứng yên bên cạnh và quay khung dây tạo sóng xoay chiều.
  - **Khoa học:** Nam châm đứng yên → kim điện kế phải ở `0`; nhấn mạnh điều kiện **biến thiên từ thông**.
- [ ] **4. `khtn9-quang-hoc-thau-kinh` — Khúc xạ, phản xạ toàn phần, tán sắc qua lăng kính & thấu kính**
  - **Tương tác:** 3 tab — (1) định luật Snell & góc tới hạn `i_th`; (2) lăng kính tách ánh sáng trắng; (3) kéo vật trước thấu kính hội tụ/phân kì + di chuyển màn ảnh.
  - **Khoa học & An toàn:** Quang phổ phải là **dải màu liên tục** từ đỏ đến tím (không vẽ 7 sọc rời rạc); phân biệt ảnh thật (hứng được trên màn) vs ảnh ảo; cảnh báo an toàn quang học.
- [ ] **5. `khtn9-day-hoat-dong-kim-loai` — Khảo sát dãy hoạt động hóa học của kim loại**
  - **Tương tác:** 2 tab — (1) `Mg, Zn, Fe, Cu` với `HCl 1 M`; (2) `Fe + CuSO₄`, `Cu + FeSO₄`, `Cu + AgNO₃`.
  - **Khoa học & An toàn:** **Không đưa `Na` vào bộ thí nghiệm**; giữ nguyên `Cu + HCl` và `Cu + FeSO₄` là **không phản ứng**; cảnh báo an toàn hóa chất.
- [ ] **6. `khtn9-hop-chat-huu-co` — Khảo sát các hợp chất hữu cơ tiêu biểu (Hydrocarbon & Dẫn xuất)**
  - **Tương tác:** 5 tab độc lập — (1) `CH₄` vs `C₂H₄` (nước bromine); (2) Ethanol; (3) Acetic acid (`quỳ tím, CaCO₃`); (4) Ester hóa (`H₂SO₄` đặc, đun cách thủy); (5) Glucose tráng bạc (`AgNO₃/NH₃`).
  - **Khoa học & An toàn:** **Chỉ Glucose có phản ứng tráng bạc**; đủ điều kiện xúc tác/đun cách thủy cho ester hóa; cảnh báo hơi bromine, `H₂SO₄` đặc, cồn dễ cháy.
- [ ] **7. `khtn9-di-truyen-mendel` — Thí nghiệm lai đậu Hà Lan và các quy luật di truyền Mendel**
  - **Tương tác:** Lai 1 cặp & 2 cặp tính trạng, bảng Punnett `2×2` / `4×4`, mô phỏng cỡ mẫu nhỏ (`20`) vs lớn (`1000+` hạt).
  - **Khoa học:** Tách riêng biểu đồ tỉ lệ **kiểu gene** và **kiểu hình**; nêu đủ giả định nghiệm đúng `3:1` và `9:3:3:1`.
- [ ] **8. `khtn9-dna-phien-ma-dich-ma` — Cấu trúc, tái bản DNA, phiên mã, dịch mã & đột biến gene**
  - **Tương tác:** Ghép 2 mạch DNA ngược chiều (`3'→5'` và `5'→3'`), chạy tái bản, phiên mã `mRNA`, ribosome dịch mã từng codon và thử tạo đột biến điểm.
  - **Khoa học:** Phân biệt **mạch khuôn (`3'→5'`)** với **mạch mã hóa (`5'→3'`)**, chiều tổng hợp RNA (`5'→3'`), quy tắc `A_khuôn–U_RNA`.
- [ ] **9. `khtn9-nguyen-phan-giam-phan` — Nhiễm sắc thể và quá trình phân bào nguyên phân, giảm phân**
  - **Tương tác:** Thanh tua từng kì của tế bào `2n = 4` (tô màu NST bố/mẹ) cho Nguyên phân và Giảm phân I–II + sơ đồ sinh tinh vs sinh trứng.
  - **Khoa học:** Đúng số lần phân bào (`1` vs `2`); làm rõ sinh tinh tạo 4 tinh trùng còn sinh trứng chỉ tạo **1 trứng + 3 thể cực**.
- [ ] **10. `toan9-he-thuc-luong-tam-giac` — Tỉ số lượng giác của góc nhọn & ứng dụng đo chiều cao**
  - **Tương tác:** 2 tab — (1) tam giác vuông động chọn góc nhọn `B` hoặc `C` tự đổi nhãn Cạnh đối – Cạnh kề; (2) giác kế đo góc nâng `α`, khoảng cách `d`, chiều cao chân `h₀`.
  - **Khoa học:** Giới hạn góc nhọn `0° < α < 90°`; công thức chiều cao `H = d · tan α + h₀`.
- [ ] **11. `toan9-duong-tron-goc-noi-tiep` — Đường tròn, góc ở tâm, góc nội tiếp và tứ giác nội tiếp**
  - **Tương tác:** Tô màu phân biệt cung nhỏ `AB` và cung lớn `AB`; kéo đỉnh `M` tự do quanh đường tròn + kiểm tra tứ giác nội tiếp.
  - **Khoa học:** `M` trên cung lớn → `∠AMB = (1/2)∠AOB`; kéo `M` sang **cung nhỏ** → góc tù `180° - (1/2)∠AOB` chắn cung lớn.
- [ ] **12. `toan9-parabol-phuong-trinh` — Đồ thị hàm số y = ax² (a ≠ 0) và phương trình bậc hai một ẩn**
  - **Tương tác:** 2 tab tách biệt — (1) chỉ chỉnh `a ≠ 0` vẽ `(P): y = ax²`; (2) nhập `a ≠ 0, b, c` giải `ax² + bx + c = 0` (`Δ`, nghiệm, Viète) và vẽ tương giao `y = ax²` với `y = -bx - c`.
  - **Khoa học:** Không trộn lẫn hàm `y = ax²` với 3 tham số `a, b, c`; khóa `a = 0`.
- [ ] **13. `toan9-xac-suat-khong-gian-mau` — Phép thử ngẫu nhiên, không gian mẫu và xác suất của biến cố**
  - **Tương tác:** 2 tab — (1) 2 xúc xắc với bảng lưới `6×6` (`36` cặp có thứ tự); (2) hộp cầu 3 chế độ (có hoàn lại / lần lượt không hoàn lại / lấy đồng thời) + sơ đồ cây.
  - **Khoa học:** Khẳng định `n(Ω) = 36` cho 2 xúc xắc và cập nhật đúng `n(Ω)` theo từng quy tắc rút cầu đồng khả năng.
- [ ] **14. `toan9-hinh-tru-non-cau` — Hình trụ, hình nón và hình cầu trong thực tiễn**
  - **Tương tác:** Quay hình phẳng tạo khối 3D; mở phẳng 2D riêng cho hình trụ & hình nón; **mặt phẳng cắt 3D** cho hình cầu + bình đong `V_nón = 1/3 V_trụ`.
  - **Khoa học:** **Không làm nút trải phẳng cho hình cầu**; giải thích mặt cầu không có hình khai triển phẳng không biến dạng.
