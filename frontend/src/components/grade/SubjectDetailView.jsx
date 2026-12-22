"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { hasSimulation } from "@/components/simulations/registry";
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
  const [activeExperiment, setActiveExperiment] = useState(null);

  const branchMap = useMemo(() => {
    const map = {};
    for (const b of branches) {
      map[b.id] = b;
    }
    return map;
  }, [branches]);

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

              return (
                <article
                  key={exp.id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-surface shadow-sm transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <div
                    className={`relative flex h-40 w-full items-center justify-center overflow-hidden bg-linear-to-b px-5 py-4 ${branch?.bannerClass || subject.bannerClass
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
                  </div>

                  <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${subject.badgeClass}`}
                      >
                        {subject.shortLabel}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-base font-bold leading-snug text-text-primary group-hover:text-primary">
                      {exp.title}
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

                      <button
                        type="button"
                        onClick={() => setActiveExperiment(exp)}
                        className="cursor-pointer rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-primary-hover"
                      >
                        Xem chi tiết
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== MODAL CHI TIẾT BÀI HỌC & MÔ PHỎNG ===== */}
      {activeExperiment && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="exp-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
          onClick={() => setActiveExperiment(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-border bg-surface shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`relative flex items-center justify-between bg-linear-to-r px-6 py-5 ${branchMap[activeExperiment.branchId]?.bannerClass ||
                subject.bannerClass
                }`}
            >
              <div>
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${subject.badgeClass}`}
                >
                  {subject.shortLabel}
                </span>
                <h3
                  id="exp-modal-title"
                  className="mt-2 text-lg font-extrabold text-text-primary sm:text-xl"
                >
                  {activeExperiment.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveExperiment(null)}
                aria-label="Đóng hộp thoại"
                className="ml-4 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-surface/90 text-text-secondary shadow-xs transition-colors hover:bg-surface hover:text-text-primary"
              >
                ✕
              </button>
            </div>

            <div className="space-y-5 px-6 py-5">
              <p className="text-sm leading-relaxed text-text-secondary">
                {activeExperiment.description}
              </p>

              <div className="rounded-xl border border-border bg-background px-4 py-3 text-xs text-text-secondary">
                <span className="font-bold text-text-primary">
                  Tham chiếu chương / bài học:{" "}
                </span>
                {activeExperiment.textbookRef}
              </div>

              {Array.isArray(activeExperiment.activities) &&
                activeExperiment.activities.length > 0 && (
                  <div>
                    <h4 className="text-sm font-bold text-text-primary">
                      Các hoạt động thí nghiệm thành phần
                    </h4>
                    <div className="mt-2 space-y-2">
                      {activeExperiment.activities.map((act) => (
                        <div
                          key={act.id}
                          className="rounded-xl border border-border/80 bg-background px-3.5 py-2.5"
                        >
                          <p className="text-xs font-bold text-primary-dark sm:text-sm">
                            {act.title}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                            {act.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              <div>
                <h4 className="text-sm font-bold text-text-primary">
                  Mục tiêu kiến thức cần đạt
                </h4>
                <ul className="mt-2 space-y-1.5">
                  {activeExperiment.objectives.map((obj) => (
                    <li
                      key={obj}
                      className="flex items-start gap-2 text-xs leading-relaxed text-text-secondary sm:text-sm"
                    >
                      <span className="mt-1 text-primary" aria-hidden="true">
                        ✓
                      </span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-bold text-text-primary">
                  Dụng cụ &amp; nguyên liệu mô phỏng
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeExperiment.materials.map((mat) => (
                    <span
                      key={mat}
                      className="rounded-lg border border-border bg-background px-3 py-1 text-xs font-medium text-text-secondary"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
              </div>

              {activeExperiment.safetyNote && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs leading-relaxed text-amber-900">
                  <span className="font-bold">
                    Lưu ý an toàn &amp; giới hạn khoa học:{" "}
                  </span>
                  {activeExperiment.safetyNote}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 bg-background px-6 py-4">
              <span className="text-xs text-text-muted">
                {activeExperiment.stepsCount} bước thực hành •{" "}
                {activeExperiment.duration} • Mức độ:{" "}
                <strong className="text-text-primary">
                  {activeExperiment.difficulty}
                </strong>
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveExperiment(null)}
                  className="cursor-pointer rounded-lg border border-border bg-surface px-4 py-2 text-xs font-semibold text-text-secondary transition-colors hover:bg-background"
                >
                  Đóng
                </button>
                {hasSimulation(activeExperiment.id) ? (
                  <Link
                    href={`/lop-${grade}/${subject.slug}/${activeExperiment.id}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-primary-hover"
                  >
                    Mở phòng mô phỏng →
                  </Link>
                ) : (
                  <button
                    type="button"
                    disabled
                    title="Phòng mô phỏng tương tác đang được phát triển"
                    className="cursor-not-allowed rounded-lg bg-primary/60 px-4 py-2 text-xs font-semibold text-white"
                  >
                    Mô phỏng (Sắp ra mắt)
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
