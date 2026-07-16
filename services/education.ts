import { api } from "./api";
import type {
  PathSummary,
  PathDetail,
  LessonDetail,
  CompleteLessonResponse,
  Recommendation,
  QuizWithLesson,
  Quiz,
  QuizResult,
  QuizAttempt,
} from "@/types/education";

// === Education endpoints ===

export async function fetchEducationPaths(): Promise<PathSummary[]> {
  const res = await api.get<PathSummary[]>("/education/paths");
  return res.data;
}

export async function fetchEducationPath(id: string): Promise<PathDetail> {
  const res = await api.get<PathDetail>(`/education/paths/${id}`);
  return res.data;
}

export async function fetchLesson(id: string): Promise<LessonDetail> {
  const res = await api.get<LessonDetail>(`/education/lessons/${id}`);
  return res.data;
}

export async function completeLesson(
  id: string,
): Promise<CompleteLessonResponse> {
  const res = await api.patch<CompleteLessonResponse>(
    `/education/lessons/${id}/complete`,
  );
  return res.data;
}

export async function updateEducationProgress(
  lessonId: string,
): Promise<CompleteLessonResponse> {
  const res = await api.patch<CompleteLessonResponse>("/education/progress", {
    lessonId,
  });
  return res.data;
}

export async function fetchRecommendedLessons(): Promise<Recommendation[]> {
  const res = await api.get<Recommendation[]>("/education/recommendations");
  return res.data;
}

// === Quiz endpoints ===

export async function fetchQuizByLesson(
  lessonId: string,
): Promise<QuizWithLesson> {
  const res = await api.get<QuizWithLesson>(`/quiz/by-lesson/${lessonId}`);
  return res.data;
}

export async function startQuiz(
  id: string,
): Promise<{ attemptId: string }> {
  const res = await api.post<{ attemptId: string }>(`/quiz/${id}/start`);
  return res.data;
}

export async function submitQuiz(
  id: string,
  answers: Array<{ questionId: string; choiceId: string }>,
): Promise<QuizResult> {
  const res = await api.post<QuizResult>(`/quiz/${id}/submit`, { answers });
  return res.data;
}

export async function fetchQuizAttempts(): Promise<QuizAttempt[]> {
  const res = await api.get<QuizAttempt[]>("/quiz/attempts");
  return res.data;
}

export async function fetchQuizAttempt(
  attemptId: string,
): Promise<QuizAttempt> {
  const res = await api.get<QuizAttempt>(`/quiz/attempts/${attemptId}`);
  return res.data;
}
