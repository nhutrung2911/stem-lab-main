import { notFound } from "next/navigation";
import GradeOverviewView from "@/components/grade/GradeOverviewView";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import {
  GRADE_6_EXPERIMENTS,
  GRADE_6_INFO,
  GRADE_6_MAIN_SUBJECTS,
} from "@/constants/grade6";
import { GRADES } from "@/constants/grades";

export const dynamicParams = false;

export function generateStaticParams() {
  return GRADES.map((grade) => ({ grade }));
}

export async function generateMetadata({ params }) {
  const { grade } = await params;
  return {
    title: `Lớp ${grade} | STEM Lab`,
    description: `Danh mục môn học và thí nghiệm mô phỏng STEM trực quan dành cho học sinh Lớp ${grade}.`,
  };
}

export default async function GradePage({ params }) {
  const { grade } = await params;
  if (!GRADES.includes(grade)) notFound();

  if (grade === "6") {
    return (
      <>
        <GradeOverviewView
          info={GRADE_6_INFO}
          subjects={GRADE_6_MAIN_SUBJECTS}
          experiments={GRADE_6_EXPERIMENTS}
        />
        <ScrollToTopButton />
      </>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-border/80 bg-surface p-8 shadow-sm">
        <span className="inline-flex rounded-full border border-accent-orange/40 bg-secondary-light px-3.5 py-1 text-xs font-semibold text-accent-orange">
          Chương trình THCS • Lớp {grade}
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-text-primary sm:text-3xl">
          Lớp {grade}
        </h1>
        <p className="mt-2 text-sm text-text-muted">
          Nội dung môn học và thí nghiệm STEM dành cho Lớp {grade} đang được xây
          dựng.
        </p>
      </div>
    </main>
  );
}
