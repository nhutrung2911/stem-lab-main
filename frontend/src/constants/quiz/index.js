import { GRADE_6_QUIZ } from "./grade6Quiz";
import { GRADE_7_QUIZ } from "./grade7Quiz";

const ALL_QUIZ_CONTENT = {
  ...GRADE_6_QUIZ,
  ...GRADE_7_QUIZ,
};

/**
 * Trả về danh sách câu hỏi trắc nghiệm củng cố (Tab 3) theo mã bài học.
 */
export function getQuizByExperimentId(experimentId) {
  if (!experimentId) return null;
  return ALL_QUIZ_CONTENT[experimentId] || null;
}
