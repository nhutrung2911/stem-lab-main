import Link from "next/link";
import { ExperimentIllustration, SubjectIcon } from "./SubjectIcons";

const DIFFICULTY_BADGE_STYLE = {
  "Cơ bản": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Trung bình": "bg-amber-50 text-amber-700 border-amber-200",
  "Nâng cao": "bg-rose-50 text-rose-700 border-rose-200",
};

export default function SubjectDetailView({
  grade,
  subject,
  branches,
  experiments,
  otherSubjects,
}) {
  const branchMap = {};
  for (const b of branches) {
    branchMap[b.id] = b;
  }

  return (
    <main className="bg-background">
      {/* ===== 1. BANNER MÔN HỌC ===== */}
      <section className="relative overflow-hidden border-b border-border/60 bg-linear-to-br from-secondary-light via-surface to-[#fefce8]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_8%_18%,rgba(134,239,172,0.26),transparent_42%),radial-gradient(circle_at_92%_85%,rgba(250,204,21,0.18),transparent_44%)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Đường dẫn"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-text-muted sm:text-sm"
          >
            <Link href="/" className="transition-colors hover:text-primary">
              Trang chủ
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={`/lop-${grade}`}
              className="transition-colors hover:text-primary"
            >
              Lớp {grade}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-primary-dark">
              {subject.name}
            </span>
          </nav>

          <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <span
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${subject.iconWrapClass}`}
                >
                  <SubjectIcon subjectId={subject.id} className="h-5 w-5" />
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${subject.badgeClass}`}
                >
                  {subject.shortLabel}
                </span>
              </div>

              <h1 className="mt-3 text-2xl font-black tracking-tight text-text-primary sm:text-3xl lg:text-4xl">
                {subject.name}{" "}
                <span className="text-primary">Lớp {grade}</span>
              </h1>

              <p className="mt-2 text-sm leading-relaxed text-text-muted sm:text-base">
                {subject.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href={`/lop-${grade}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-text-secondary shadow-xs transition-colors hover:border-primary/40 hover:text-primary sm:text-sm"
              >
                ← Quay lại Lớp {grade}
              </Link>
              {otherSubjects.map((other) => (
                <Link
                  key={other.id}
                  href={`/lop-${grade}/${other.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-primary/30 bg-secondary-light px-4 py-2 text-xs font-semibold text-primary-dark transition-colors hover:bg-primary hover:text-white sm:text-sm"
                >
                  Chuyển sang {other.name} →
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== 2. DANH SÁCH BÀI HỌC & THÍ NGHIỆM MÔ PHỎNG ===== */}
      <section
        aria-labelledby="lessons-heading"
        className="py-10 sm:py-12 lg:py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="lessons-heading"
                className="text-xl font-extrabold tracking-tight text-text-primary sm:text-2xl"
              >
                Bài học &amp; Thí nghiệm mô phỏng
              </h2>
              <p className="mt-1 text-xs text-text-muted sm:text-sm">
                Tổng cộng{" "}
                <span className="font-semibold text-text-primary">
                  {experiments.length}
                </span>{" "}
                bài học
              </p>
            </div>
          </div>

          {/* Lưới thẻ bài học / thí nghiệm */}
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {experiments.map((exp) => {
              const branch = branchMap[exp.branchId];
              const diffClass =
                DIFFICULTY_BADGE_STYLE[exp.difficulty] ||
                "bg-slate-100 text-slate-700 border-slate-200";
              const lessonHref = `/lop-${grade}/${subject.slug}/${exp.id}`;

              return (
                <article
                  key={exp.id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-surface shadow-sm transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <Link
                    href={lessonHref}
                    className={`relative flex h-40 w-full items-center justify-center overflow-hidden bg-linear-to-b px-5 py-4 ${
                      branch?.bannerClass || subject.bannerClass
                    }`}
                  >
                    <div className="transition-transform duration-300 group-hover:scale-105">
                      <ExperimentIllustration name={exp.illustration} />
                    </div>

                    <span
                      className={`absolute right-3 top-3 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${diffClass}`}
                    >
                      {exp.difficulty}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${subject.badgeClass}`}
                      >
                        {subject.shortLabel}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-base font-bold leading-snug text-text-primary transition-colors group-hover:text-primary">
                      <Link href={lessonHref}>{exp.title}</Link>
                    </h3>

                    <p className="mt-1.5 text-xs leading-relaxed text-text-muted sm:text-sm">
                      {exp.description}
                    </p>

                    <div className="mt-3.5 rounded-xl border border-border/70 bg-background px-3 py-2 text-[11px] leading-relaxed text-text-secondary">
                      <span className="font-semibold text-text-primary">
                        SGK:{" "}
                      </span>
                      {exp.textbookRef}
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-border/60 pt-4">
                      <div className="flex items-center gap-3 text-xs text-text-muted">
                        <span className="inline-flex items-center gap-1">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          >
                            <path d="M9 11l3 3L22 4" />
                            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                          </svg>
                          {exp.stepsCount} bước
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          >
                            <circle cx="12" cy="12" r="9" />
                            <path d="M12 7v5l3 2" />
                          </svg>
                          {exp.duration}
                        </span>
                      </div>

                      <Link
                        href={lessonHref}
                        className="rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-primary-hover"
                      >
                        Xem chi tiết
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
