import {
  GRADE_6_EXPERIMENTS,
  GRADE_6_INFO,
  GRADE_6_MAIN_SUBJECTS,
  KHTN_6_BRANCHES,
  TOAN_6_BRANCHES,
} from "./grade6";
import {
  GRADE_7_EXPERIMENTS,
  GRADE_7_INFO,
  GRADE_7_MAIN_SUBJECTS,
  KHTN_7_BRANCHES,
  TOAN_7_BRANCHES,
} from "./grade7";
import {
  CONG_NGHE_8_BRANCHES,
  GRADE_8_EXPERIMENTS,
  GRADE_8_INFO,
  GRADE_8_MAIN_SUBJECTS,
  KHTN_8_BRANCHES,
  TOAN_8_BRANCHES,
} from "./grade8";
import {
  GRADE_9_EXPERIMENTS,
  GRADE_9_INFO,
  GRADE_9_MAIN_SUBJECTS,
  KHTN_9_BRANCHES,
  TOAN_9_BRANCHES,
} from "./grade9";

export const GRADE_CATALOG = {
  6: {
    info: GRADE_6_INFO,
    subjects: GRADE_6_MAIN_SUBJECTS,
    branchesBySubject: {
      khtn: KHTN_6_BRANCHES,
      toan: TOAN_6_BRANCHES,
    },
    experiments: GRADE_6_EXPERIMENTS,
  },
  7: {
    info: GRADE_7_INFO,
    subjects: GRADE_7_MAIN_SUBJECTS,
    branchesBySubject: {
      khtn: KHTN_7_BRANCHES,
      toan: TOAN_7_BRANCHES,
    },
    experiments: GRADE_7_EXPERIMENTS,
  },
  8: {
    info: GRADE_8_INFO,
    subjects: GRADE_8_MAIN_SUBJECTS,
    branchesBySubject: {
      khtn: KHTN_8_BRANCHES,
      "cong-nghe": CONG_NGHE_8_BRANCHES,
      toan: TOAN_8_BRANCHES,
    },
    experiments: GRADE_8_EXPERIMENTS,
  },
  9: {
    info: GRADE_9_INFO,
    subjects: GRADE_9_MAIN_SUBJECTS,
    branchesBySubject: {
      khtn: KHTN_9_BRANCHES,
      toan: TOAN_9_BRANCHES,
    },
    experiments: GRADE_9_EXPERIMENTS,
  },
};

export function getGradeData(grade) {
  return GRADE_CATALOG[String(grade)] || null;
}

export function getGradeSubjectData(grade, subjectSlug) {
  const gradeData = getGradeData(grade);
  if (!gradeData) return null;

  const subject =
    gradeData.subjects.find((item) => item.slug === subjectSlug) || null;
  if (!subject) return null;

  return {
    subject,
    branches: gradeData.branchesBySubject[subject.id] || [],
    experiments: gradeData.experiments.filter(
      (exp) => exp.subjectId === subject.id
    ),
    otherSubjects: gradeData.subjects.filter((item) => item.id !== subject.id),
  };
}

export function getAllGradeSubjectParams() {
  const params = [];
  for (const [grade, data] of Object.entries(GRADE_CATALOG)) {
    for (const subject of data.subjects) {
      params.push({ grade, subject: subject.slug });
    }
  }
  return params;
}

export function getGradeExperimentData(grade, subjectSlug, experimentId) {
  const subjectData = getGradeSubjectData(grade, subjectSlug);
  if (!subjectData) return null;

  const experiment =
    subjectData.experiments.find((exp) => exp.id === experimentId) || null;
  if (!experiment) return null;

  return {
    subject: subjectData.subject,
    branches: subjectData.branches,
    experiments: subjectData.experiments,
    experiment,
  };
}

export function getAllGradeExperimentParams() {
  const params = [];
  for (const [grade, data] of Object.entries(GRADE_CATALOG)) {
    const slugBySubjectId = Object.fromEntries(
      data.subjects.map((s) => [s.id, s.slug])
    );
    for (const exp of data.experiments) {
      const subjectSlug = slugBySubjectId[exp.subjectId];
      if (subjectSlug) {
        params.push({ grade, subject: subjectSlug, experiment: exp.id });
      }
    }
  }
  return params;
}
