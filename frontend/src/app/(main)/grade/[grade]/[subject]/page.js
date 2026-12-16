import { notFound } from "next/navigation";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import SubjectDetailView from "@/components/grade/SubjectDetailView";
import {
  GRADE_6_MAIN_SUBJECTS,
  getGrade6BranchesBySubject,
  getGrade6ExperimentsBySubject,
  getGrade6SubjectBySlug,
} from "@/constants/grade6";

export const dynamicParams = false;

export function generateStaticParams() {
  return GRADE_6_MAIN_SUBJECTS.map((s) => ({
    grade: "6",
    subject: s.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { grade, subject: subjectSlug } = await params;
  if (grade !== "6") return { title: `Lớp ${grade} | STEM Lab` };

  const subject = getGrade6SubjectBySlug(subjectSlug);
  if (!subject) return { title: `Lớp ${grade} | STEM Lab` };

  return {
    title: `${subject.name} Lớp ${grade} | STEM Lab`,
    description: subject.description,
  };
}

export default async function GradeSubjectPage({ params }) {
  const { grade, subject: subjectSlug } = await params;
  if (grade !== "6") notFound();

  const subject = getGrade6SubjectBySlug(subjectSlug);
  if (!subject) notFound();

  const branches = getGrade6BranchesBySubject(subject.id);
  const experiments = getGrade6ExperimentsBySubject(subject.id);
  const otherSubjects = GRADE_6_MAIN_SUBJECTS.filter(
    (s) => s.id !== subject.id
  );

  return (
    <>
      <SubjectDetailView
        grade={grade}
        subject={subject}
        branches={branches}
        experiments={experiments}
        otherSubjects={otherSubjects}
      />
      <ScrollToTopButton />
    </>
  );
}
