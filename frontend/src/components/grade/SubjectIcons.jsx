export function SubjectIcon({ subjectId, className = "h-6 w-6" }) {
  const props = {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
    "aria-hidden": true,
  };

  switch (subjectId) {
    case "khtn":
      return (
        <svg {...props}>
          <path d="M9 3h6" />
          <path d="M10 3v5.6a2 2 0 0 1-.4 1.2L5.2 16a3 3 0 0 0 2.4 4.8h8.8a3 3 0 0 0 2.4-4.8l-4.4-6.2a2 2 0 0 1-.4-1.2V3" />
          <path d="M7.5 15h9" />
          <circle cx="11" cy="18" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="14" cy="17.2" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "vat-ly":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(30 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-30 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(90 12 12)" />
        </svg>
      );
    case "hoa-hoc":
      return (
        <svg {...props}>
          <path d="M9 3h6" />
          <path d="M10 3v5.6a2 2 0 0 1-.4 1.2L5.2 16a3 3 0 0 0 2.4 4.8h8.8a3 3 0 0 0 2.4-4.8l-4.4-6.2a2 2 0 0 1-.4-1.2V3" />
          <path d="M7.5 15h9" />
        </svg>
      );
    case "sinh-hoc":
      return (
        <svg {...props}>
          <path d="M6 18h8" />
          <path d="M3 22h18" />
          <path d="M14 22a7 7 0 1 0 0-14h-1" />
          <path d="M9 14h2" />
          <path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z" />
          <path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
        </svg>
      );
    case "xac-suat":
      return (
        <svg {...props}>
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <circle cx="9" cy="9" r="1" fill="currentColor" stroke="none" />
          <circle cx="15" cy="9" r="1" fill="currentColor" stroke="none" />
          <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
          <circle cx="9" cy="15" r="1" fill="currentColor" stroke="none" />
          <circle cx="15" cy="15" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "toan":
    case "toan-hoc":
    case "hinh-hoc":
    default:
      return (
        <svg {...props}>
          <path d="M12 3v18" strokeDasharray="3 3" />
          <path d="M9 6 4 12l5 6" />
          <path d="m15 6 5 6-5 6" />
        </svg>
      );
  }
}

export function ExperimentIllustration({ name }) {
  switch (name) {
    case "measurement":
      return (
        <svg viewBox="0 0 160 110" fill="none" className="h-28 w-40" aria-hidden="true">
          {/* Thước kẻ */}
          <rect x="18" y="64" width="96" height="22" rx="4" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          <path d="M32 64v8M44 64v5M56 64v8M68 64v5M80 64v8M92 64v5M104 64v8" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
          {/* Nhiệt kế */}
          <rect x="124" y="16" width="16" height="58" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
          <circle cx="132" cy="78" r="11" fill="#F97316" stroke="#0284C7" strokeWidth="2.5" />
          <rect x="129.5" y="34" width="5" height="38" rx="2.5" fill="#F97316" />
          {/* Đồng hồ bấm giây */}
          <circle cx="56" cy="36" r="18" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="2.5" />
          <path d="M52 14h8M56 14v4M56 36V26M56 36l8 5" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case "phase-change":
      return (
        <svg viewBox="0 0 160 110" fill="none" className="h-28 w-40" aria-hidden="true">
          {/* Rắn - nước đá */}
          <rect x="16" y="42" width="32" height="32" rx="6" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          <path d="M24 50h16M24 58h10" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          {/* Mũi tên */}
          <path d="M52 58h12m-4-4 4 4-4 4" stroke="#F97316" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          {/* Lỏng - giọt nước */}
          <path d="M84 34c0 0-16 20-16 30a16 16 0 0 0 32 0c0-10-16-30-16-30Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
          <path d="M78 62a6 6 0 0 0 6 6" stroke="#E0F2FE" strokeWidth="2.5" strokeLinecap="round" />
          {/* Mũi tên */}
          <path d="M104 58h12m-4-4 4 4-4 4" stroke="#F97316" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          {/* Khí - đám mây hơi */}
          <path d="M126 68h20a10 10 0 0 0 1-19.9A12 12 0 0 0 124 46a9 9 0 0 0 2 22Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          <path d="M128 32c2-4-2-6 0-10M140 30c2-4-2-6 0-10" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "force-spring":
      return (
        <svg viewBox="0 0 160 110" fill="none" className="h-28 w-40" aria-hidden="true">
          {/* Giá treo */}
          <path d="M36 16h56" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
          {/* Lò xo */}
          <path d="M64 16v8l-10 6 20 8-20 8 20 8-10 6v8" stroke="#0284C7" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          {/* Quả nặng */}
          <rect x="48" y="68" width="32" height="24" rx="5" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
          <text x="64" y="84" textAnchor="middle" fill="#854D0E" fontSize="11" fontWeight="700">100g</text>
          {/* Mũi tên lực đàn hồi và trọng lực */}
          <path d="M108 66V38m-5 6 5-6 5 6" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M124 54v28m-5-6 5 6 5-6" stroke="#F97316" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "oxygen-air":
      return (
        <svg viewBox="0 0 160 110" fill="none" className="h-28 w-40" aria-hidden="true">
          {/* Chậu nước */}
          <path d="M26 70h108v18a8 8 0 0 1-8 8H34a8 8 0 0 1-8-8V70Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          {/* Ống thủy tinh úp ngược */}
          <path d="M58 88V24a8 8 0 0 1 8-8h28a8 8 0 0 1 8 8v64" fill="#FFFFFF" fillOpacity="0.6" stroke="#475569" strokeWidth="2.5" />
          {/* Mực nước dâng 1/5 */}
          <rect x="60" y="72" width="40" height="16" fill="#38BDF8" fillOpacity="0.55" />
          {/* Vạch chia 5 phần */}
          <path d="M94 32h8M94 45h8M94 58h8M94 71h8" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
          {/* Cây nến */}
          <rect x="74" y="54" width="12" height="32" rx="2" fill="#FED7AA" stroke="#EA580C" strokeWidth="2" />
          {/* Ngọn lửa */}
          <path d="M80 35c0 0-7 8-7 13a7 7 0 0 0 14 0c0-5-7-13-7-13Z" fill="#F97316" />
          <path d="M80 42c0 0-3 3.5-3 6a3 3 0 0 0 6 0c0-2.5-3-6-3-6Z" fill="#FDE047" />
        </svg>
      );
    case "separation":
      return (
        <svg viewBox="0 0 160 110" fill="none" className="h-28 w-40" aria-hidden="true">
          {/* Phễu lọc */}
          <path d="M40 20h50L70 50v18h-10V50L40 20Z" fill="#FFEDD5" stroke="#EA580C" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Hạt cát giữ lại */}
          <circle cx="58" cy="34" r="2.2" fill="#9A3412" />
          <circle cx="66" cy="36" r="2.2" fill="#9A3412" />
          <circle cx="72" cy="32" r="2.2" fill="#9A3412" />
          {/* Giọt nước lọc */}
          <circle cx="65" cy="74" r="2.5" fill="#0EA5E9" />
          {/* Bình hứng */}
          <path d="M52 78h26l8 18a4 4 0 0 1-3.6 5.6H47.6A4 4 0 0 1 44 96l8-18Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          {/* Bát cô cạn bên phải */}
          <path d="M104 68h40a20 18 0 0 1-40 0Z" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.5" />
          <path d="M116 56c2-5-2-7 0-12M128 54c2-5-2-7 0-12" stroke="#F97316" strokeWidth="2" strokeLinecap="round" />
          <path d="M114 92c3-6 17-6 20 0" stroke="#F97316" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case "microscope":
      return (
        <svg viewBox="0 0 160 110" fill="none" className="h-28 w-40" aria-hidden="true">
          {/* Đế kính hiển vi */}
          <path d="M46 94h68" stroke="#166534" strokeWidth="5" strokeLinecap="round" />
          <path d="M84 94a28 28 0 0 0 0-56h-6" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
          {/* Thân ống kính */}
          <rect x="64" y="20" width="16" height="36" rx="4" transform="rotate(-12 64 20)" fill="#DCFCE7" stroke="#166534" strokeWidth="2.5" />
          {/* Bàn kính */}
          <path d="M54 68h36" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
          {/* Tiêu bản */}
          <rect x="62" y="63" width="20" height="4" rx="1.5" fill="#FACC15" />
          {/* Ốc điều chỉnh */}
          <circle cx="105" cy="54" r="6" fill="#FFFFFF" stroke="#166534" strokeWidth="2.5" />
        </svg>
      );
    case "cells":
      return (
        <svg viewBox="0 0 160 110" fill="none" className="h-28 w-40" aria-hidden="true">
          {/* Tế bào thực vật (lục giác/hình khối có thành) */}
          <rect x="22" y="24" width="52" height="62" rx="10" fill="#BBF7D0" stroke="#15803D" strokeWidth="3" />
          <rect x="28" y="30" width="40" height="50" rx="6" fill="#DCFCE7" stroke="#22C55E" strokeWidth="1.5" />
          <ellipse cx="48" cy="48" rx="11" ry="13" fill="#86EFAC" />
          <circle cx="48" cy="68" r="7" fill="#166534" />
          {/* Tế bào động vật (hình tròn mềm) */}
          <ellipse cx="116" cy="55" rx="26" ry="24" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.5" />
          <circle cx="116" cy="55" r="9" fill="#EA580C" />
          <circle cx="102" cy="44" r="2.5" fill="#CA8A04" />
          <circle cx="130" cy="66" r="2.5" fill="#CA8A04" />
        </svg>
      );
    case "microbes":
      return (
        <svg viewBox="0 0 160 110" fill="none" className="h-28 w-40" aria-hidden="true">
          {/* Vòng tròn thị trường kính hiển vi */}
          <circle cx="80" cy="55" r="42" fill="#ECFDF5" stroke="#16A34A" strokeWidth="2.5" strokeDasharray="5 4" />
          {/* Vi khuẩn hình que (sữa chua) */}
          <rect x="52" y="36" width="22" height="8" rx="4" transform="rotate(-20 52 36)" fill="#22C55E" />
          <rect x="86" y="34" width="20" height="8" rx="4" transform="rotate(25 86 34)" fill="#16A34A" />
          {/* Trùng giày / nguyên sinh vật */}
          <ellipse cx="78" cy="66" rx="22" ry="11" transform="rotate(-12 78 66)" fill="#A7F3D0" stroke="#059669" strokeWidth="2.2" />
          <circle cx="74" cy="66" r="4" fill="#047857" />
          <circle cx="88" cy="63" r="2.5" fill="#059669" />
        </svg>
      );
    case "symmetry":
      return (
        <svg viewBox="0 0 160 110" fill="none" className="h-28 w-40" aria-hidden="true">
          {/* Trục đối xứng */}
          <path d="M80 14v82" stroke="#7C3AED" strokeWidth="2.5" strokeDasharray="5 4" strokeLinecap="round" />
          {/* Cánh bướm đối xứng trái & phải */}
          <path d="M76 54C56 26 28 24 30 48c2 16 24 14 46 10Z" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="2.5" />
          <path d="M84 54c20-28 48-30 46-6-2 16-24 14-46 10Z" fill="#C4B5FD" stroke="#7C3AED" strokeWidth="2.5" />
          <path d="M76 58c-16 8-30 22-22 30 8 8 18-4 22-24Z" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2.5" />
          <path d="M84 58c16 8 30 22 22 30-8 8-18-4-22-24Z" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="2.5" />
          {/* Tâm đối xứng */}
          <circle cx="80" cy="56" r="4" fill="#F97316" />
        </svg>
      );
    case "probability":
    default:
      return (
        <svg viewBox="0 0 160 110" fill="none" className="h-28 w-40" aria-hidden="true">
          {/* Xúc xắc */}
          <rect x="24" y="34" width="44" height="44" rx="10" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.8" />
          <circle cx="36" cy="46" r="3.2" fill="#7C3AED" />
          <circle cx="56" cy="46" r="3.2" fill="#7C3AED" />
          <circle cx="46" cy="56" r="3.2" fill="#F97316" />
          <circle cx="36" cy="66" r="3.2" fill="#7C3AED" />
          <circle cx="56" cy="66" r="3.2" fill="#7C3AED" />
          {/* Biểu đồ cột tần suất */}
          <path d="M84 82h56" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="90" y="54" width="10" height="28" rx="3" fill="#C4B5FD" />
          <rect x="106" y="36" width="10" height="46" rx="3" fill="#8B5CF6" />
          <rect x="122" y="46" width="10" height="36" rx="3" fill="#A78BFA" />
        </svg>
      );
  }
}
