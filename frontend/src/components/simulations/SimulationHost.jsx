"use client";

import { createElement } from "react";
import Link from "next/link";
import { SIMULATION_REGISTRY } from "./registry";
import { SafetyBanner } from "./common";

export default function SimulationHost({ grade, subject, experiment }) {
  const SimulationComponent = SIMULATION_REGISTRY[experiment.id] || null;
  const backHref = `/lop-${grade}/${subject.slug}`;

  if (SimulationComponent) {
    return (
      <main className="min-h-[70vh] bg-background">
        {createElement(SimulationComponent, {
          grade,
          subject,
          experiment,
          backHref,
        })}
      </main>
    );
  }

  return (
    <main className="min-h-[70vh] bg-background py-10">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border/80 bg-surface p-6 shadow-xs sm:p-8">
          <span className="inline-block rounded-full bg-primary-light px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary-dark">
            {subject.shortLabel}
          </span>

          <h1 className="mt-3 text-xl font-extrabold text-text-primary sm:text-2xl">
            {experiment.title}
          </h1>

          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
            {experiment.description}
          </p>

          <div className="mt-5 rounded-xl border border-dashed border-primary/40 bg-secondary-light/60 p-4 text-xs leading-relaxed text-text-secondary sm:text-sm">
            <p className="font-bold text-primary-dark">
              Phòng mô phỏng đang được phát triển
            </p>
            <p className="mt-1">
              Thành viên phụ trách <strong>Lớp {grade}</strong> có thể tạo
              component mô phỏng trong{" "}
              <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-primary-dark">
                frontend/src/components/simulations/grade{grade}/
              </code>{" "}
              và đăng ký mã{" "}
              <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-primary-dark">
                &quot;{experiment.id}&quot;
              </code>{" "}
              trong{" "}
              <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-primary-dark">
                grade{grade}/index.js
              </code>
              .
            </p>
          </div>

          {experiment.safetyNote && (
            <SafetyBanner message={experiment.safetyNote} className="mt-4" />
          )}

          <div className="mt-6">
            <Link
              href={backHref}
              className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-primary-hover sm:text-sm"
            >
              ← Quay lại {subject.name} Lớp {grade}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
