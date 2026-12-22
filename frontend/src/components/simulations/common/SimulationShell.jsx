"use client";

import Link from "next/link";
import ActivityTabs from "./ActivityTabs";
import SafetyBanner from "./SafetyBanner";
import StepGuide from "./StepGuide";

export default function SimulationShell({
  title,
  subtitle,
  badge,
  backHref,
  backLabel = "Quay lại danh sách bài học",
  activities,
  activeActivityId,
  onActivityChange,
  isRunning,
  onToggleRun,
  onRecord,
  recordLabel = "Ghi số liệu",
  onReset,
  resetLabel = "Đặt lại",
  headerActions,
  stageClassName = "",
  metrics,
  controlsTitle = "Bảng điều khiển tham số",
  controls,
  steps,
  currentStep = 0,
  completedSteps = [],
  onSelectStep,
  safetyNote,
  safetyVariant = "warning",
  bottomPanel,
  children,
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Thanh tiêu đề & thao tác nhanh */}
      <div className="flex flex-col gap-4 rounded-2xl border border-border/80 bg-surface p-4 shadow-xs sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            {backHref && (
              <Link
                href={backHref}
                className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-semibold text-text-secondary transition-colors hover:border-primary/40 hover:text-primary"
              >
                ← {backLabel}
              </Link>
            )}
            {badge && (
              <span className="rounded-full bg-primary-light px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-primary-dark">
                {badge}
              </span>
            )}
          </div>

          <h1 className="mt-2 text-lg font-extrabold tracking-tight text-text-primary sm:text-xl lg:text-2xl">
            {title}
          </h1>

          {subtitle && (
            <p className="mt-1 text-xs leading-relaxed text-text-muted sm:text-sm">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
          {onToggleRun && (
            <button
              type="button"
              onClick={onToggleRun}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors sm:text-sm ${
                isRunning
                  ? "bg-accent-orange hover:bg-orange-600"
                  : "bg-primary hover:bg-primary-hover"
              }`}
            >
              {isRunning ? "⏸ Tạm dừng" : "▶ Chạy mô phỏng"}
            </button>
          )}

          {onRecord && (
            <button
              type="button"
              onClick={onRecord}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-primary/30 bg-secondary-light px-3.5 py-2 text-xs font-semibold text-primary-dark transition-colors hover:bg-primary hover:text-white sm:text-sm"
            >
              ＋ {recordLabel}
            </button>
          )}

          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-text-secondary transition-colors hover:border-slate-300 hover:bg-background hover:text-text-primary sm:text-sm"
            >
              ↺ {resetLabel}
            </button>
          )}

          {headerActions}
        </div>
      </div>

      {/* Bộ chuyển tab hoạt động thành phần (nếu bài có nhiều hoạt động) */}
      {Array.isArray(activities) && activities.length > 0 && (
        <ActivityTabs
          activities={activities}
          activeId={activeActivityId}
          onChange={onActivityChange}
          className="mt-4"
        />
      )}

      {/* Bố cục chính 2 cột: Trái (Sân khấu + Chỉ số + Bảng số liệu) | Phải (Điều khiển + Hướng dẫn + An toàn) */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          {/* Vùng sân khấu Canvas / SVG / 3D */}
          <div
            className={`relative overflow-hidden rounded-2xl border border-border/80 bg-surface p-4 shadow-xs sm:p-5 ${stageClassName}`}
          >
            {children}
          </div>

          {/* Các thẻ chỉ số đo trực tiếp */}
          {metrics}

          {/* Bảng số liệu hoặc biểu đồ phía dưới sân khấu */}
          {bottomPanel}
        </div>

        <aside className="space-y-4 lg:col-span-4">
          {controls && (
            <div className="rounded-2xl border border-border/80 bg-surface p-4 shadow-xs">
              <h2 className="text-xs font-bold uppercase tracking-wide text-text-primary sm:text-sm">
                {controlsTitle}
              </h2>
              <div className="mt-3 space-y-3">{controls}</div>
            </div>
          )}

          {Array.isArray(steps) && steps.length > 0 && (
            <StepGuide
              steps={steps}
              currentStep={currentStep}
              completedSteps={completedSteps}
              onSelectStep={onSelectStep}
            />
          )}

          {safetyNote && (
            <SafetyBanner variant={safetyVariant} message={safetyNote} />
          )}
        </aside>
      </div>
    </section>
  );
}
