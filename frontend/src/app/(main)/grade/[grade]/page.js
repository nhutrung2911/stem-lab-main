import { notFound } from "next/navigation";
import GradeOverviewView from "@/components/grade/GradeOverviewView";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import { getGradeData } from "@/constants/gradeCatalog";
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

  const data = getGradeData(grade);
  if (!data) notFound();

  return (
    <>
      <GradeOverviewView
        info={data.info}
        subjects={data.subjects}
        experiments={data.experiments}
      />
      <ScrollToTopButton />
    </>
  );
}
