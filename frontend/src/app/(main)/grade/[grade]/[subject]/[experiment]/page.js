import { notFound } from "next/navigation";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import SimulationHost from "@/components/simulations/SimulationHost";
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

export default async function ExperimentSimulationPage({ params }) {
  const { grade, subject: subjectSlug, experiment: experimentId } = await params;
  const data = getGradeExperimentData(grade, subjectSlug, experimentId);
  if (!data) notFound();

  return (
    <>
      <SimulationHost
        grade={grade}
        subject={data.subject}
        experiment={data.experiment}
      />
      <ScrollToTopButton />
    </>
  );
}
