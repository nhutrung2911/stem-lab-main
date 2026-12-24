import { notFound } from "next/navigation";
import LessonDetailView from "@/components/grade/LessonDetailView";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import {
  getAllGradeExperimentParams,
  getGradeExperimentData,
} from "@/constants/gradeCatalog";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllGradeExperimentParams();
}

export async function generateMetadata({ params }) {
  const { grade, subject: subjectSlug, experiment: experimentId } = await params;
  const data = getGradeExperimentData(grade, subjectSlug, experimentId);
  if (!data) return { title: `Lớp ${grade} | STEM Lab` };

  return {
    title: `${data.experiment.title} | ${data.subject.shortLabel} | STEM Lab`,
    description: data.experiment.description,
  };
}

export default async function ExperimentLessonPage({ params }) {
  const { grade, subject: subjectSlug, experiment: experimentId } = await params;
  const data = getGradeExperimentData(grade, subjectSlug, experimentId);
  if (!data) notFound();

  return (
    <>
      <LessonDetailView
        grade={grade}
        subject={data.subject}
        branches={data.branches}
        experiments={data.experiments}
        experiment={data.experiment}
      />
      <ScrollToTopButton />
    </>
  );
}
