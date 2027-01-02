import { getQuizByExperimentId } from "@/constants/quiz";
import { GRADE_6_THEORY } from "./grade6Theory";
import { GRADE_7_THEORY } from "./grade7Theory";
import { GRADE_8_THEORY } from "./grade8Theory";
import { GRADE_9_THEORY } from "./grade9Theory";

const ALL_LESSON_CONTENT = {
  ...GRADE_6_THEORY,
  ...GRADE_7_THEORY,
  ...GRADE_8_THEORY,
  ...GRADE_9_THEORY,
};

/**
 * Trả về dữ liệu lý thuyết (Tab 1) kèm bộ câu hỏi củng cố (Tab 3, nếu có) theo mã bài học.
 */
export function getLessonContentById(experimentId) {
  if (!experimentId) return null;
  const theory = ALL_LESSON_CONTENT[experimentId] || null;
  const quiz = getQuizByExperimentId(experimentId);
  if (!theory && !quiz) return null;
  return {
    ...(theory || {}),
    ...(quiz ? { quiz } : {}),
  };
}
