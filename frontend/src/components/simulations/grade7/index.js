/**
 * KHÔNG GIAN CODE RIÊNG — THÀNH VIÊN PHỤ TRÁCH LỚP 7
 *
 * Quy trình thêm 1 bài mô phỏng mới (không cần sửa bất kỳ file nào ngoài thư mục grade7/):
 * 1. Tạo component mô phỏng trong thư mục này, ví dụ: Khtn7TocDoSim.jsx (có "use client" ở dòng đầu).
 * 2. Import component đó vào file này và gắn đúng mã `id` từ `src/constants/grade7.js` vào object bên dưới.
 * 3. Nút "Mở phòng mô phỏng" trên web sẽ tự động mở khóa cho bài đó!
 */

import Khtn7GuongPhangSim from "./Khtn7GuongPhangSim";
import Khtn7NguyenTuSim from "./Khtn7NguyenTuSim";
import Toan7HinhKhoiSim from "./Toan7HinhKhoiSim";
import Khtn7PhanTuSim from "./Khtn7PhanTuSim";
import Khtn7NamChamSim from "./Khtn7NamChamSim";
import Khtn7TocDoSim from "./Khtn7TocDoSim";
import Khtn7QuangHopSim from "./Khtn7QuangHopSim";
import Khtn7HoHapSim from "./Khtn7HoHapSim";
import Khtn7VanChuyenNuocSim from "./Khtn7VanChuyenNuocSim";
import Khtn7SongAmSim from "./Khtn7SongAmSim";
import Toan7TamGiacSim from "./Toan7TamGiacSim";
import Toan7XacSuatSim from "./Toan7XacSuatSim";

export const GRADE_7_SIMULATIONS = {
  "khtn7-toc-do-do-thi": Khtn7TocDoSim,
  "khtn7-song-am": Khtn7SongAmSim,
  "khtn7-anh-sang-guong-phang": Khtn7GuongPhangSim,
  "khtn7-nam-cham-dien": Khtn7NamChamSim,
  "khtn7-nguyen-tu-bohr": Khtn7NguyenTuSim,
  "khtn7-phan-tu-lien-ket": Khtn7PhanTuSim,
  "khtn7-quang-hop": Khtn7QuangHopSim,
  "khtn7-ho-hap-te-bao": Khtn7HoHapSim,
  "khtn7-van-chuyen-nuoc": Khtn7VanChuyenNuocSim,
  "toan7-tam-giac-dong-quy": Toan7TamGiacSim,
  "toan7-bien-co-xac-suat": Toan7XacSuatSim,
  "toan7-hinh-khoi-3d": Toan7HinhKhoiSim,
};
