import { notFound } from "next/navigation";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import SubjectDetailView from "@/components/grade/SubjectDetailView";
import {
  getAllGradeSubjectParams,
  getGradeSubjectData,
} from "@/constants/gradeCatalog";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllGradeSubjectParams();
}

export async function generateMetadata({ params }) {
  const { grade, subject: subjectSlug } = await params;
  const data = getGradeSubjectData(grade, subjectSlug);
  if (!data) return { title: `Lớp ${grade} | STEM Lab` };

  return {
    title: `${data.subject.name} Lớp ${grade} | STEM Lab`,
    description: data.subject.description,
  };
}

export default async function GradeSubjectPage({ params }) {
  const { grade, subject: subjectSlug } = await params;
  const data = getGradeSubjectData(grade, subjectSlug);
  if (!data) notFound();

  return (
    <>
      <SubjectDetailView
        grade={grade}
        subject={data.subject}
        branches={data.branches}
        experiments={data.experiments}
        otherSubjects={data.otherSubjects}
      />
      <ScrollToTopButton />
    </>
  );
}
