"use client";

import { createElement, useMemo, useState } from "react";
import Link from "next/link";
import { SIMULATION_REGISTRY } from "@/components/simulations/registry";
import { SafetyBanner, StepGuide } from "@/components/simulations/common";
import {
  markSectionCompleted,
  toggleSectionCompletion,
  useLessonProgressStore,
} from "@/lib/lessonProgress";
import { ExperimentIllustration, SubjectIcon } from "./SubjectIcons";

const DIFFICULTY_BADGE_STYLE = {
  "Cơ bản": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Trung bình": "bg-amber-50 text-amber-700 border-amber-200",
  "Nâng cao": "bg-rose-50 text-rose-700 border-rose-200",
};

const TABS = [
  { id: "overview", label: "Tổng quan & Lý thuyết" },
  { id: "simulation", label: "Thí nghiệm mô phỏng" },
  { id: "quiz", label: "Câu hỏi củng cố" },
];

function buildDefaultMockQuiz(experiment) {
  const firstObjective =
    experiment.objectives?.[0] || "Nắm vững kiến thức trọng tâm của bài học.";
  const firstMaterial = experiment.materials?.[0] || "Bộ dụng cụ thí nghiệm";

  return [
    {
      id: "mock-q1",
      question: `Mục tiêu trọng tâm nào sau đây thuộc nội dung bài "${experiment.title}"?`,
      options: [
        firstObjective,
        "Chỉ ghi nhớ kết quả mà không cần thực hiện hay quan sát thí nghiệm.",
        "Bỏ qua các đơn vị đo và điều kiện thực nghiệm khi tính toán.",
        "Áp dụng tùy ý một quy trình duy nhất cho mọi hiện tượng khoa học.",
      ],
      correctIndex: 0,
      explanation:
        "Đây là mục tiêu kiến thức trọng tâm được đối chiếu trực tiếp từ nội dung bài học.",
    },
    {
      id: "mock-q2",
      question: `Dụng cụ / phương tiện nào sau đây được sử dụng trong mô phỏng bài "${experiment.title}"?`,
      options: [
        "Không cần sử dụng bất kỳ dụng cụ hay mô hình nào.",
        firstMaterial,
        "Búa tạ công nghiệp và máy hàn hồ quang.",
        "Chỉ cần giấy trắng không có vạch chia.",
      ],
      correctIndex: 1,
      explanation: `Trong danh mục chuẩn bị của bài học có sử dụng: ${firstMaterial}.`,
    },
  ];
}

function buildDefaultPracticeSteps(experiment) {
  if (Array.isArray(experiment.activities) && experiment.activities.length > 0) {
    return experiment.activities.map((act) => ({
      title: act.title,
      text: act.description,
    }));
  }

  return [
    {
      title: "Chuẩn bị dụng cụ & điều kiện thí nghiệm",
      text: `Kiểm tra đầy đủ bộ dụng cụ mô phỏng (${(experiment.materials || []).slice(0, 2).join(", ")}) và đọc kỹ lưu ý an toàn trước khi bắt đầu.`,
    },
    {
      title: "Thiết lập tham số ban đầu",
      text: "Điều chỉnh các thông số đầu vào trong phòng mô phỏng về giá trị chuẩn theo kịch bản bài học.",
    },
    {
      title: "Thực hiện thao tác & quan sát hiện tượng",
      text: experiment.description,
    },
    {
      title: "Ghi nhận số liệu & rút ra kết luận",
      text: "Đối chiếu kết quả thu được với mục tiêu kiến thức cần đạt và hoàn thành phần câu hỏi củng cố.",
    },
  ];
}

export default function LessonDetailView({
  grade,
  subject,
  branches = [],
  experiments = [],
  experiment,
  lessonContent = null,
}) {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submittedQuiz, setSubmittedQuiz] = useState(false);

  const progressStore = useLessonProgressStore();
  const completedSections = useMemo(
    () =>
      Array.isArray(progressStore[experiment.id])
        ? progressStore[experiment.id]
        : [],
    [progressStore, experiment.id]
  );
  const completedCount = TABS.filter((t) =>
    completedSections.includes(t.id)
  ).length;
  const progressPercent = Math.round((completedCount / TABS.length) * 100);
  const isLessonCompleted = completedCount === TABS.length;

  const completedLessonsInSubject = useMemo(() => {
    return experiments.filter((item) => {
      const done = progressStore[item.id];
      return (
        Array.isArray(done) && TABS.every((tab) => done.includes(tab.id))
      );
    }).length;
  }, [experiments, progressStore]);

  const SimulationComponent = SIMULATION_REGISTRY[experiment.id] || null;
  const hasRealSim = Boolean(SimulationComponent);
  const backHref = `/lop-${grade}/${subject.slug}`;

  const branch = useMemo(
    () => branches.find((b) => b.id === experiment.branchId) || null,
    [branches, experiment.branchId]
  );

  const currentIndex = useMemo(
    () => experiments.findIndex((item) => item.id === experiment.id),
    [experiments, experiment.id]
  );
  const prevExperiment = currentIndex > 0 ? experiments[currentIndex - 1] : null;
  const nextExperiment =
    currentIndex >= 0 && currentIndex < experiments.length - 1
      ? experiments[currentIndex + 1]
      : null;

  const diffClass =
    DIFFICULTY_BADGE_STYLE[experiment.difficulty] ||
    "bg-slate-100 text-slate-700 border-slate-200";

  const practiceSteps = useMemo(
    () => lessonContent?.steps || buildDefaultPracticeSteps(experiment),
    [lessonContent, experiment]
  );

  const quizQuestions = useMemo(
    () => lessonContent?.quiz || buildDefaultMockQuiz(experiment),
    [lessonContent, experiment]
  );
  const isMockQuiz = !lessonContent?.quiz;

  const correctCount = useMemo(() => {
    return quizQuestions.reduce((acc, q) => {
      return acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
    }, 0);
  }, [quizQuestions, selectedAnswers]);

  const handleSelectOption = (questionId, optionIndex) => {
    if (submittedQuiz) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setSubmittedQuiz(false);
  };

  const handleSubmitQuiz = () => {
    setSubmittedQuiz(true);
    markSectionCompleted(experiment.id, "quiz");
  };

  const handleCompleteAndNext = (sectionId, nextTabId) => {
    markSectionCompleted(experiment.id, sectionId);
    if (nextTabId) setActiveTab(nextTabId);
  };

  return (
    <main className="min-h-[75vh] bg-background">
      {/* ===== 1. HEADER BÀI HỌC ===== */}
      <section className="relative overflow-hidden border-b border-border/60 bg-linear-to-br from-secondary-light via-surface to-[#fefce8]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_8%_18%,rgba(134,239,172,0.22),transparent_42%),radial-gradient(circle_at_92%_85%,rgba(250,204,21,0.16),transparent_44%)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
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
            <Link
              href={backHref}
              className="transition-colors hover:text-primary"
            >
              {subject.name}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="line-clamp-1 font-semibold text-primary-dark">
              {experiment.title}
            </span>
          </nav>

          <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${subject.iconWrapClass}`}
                >
                  <SubjectIcon subjectId={subject.id} className="h-4 w-4" />
                </span>
                <span
                  className={`rounded-full px-3 py-0.5 text-xs font-bold uppercase tracking-wide ${subject.badgeClass}`}
                >
                  {subject.shortLabel}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${diffClass}`}
                >
                  {experiment.difficulty}
                </span>
                <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-medium text-text-secondary">
                  {experiment.stepsCount} bước • {experiment.duration}
                </span>
              </div>

              <h1 className="mt-3 text-2xl font-black tracking-tight text-text-primary sm:text-3xl">
                {experiment.title}
              </h1>

              <p className="mt-2 text-sm leading-relaxed text-text-muted sm:text-base">
                {experiment.description}
              </p>

              <div className="mt-3 inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-border/80 bg-surface/90 px-3.5 py-1.5 text-xs text-text-secondary shadow-2xs">
                <span className="font-bold text-text-primary">SGK:</span>
                <span>{experiment.textbookRef}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
              <Link
                href={backHref}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-text-secondary shadow-xs transition-colors hover:border-primary/40 hover:text-primary sm:text-sm"
              >
                ← Danh sách bài học
              </Link>
              <button
                type="button"
                onClick={() => setActiveTab("simulation")}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-primary-hover sm:text-sm"
              >
                {hasRealSim ? "▶ Vào phòng mô phỏng" : "🧪 Xem khung mô phỏng"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 2. NỘI DUNG CHÍNH (2 CỘT: BÀI HỌC | SIDEBAR MỤC LỤC) ===== */}
      <section className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* CỘT CHÍNH */}
          <div className="space-y-6 lg:col-span-8 xl:col-span-9">
            {/* Thanh chuyển tab nội dung bài học */}
            <div
              role="tablist"
              aria-label="Các phần của bài học"
              className="flex flex-wrap gap-2 rounded-2xl border border-border/80 bg-surface p-2 shadow-xs"
            >
              {TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                const isDone = completedSections.includes(tab.id);
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-center text-xs font-bold transition-colors sm:text-sm ${
                      isActive
                        ? "bg-primary text-white shadow-xs"
                        : "text-text-secondary hover:bg-secondary-light hover:text-primary-dark"
                    }`}
                  >
                    {isDone && (
                      <span
                        aria-label="Đã hoàn thành"
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold ${
                          isActive
                            ? "bg-white text-primary"
                            : "bg-primary text-white"
                        }`}
                      >
                        ✓
                      </span>
                    )}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* ===== TAB 1: TỔNG QUAN & LÝ THUYẾT ===== */}
            {activeTab === "overview" && (
              <div className="space-y-5">
                {/* Minh họa & Mục tiêu */}
                <div className="overflow-hidden rounded-2xl border border-border/80 bg-surface shadow-xs">
                  <div
                    className={`flex flex-col items-center justify-between gap-4 border-b border-border/60 bg-linear-to-r px-6 py-5 sm:flex-row ${
                      branch?.bannerClass || subject.bannerClass
                    }`}
                  >
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-primary-dark">
                        Mục tiêu kiến thức cần đạt
                      </p>
                      <h2 className="mt-1 text-base font-extrabold text-text-primary sm:text-lg">
                        Sau bài học này, học sinh có thể:
                      </h2>
                    </div>
                    <div className="shrink-0">
                      <ExperimentIllustration name={experiment.illustration} />
                    </div>
                  </div>

                  <div className="p-5 sm:p-6">
                    <ul className="space-y-2.5">
                      {experiment.objectives.map((obj) => (
                        <li
                          key={obj}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                        >
                          <span
                            className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-light text-xs font-bold text-primary-dark"
                            aria-hidden="true"
                          >
                            ✓
                          </span>
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Các hoạt động thành phần (nếu có) */}
                {Array.isArray(experiment.activities) &&
                  experiment.activities.length > 0 && (
                    <div className="rounded-2xl border border-border/80 bg-surface p-5 shadow-xs sm:p-6">
                      <h2 className="text-base font-extrabold text-text-primary sm:text-lg">
                        Các hoạt động thí nghiệm thành phần
                      </h2>
                      <div className="mt-3.5 space-y-3">
                        {experiment.activities.map((act, idx) => (
                          <div
                            key={act.id}
                            className="rounded-xl border border-border/80 bg-background p-4"
                          >
                            <div className="flex items-center gap-2">
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                                {idx + 1}
                              </span>
                              <h3 className="text-sm font-bold text-primary-dark">
                                {act.title}
                              </h3>
                            </div>
                            <p className="mt-2 text-xs leading-relaxed text-text-secondary sm:text-sm">
                              {act.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                {/* Kiến thức trọng tâm (Sẵn khung cho data thật / hiển thị mock gọn gàng) */}
                <div className="rounded-2xl border border-border/80 bg-surface p-5 shadow-xs sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-base font-extrabold text-text-primary sm:text-lg">
                      Kiến thức trọng tâm &amp; Công thức
                    </h2>
                    {!lessonContent?.theory && (
                      <span className="rounded-full border border-dashed border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                        Khung mẫu — Sẵn sàng đổ data lý thuyết
                      </span>
                    )}
                  </div>

                  {lessonContent?.theory ? (
                    <div className="mt-3.5 space-y-3 text-sm leading-relaxed text-text-secondary">
                      {lessonContent.theory.map((block, i) => (
                        <div
                          key={block.heading || i}
                          className="rounded-xl border border-border/70 bg-background p-4"
                        >
                          {block.heading && (
                            <h3 className="text-sm font-bold text-text-primary">
                              {block.heading}
                            </h3>
                          )}
                          <p className="mt-1">{block.body}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-border/70 bg-background p-4">
                        <p className="text-xs font-bold uppercase tracking-wide text-primary-dark">
                          1. Khái niệm &amp; Hiện tượng chính
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-text-secondary sm:text-sm">
                          {experiment.description}
                        </p>
                      </div>
                      <div className="rounded-xl border border-border/70 bg-secondary-light/60 p-4">
                        <p className="text-xs font-bold uppercase tracking-wide text-primary-dark">
                          2. Công thức / Quy luật &amp; Điều kiện áp dụng
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-text-secondary sm:text-sm">
                          Khu vực này sẽ hiển thị tóm tắt công thức chuẩn, đơn
                          vị SI và ví dụ minh họa thực tế khi cập nhật dữ liệu
                          lý thuyết cho bài học.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Dụng cụ & Quy trình thực hành */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="rounded-2xl border border-border/80 bg-surface p-5 shadow-xs">
                    <h2 className="text-sm font-extrabold uppercase tracking-wide text-text-primary">
                      Dụng cụ &amp; nguyên liệu mô phỏng
                    </h2>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {experiment.materials.map((mat) => (
                        <span
                          key={mat}
                          className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-text-secondary"
                        >
                          {mat}
                        </span>
                      ))}
                    </div>
                  </div>

                  <StepGuide
                    title="Quy trình thực hành dự kiến"
                    steps={practiceSteps}
                    currentStep={0}
                  />
                </div>

                {experiment.safetyNote && (
                  <SafetyBanner message={experiment.safetyNote} />
                )}

                {/* Thanh đánh dấu hoàn thành mục 1 */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-surface px-5 py-4 shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                        completedSections.includes("overview")
                          ? "bg-primary text-white"
                          : "bg-slate-100 text-text-muted"
                      }`}
                    >
                      {completedSections.includes("overview") ? "✓" : "1"}
                    </span>
                    <span className="text-xs font-semibold text-text-primary sm:text-sm">
                      {completedSections.includes("overview")
                        ? "Đã hoàn thành mục Tổng quan & Lý thuyết"
                        : "Đánh dấu hoàn thành sau khi đọc xong phần lý thuyết"}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        toggleSectionCompletion(experiment.id, "overview")
                      }
                      className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                        completedSections.includes("overview")
                          ? "border-primary/40 bg-secondary-light text-primary-dark hover:bg-primary-light"
                          : "border-border bg-surface text-text-secondary hover:border-primary/40 hover:text-primary"
                      }`}
                    >
                      {completedSections.includes("overview")
                        ? "✓ Đã hoàn thành"
                        : "Đánh dấu hoàn thành"}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleCompleteAndNext("overview", "simulation")
                      }
                      className="cursor-pointer rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-primary-hover"
                    >
                      Hoàn thành &amp; Sang mô phỏng →
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ===== TAB 2: PHÒNG THÍ NGHIỆM MÔ PHỎNG ===== */}
            {activeTab === "simulation" && (
              <div className="space-y-4">
                {hasRealSim ? (
                  <div className="-mx-4 sm:-mx-6 lg:mx-0">
                    {createElement(SimulationComponent, {
                      grade,
                      subject,
                      experiment,
                      backHref,
                    })}
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-2xl border border-border/80 bg-surface shadow-xs">
                    {/* Thanh toolbar mock của phòng thí nghiệm */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 bg-background px-5 py-3">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                        <span className="text-xs font-bold text-text-primary sm:text-sm">
                          Phòng thí nghiệm ảo — {experiment.title}
                        </span>
                      </div>
                      <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                        Đang phát triển mô phỏng
                      </span>
                    </div>

                    {/* Khung sân khấu mock 2 cột */}
                    <div className="grid grid-cols-1 gap-5 p-5 lg:grid-cols-12">
                      <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-primary/40 bg-linear-to-b from-secondary-light/60 to-background p-6 text-center lg:col-span-8">
                        <div className="scale-110">
                          <ExperimentIllustration
                            name={experiment.illustration}
                          />
                        </div>
                        <p className="mt-4 text-sm font-bold text-text-primary">
                          Khu vực sân khấu mô phỏng tương tác (Canvas / SVG / 3D)
                        </p>
                        <p className="mt-1 max-w-md text-xs leading-relaxed text-text-muted">
                          Thành viên phụ trách <strong>Lớp {grade}</strong> gắn
                          component vào{" "}
                          <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[11px] text-primary-dark">
                            simulations/grade{grade}/index.js
                          </code>{" "}
                          với mã{" "}
                          <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[11px] text-primary-dark">
                            &quot;{experiment.id}&quot;
                          </code>{" "}
                          thì khung này sẽ tự động thay bằng mô phỏng thật.
                        </p>
                      </div>

                      <div className="space-y-3 rounded-2xl border border-border/80 bg-background/70 p-4 lg:col-span-4">
                        <p className="text-xs font-bold uppercase tracking-wide text-text-primary">
                          Bảng điều khiển (Khung mẫu)
                        </p>
                        <div className="space-y-2.5">
                          <div className="rounded-xl border border-border bg-surface p-3">
                            <div className="flex justify-between text-xs font-semibold text-text-secondary">
                              <span>Tham số thí nghiệm 1</span>
                              <span className="font-mono text-primary-dark">
                                —
                              </span>
                            </div>
                            <div className="mt-2 h-2 w-full rounded-full bg-slate-200">
                              <div className="h-2 w-1/2 rounded-full bg-primary/50" />
                            </div>
                          </div>
                          <div className="rounded-xl border border-border bg-surface p-3">
                            <div className="flex justify-between text-xs font-semibold text-text-secondary">
                              <span>Tham số thí nghiệm 2</span>
                              <span className="font-mono text-primary-dark">
                                —
                              </span>
                            </div>
                            <div className="mt-2 h-2 w-full rounded-full bg-slate-200">
                              <div className="h-2 w-1/3 rounded-full bg-primary/50" />
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2 pt-1">
                          <button
                            type="button"
                            disabled
                            className="flex-1 cursor-not-allowed rounded-xl bg-primary/50 py-2 text-xs font-semibold text-white"
                          >
                            ▶ Chạy thử
                          </button>
                          <button
                            type="button"
                            disabled
                            className="cursor-not-allowed rounded-xl border border-border bg-surface px-3 py-2 text-xs font-semibold text-text-muted"
                          >
                            ↺ Đặt lại
                          </button>
                        </div>
                      </div>
                    </div>

                    {experiment.safetyNote && (
                      <div className="px-5 pb-5">
                        <SafetyBanner message={experiment.safetyNote} />
                      </div>
                    )}
                  </div>
                )}

                {/* Thanh đánh dấu hoàn thành mục 2 */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-surface px-5 py-4 shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                        completedSections.includes("simulation")
                          ? "bg-primary text-white"
                          : "bg-slate-100 text-text-muted"
                      }`}
                    >
                      {completedSections.includes("simulation") ? "✓" : "2"}
                    </span>
                    <span className="text-xs font-semibold text-text-primary sm:text-sm">
                      {completedSections.includes("simulation")
                        ? "Đã hoàn thành mục Thí nghiệm mô phỏng"
                        : "Hoàn thành thực hành mô phỏng để chuyển sang câu hỏi củng cố"}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        toggleSectionCompletion(experiment.id, "simulation")
                      }
                      className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                        completedSections.includes("simulation")
                          ? "border-primary/40 bg-secondary-light text-primary-dark hover:bg-primary-light"
                          : "border-border bg-surface text-text-secondary hover:border-primary/40 hover:text-primary"
                      }`}
                    >
                      {completedSections.includes("simulation")
                        ? "✓ Đã hoàn thành"
                        : "Đánh dấu hoàn thành"}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleCompleteAndNext("simulation", "quiz")
                      }
                      className="cursor-pointer rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-primary-hover"
                    >
                      Hoàn thành &amp; Làm câu hỏi củng cố →
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ===== TAB 3: CÂU HỎI CỦNG CỐ (QUIZ) ===== */}
            {activeTab === "quiz" && (
              <div className="rounded-2xl border border-border/80 bg-surface p-5 shadow-xs sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-4">
                  <div>
                    <h2 className="text-base font-extrabold text-text-primary sm:text-lg">
                      Câu hỏi củng cố kiến thức
                    </h2>
                    <p className="mt-0.5 text-xs text-text-muted">
                      Chọn đáp án đúng nhất cho từng câu hỏi rồi nhấn kiểm tra
                      kết quả.
                    </p>
                  </div>
                  {isMockQuiz && (
                    <span className="rounded-full border border-dashed border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                      Câu hỏi mẫu (Mock)
                    </span>
                  )}
                </div>

                <div className="mt-5 space-y-5">
                  {quizQuestions.map((q, qIdx) => {
                    const chosen = selectedAnswers[q.id];
                    return (
                      <div
                        key={q.id}
                        className="rounded-xl border border-border/80 bg-background/70 p-4"
                      >
                        <p className="text-sm font-bold text-text-primary">
                          Câu {qIdx + 1}: {q.question}
                        </p>

                        <div className="mt-3 space-y-2">
                          {q.options.map((opt, optIdx) => {
                            const isSelected = chosen === optIdx;
                            const isCorrect = optIdx === q.correctIndex;

                            let optionStyle =
                              "border-border bg-surface text-text-secondary hover:border-primary/40 hover:bg-secondary-light/50";
                            if (submittedQuiz) {
                              if (isCorrect) {
                                optionStyle =
                                  "border-emerald-400 bg-emerald-50 text-emerald-900 font-semibold";
                              } else if (isSelected && !isCorrect) {
                                optionStyle =
                                  "border-rose-300 bg-rose-50 text-rose-900";
                              }
                            } else if (isSelected) {
                              optionStyle =
                                "border-primary bg-secondary-light text-primary-dark font-semibold";
                            }

                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => handleSelectOption(q.id, optIdx)}
                                className={`flex w-full cursor-pointer items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs leading-relaxed transition-colors sm:text-sm ${optionStyle}`}
                              >
                                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current text-[11px] font-bold">
                                  {String.fromCharCode(65 + optIdx)}
                                </span>
                                <span>{opt}</span>
                              </button>
                            );
                          })}
                        </div>

                        {submittedQuiz && q.explanation && (
                          <p className="mt-3 rounded-lg bg-surface px-3 py-2 text-xs leading-relaxed text-text-secondary">
                            <strong className="text-primary-dark">
                              Giải thích:{" "}
                            </strong>
                            {q.explanation}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                  {submittedQuiz ? (
                    <p className="text-sm font-bold text-primary-dark">
                      Kết quả: {correctCount}/{quizQuestions.length} câu đúng
                    </p>
                  ) : (
                    <p className="text-xs text-text-muted">
                      Đã chọn {Object.keys(selectedAnswers).length}/
                      {quizQuestions.length} câu
                    </p>
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleResetQuiz}
                      className="cursor-pointer rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-text-secondary transition-colors hover:bg-background"
                    >
                      Làm lại
                    </button>
                    {!submittedQuiz && (
                      <button
                        type="button"
                        onClick={handleSubmitQuiz}
                        disabled={
                          Object.keys(selectedAnswers).length <
                          quizQuestions.length
                        }
                        className="cursor-pointer rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Kiểm tra đáp án &amp; Hoàn thành
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ===== THANH CHUYỂN BÀI TRƯỚC / BÀI TIẾP THEO ===== */}
            <div className="grid grid-cols-1 gap-3 border-t border-border/70 pt-4 sm:grid-cols-2">
              {prevExperiment ? (
                <Link
                  href={`/lop-${grade}/${subject.slug}/${prevExperiment.id}`}
                  className="group flex flex-col rounded-2xl border border-border/80 bg-surface p-4 shadow-2xs transition-colors hover:border-primary/40 hover:bg-secondary-light/40"
                >
                  <span className="text-[11px] font-semibold text-text-muted">
                    ← Bài trước
                  </span>
                  <span className="mt-1 line-clamp-1 text-sm font-bold text-text-primary group-hover:text-primary">
                    {prevExperiment.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {nextExperiment && (
                <Link
                  href={`/lop-${grade}/${subject.slug}/${nextExperiment.id}`}
                  className="group flex flex-col items-end rounded-2xl border border-border/80 bg-surface p-4 text-right shadow-2xs transition-colors hover:border-primary/40 hover:bg-secondary-light/40"
                >
                  <span className="text-[11px] font-semibold text-text-muted">
                    Bài tiếp theo →
                  </span>
                  <span className="mt-1 line-clamp-1 text-sm font-bold text-text-primary group-hover:text-primary">
                    {nextExperiment.title}
                  </span>
                </Link>
              )}
            </div>
          </div>

          {/* ===== SIDEBAR PHẢI: TIẾN ĐỘ HOÀN THÀNH & DANH SÁCH BÀI HỌC ===== */}
          <aside className="space-y-4 lg:col-span-4 xl:col-span-3">
            {/* Thẻ tiến độ hoàn thành các mục của bài hiện tại */}
            <div className="rounded-2xl border border-border/80 bg-surface p-4 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xs font-extrabold uppercase tracking-wide text-text-primary sm:text-sm">
                  Tiến độ bài học
                </h2>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    isLessonCompleted
                      ? "bg-primary text-white"
                      : "bg-primary-light text-primary-dark"
                  }`}
                >
                  {completedCount}/{TABS.length} mục ({progressPercent}%)
                </span>
              </div>

              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-primary transition-[width] duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <ul className="mt-3 space-y-1.5">
                {TABS.map((tab) => {
                  const isDone = completedSections.includes(tab.id);
                  return (
                    <li
                      key={tab.id}
                      className="flex items-center justify-between gap-2 rounded-xl border border-border/60 bg-background/70 px-3 py-2 text-xs"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`cursor-pointer truncate text-left font-medium transition-colors hover:text-primary ${
                          isDone
                            ? "text-primary-dark line-through decoration-primary/50"
                            : "text-text-secondary"
                        }`}
                      >
                        {tab.label}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          toggleSectionCompletion(experiment.id, tab.id)
                        }
                        aria-label={
                          isDone
                            ? `Bỏ đánh dấu hoàn thành mục ${tab.label}`
                            : `Đánh dấu hoàn thành mục ${tab.label}`
                        }
                        className={`flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-md border text-[11px] font-bold transition-colors ${
                          isDone
                            ? "border-primary bg-primary text-white"
                            : "border-slate-300 bg-surface text-transparent hover:border-primary"
                        }`}
                      >
                        ✓
                      </button>
                    </li>
                  );
                })}
              </ul>

              {isLessonCompleted && (
                <p className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-center text-xs font-bold text-emerald-800">
                  🎉 Bạn đã hoàn thành bài học này!
                </p>
              )}
            </div>

            <div className="sticky top-20 rounded-2xl border border-border/80 bg-surface p-4 shadow-xs">
              <div className="flex items-center justify-between gap-2 border-b border-border/70 pb-3">
                <div>
                  <h2 className="text-xs font-extrabold uppercase tracking-wide text-text-primary sm:text-sm">
                    Bài học {subject.shortLabel}
                  </h2>
                  <p className="mt-0.5 text-[11px] text-text-muted">
                    Đã xong {completedLessonsInSubject}/{experiments.length} bài
                  </p>
                </div>
                <span className="rounded-full bg-primary-light px-2 py-0.5 text-[11px] font-bold text-primary-dark">
                  {currentIndex + 1}/{experiments.length}
                </span>
              </div>

              <ul className="mt-3 max-h-[52vh] space-y-1.5 overflow-y-auto pr-1">
                {experiments.map((item, idx) => {
                  const isCurrent = item.id === experiment.id;
                  const itemHasSim = Boolean(SIMULATION_REGISTRY[item.id]);
                  const itemDone =
                    Array.isArray(progressStore[item.id]) &&
                    TABS.every((t) => progressStore[item.id].includes(t.id));

                  return (
                    <li key={item.id}>
                      <Link
                        href={`/lop-${grade}/${subject.slug}/${item.id}`}
                        className={`flex items-start gap-2.5 rounded-xl border px-3 py-2.5 text-xs transition-colors ${
                          isCurrent
                            ? "border-primary/40 bg-secondary-light font-bold text-primary-dark"
                            : "border-transparent text-text-secondary hover:border-border hover:bg-background hover:text-text-primary"
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                            itemDone
                              ? "bg-primary text-white"
                              : isCurrent
                                ? "bg-primary text-white"
                                : "bg-slate-100 text-text-muted"
                          }`}
                        >
                          {itemDone ? "✓" : idx + 1}
                        </span>
                        <span className="min-w-0 flex-1 leading-snug">
                          {item.title}
                          {itemHasSim && (
                            <span className="ml-1.5 inline-block rounded bg-emerald-100 px-1.5 py-0.2 text-[10px] font-semibold text-emerald-700">
                              Sim
                            </span>
                          )}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
