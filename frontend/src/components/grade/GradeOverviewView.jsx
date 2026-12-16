import Link from "next/link";
import { GRADES } from "@/constants/grades";
import { SubjectIcon } from "./SubjectIcons";

function MainSubjectIllustration({ subjectId }) {
  if (subjectId === "khtn") {
    return (
      <svg viewBox="0 0 220 120" fill="none" className="h-32 w-56" aria-hidden="true">
        {/* Nguyên tử (Vật lý) */}
        <g transform="translate(14, 14)">
          <circle cx="34" cy="46" r="5" fill="#0284C7" />
          <ellipse cx="34" cy="46" rx="28" ry="11" transform="rotate(30 34 46)" stroke="#0EA5E9" strokeWidth="2.2" />
          <ellipse cx="34" cy="46" rx="28" ry="11" transform="rotate(-30 34 46)" stroke="#0EA5E9" strokeWidth="2.2" />
          <ellipse cx="34" cy="46" rx="28" ry="11" transform="rotate(90 34 46)" stroke="#38BDF8" strokeWidth="2" />
        </g>

        {/* Bình tam giác (Hóa học) */}
        <g transform="translate(82, 16)">
          <path d="M18 6h20M22 6v20L8 66a8 8 0 0 0 7.4 11h25.2a8 8 0 0 0 7.4-11L34 26V6" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 54h28l6 13a5 5 0 0 1-4.6 7H12.6a5 5 0 0 1-4.6-7l6-13Z" fill="#FED7AA" />
          <circle cx="24" cy="62" r="2.5" fill="#F97316" />
          <circle cx="33" cy="66" r="2" fill="#EA580C" />
          <circle cx="28" cy="44" r="2.2" fill="#FB923C" />
        </g>

        {/* Kính hiển vi (Sinh học) */}
        <g transform="translate(144, 18)">
          <path d="M12 76h44" stroke="#166534" strokeWidth="4" strokeLinecap="round" />
          <path d="M38 76a22 22 0 0 0 0-44h-5" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
          <rect x="22" y="14" width="13" height="28" rx="3.5" transform="rotate(-12 22 14)" fill="#DCFCE7" stroke="#166534" strokeWidth="2.2" />
          <path d="M15 54h28" stroke="#15803D" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="21" y="50" width="16" height="3.5" rx="1.5" fill="#FACC15" />
          <circle cx="53" cy="43" r="4.5" fill="#FFFFFF" stroke="#166534" strokeWidth="2.2" />
        </g>
      </svg>
    );
  }

  if (subjectId === "cong-nghe") {
    return (
      <svg viewBox="0 0 220 120" fill="none" className="h-32 w-56" aria-hidden="true">
        {/* Bánh răng ăn khớp (Cơ khí) */}
        <g transform="translate(20, 14)">
          <circle cx="42" cy="52" r="24" fill="#CCFBF1" stroke="#0D9488" strokeWidth="4" strokeDasharray="7 5" />
          <circle cx="42" cy="52" r="8" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2.5" />
          <circle cx="84" cy="36" r="16" fill="#FFEDD5" stroke="#EA580C" strokeWidth="3.5" strokeDasharray="6 4" />
          <circle cx="84" cy="36" r="5.5" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.2" />
        </g>

        {/* Bản vẽ hình chiếu vuông góc (Vẽ kỹ thuật) */}
        <g transform="translate(124, 18)">
          <rect x="6" y="8" width="38" height="28" rx="3" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.2" />
          <rect x="50" y="8" width="28" height="28" rx="3" fill="#FFEDD5" stroke="#EA580C" strokeWidth="2.2" />
          <rect x="6" y="44" width="38" height="24" rx="3" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.2" />
          <path d="M44 22h6M25 36v8" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="3 3" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 120" fill="none" className="h-32 w-56" aria-hidden="true">
      {/* Hình đối xứng (Hình học trực quan) */}
      <g transform="translate(22, 16)">
        <path d="M46 6v76" stroke="#7C3AED" strokeWidth="2.4" strokeDasharray="5 4" strokeLinecap="round" />
        <path d="M42 42C24 18 4 18 6 38c2 14 20 12 36 8Z" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="2.4" />
        <path d="M50 42c18-24 38-24 36-4-2 14-20 12-36 8Z" fill="#C4B5FD" stroke="#7C3AED" strokeWidth="2.4" />
        <path d="M42 48c-14 6-24 18-18 25 6 6 14-4 18-20Z" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2.4" />
        <path d="M50 48c14 6 24 18 18 25-6 6-14-4-18-20Z" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="2.4" />
        <circle cx="46" cy="45" r="3.5" fill="#F97316" />
      </g>

      {/* Xúc xắc & biểu đồ xác suất */}
      <g transform="translate(124, 24)">
        <rect x="0" y="24" width="38" height="38" rx="9" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.5" />
        <circle cx="11" cy="35" r="2.8" fill="#7C3AED" />
        <circle cx="27" cy="35" r="2.8" fill="#7C3AED" />
        <circle cx="19" cy="43" r="2.8" fill="#F97316" />
        <circle cx="11" cy="51" r="2.8" fill="#7C3AED" />
        <circle cx="27" cy="51" r="2.8" fill="#7C3AED" />

        <path d="M46 62h38" stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" />
        <rect x="50" y="38" width="8" height="24" rx="2.5" fill="#C4B5FD" />
        <rect x="61" y="20" width="8" height="42" rx="2.5" fill="#8B5CF6" />
        <rect x="72" y="30" width="8" height="32" rx="2.5" fill="#A78BFA" />
      </g>
    </svg>
  );
}

export default function GradeOverviewView({ info, subjects, experiments }) {
  const countBySubject = {};
  for (const exp of experiments) {
    countBySubject[exp.subjectId] = (countBySubject[exp.subjectId] || 0) + 1;
  }

  const otherGrades = GRADES.filter((g) => g !== info.grade);

  return (
    <main className="bg-background">
      {/* ===== 1. BANNER ĐẦU TRANG KHỐI LỚP ===== */}
      <section className="relative overflow-hidden border-b border-border/60 bg-linear-to-br from-secondary-light via-surface to-[#fefce8]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_8%_18%,rgba(134,239,172,0.28),transparent_42%),radial-gradient(circle_at_92%_85%,rgba(250,204,21,0.2),transparent_44%)]"
        />

        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="pointer-events-none absolute right-10 top-8 hidden h-28 w-28 text-primary/15 lg:block"
        >
          <ellipse cx="50" cy="50" rx="38" ry="15" transform="rotate(30 50 50)" />
          <ellipse cx="50" cy="50" rx="38" ry="15" transform="rotate(-30 50 50)" />
          <ellipse cx="50" cy="50" rx="38" ry="15" transform="rotate(90 50 50)" />
          <circle cx="50" cy="50" r="4" fill="currentColor" />
        </svg>

        <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
          <nav
            aria-label="Đường dẫn"
            className="flex items-center gap-2 text-xs font-medium text-text-muted sm:text-sm"
          >
            <Link href="/" className="transition-colors hover:text-primary">
              Trang chủ
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-primary-dark">
              Lớp {info.grade}
            </span>
          </nav>

          <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-orange/40 bg-surface px-3.5 py-1 text-xs font-semibold tracking-wide text-accent-orange shadow-xs">
                {info.curriculumBadge}
              </span>

              <h1 className="mt-3 text-2xl font-black tracking-tight text-text-primary sm:text-3xl lg:text-4xl">
                Khám phá STEM{" "}
                <span className="text-primary">Lớp {info.grade}</span>
              </h1>

              <p className="mt-2.5 text-sm leading-relaxed text-text-muted sm:text-base">
                {info.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:max-w-md lg:shrink-0">
              <div className="rounded-xl border border-border/80 bg-surface/90 px-4 py-3 text-center shadow-xs">
                <p className="text-xl font-extrabold text-primary sm:text-2xl">
                  {subjects.length}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-text-muted sm:text-xs">
                  Môn học
                </p>
              </div>
              <div className="rounded-xl border border-border/80 bg-surface/90 px-4 py-3 text-center shadow-xs">
                <p className="text-xl font-extrabold text-accent-orange sm:text-2xl">
                  {experiments.length}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-text-muted sm:text-xs">
                  Thí nghiệm
                </p>
              </div>
              <div className="rounded-xl border border-border/80 bg-surface/90 px-4 py-3 text-center shadow-xs">
                <p className="text-xl font-extrabold text-sky-600 sm:text-2xl">
                  100%
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-text-muted sm:text-xs">
                  Bám sát SGK
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 2. DANH MỤC MÔN HỌC CHÍNH ===== */}
      <section
        aria-labelledby="subjects-heading"
        className="py-10 sm:py-12 lg:py-16"
      >
        <div
          className={`mx-auto px-4 sm:px-6 lg:px-8 ${
            subjects.length >= 3 ? "max-w-7xl" : "max-w-5xl"
          }`}
        >
          <div className="text-center">
            <h2
              id="subjects-heading"
              className="text-xl font-extrabold tracking-tight text-text-primary sm:text-2xl lg:text-3xl"
            >
              Chọn môn học <span className="text-primary">Lớp {info.grade}</span>
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-text-muted sm:text-sm">
              Nhấn vào từng môn để xem danh sách bài học và các thí nghiệm mô
              phỏng tương ứng.
            </p>
          </div>

          <div
            className={`mt-8 grid grid-cols-1 gap-6 ${
              subjects.length >= 3
                ? "md:grid-cols-2 lg:grid-cols-3"
                : "md:grid-cols-2 lg:gap-8"
            }`}
          >
            {subjects.map((subject) => {
              const expCount = countBySubject[subject.id] || 0;
              const href = `/lop-${info.grade}/${subject.slug}`;

              return (
                <Link
                  key={subject.id}
                  href={href}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-surface shadow-sm transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-md"
                >
                  {/* Viền màu trên cùng */}
                  <div className={`h-1.5 w-full ${subject.topBarClass}`} />

                  {/* Banner minh họa */}
                  <div
                    className={`flex h-44 w-full items-center justify-center bg-linear-to-b px-6 py-4 ${subject.bannerClass}`}
                  >
                    <div className="transition-transform duration-300 group-hover:scale-105">
                      <MainSubjectIllustration subjectId={subject.id} />
                    </div>
                  </div>

                  {/* Nội dung thẻ */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${subject.iconWrapClass}`}
                        >
                          <SubjectIcon subjectId={subject.id} className="h-5 w-5" />
                        </span>
                        <div>
                          <span
                            className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${subject.badgeClass}`}
                          >
                            {subject.shortLabel}
                          </span>
                          <h3 className="mt-0.5 text-lg font-extrabold text-text-primary transition-colors group-hover:text-primary sm:text-xl">
                            {subject.name}
                          </h3>
                        </div>
                      </div>

                      <span className="shrink-0 rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-text-secondary">
                        {expCount} bài học
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-text-muted">
                      {subject.description}
                    </p>

                    {/* Tags phân môn / mảng kiến thức */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {subject.subSubjectTags.map((tag) => (
                        <span
                          key={tag.id}
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${tag.badgeClass}`}
                        >
                          {tag.label}
                        </span>
                      ))}
                    </div>

                    {/* Các chủ đề trọng tâm */}
                    <ul className="mt-4 space-y-2 border-t border-border/60 pt-4">
                      {subject.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-relaxed text-text-secondary sm:text-sm"
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${subject.topBarClass}`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Nút CTA */}
                    <div className="mt-auto pt-6">
                      <span
                        className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-xs transition-colors ${subject.ctaClass}`}
                      >
                        Vào học {subject.name}
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-200 group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== 3. CHUYỂN NHANH SANG CÁC KHỐI LỚP KHÁC ===== */}
      <section className="border-t border-border/60 bg-surface py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div>
            <h2 className="text-base font-bold text-text-primary sm:text-lg">
              Khám phá chương trình các khối lớp khác
            </h2>
            <p className="text-xs text-text-muted sm:text-sm">
              Hệ thống thí nghiệm STEM ảo xuyên suốt từ Lớp 6 đến Lớp 9.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {otherGrades.map((g) => (
              <Link
                key={g}
                href={`/lop-${g}`}
                className="rounded-xl border border-primary/30 bg-secondary-light px-4 py-2 text-sm font-semibold text-primary-dark transition-colors hover:bg-primary hover:text-white"
              >
                Lớp {g} →
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
