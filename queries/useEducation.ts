import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchEducationPaths,
  fetchEducationPath,
  fetchLesson,
  completeLesson,
  updateEducationProgress,
  fetchQuizByLesson,
  startQuiz,
  submitQuiz,
  fetchQuizAttempts,
  fetchQuizAttempt,
  fetchRecommendedLessons,
} from "@/services/education";
import type {
  PathSummary,
  PathDetail,
  LessonDetail,
  CompleteLessonResponse,
  Recommendation,
  QuizWithLesson,
  QuizAttempt,
} from "@/types/education";

export function useEducationPaths() {
  return useQuery<PathSummary[]>({
    queryKey: ["education-paths"],
    queryFn: fetchEducationPaths,
  });
}

export function useEducationPath(id: string) {
  return useQuery<PathDetail>({
    queryKey: ["education-path", id],
    queryFn: () => fetchEducationPath(id),
    enabled: !!id,
  });
}

export function useLesson(id: string) {
  return useQuery<LessonDetail>({
    queryKey: ["lesson", id],
    queryFn: () => fetchLesson(id),
    enabled: !!id,
  });
}

export function useCompleteLesson() {
  const queryClient = useQueryClient();
  return useMutation<CompleteLessonResponse, Error, string>({
    mutationFn: (id) => completeLesson(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["education-paths"] });
      queryClient.invalidateQueries({ queryKey: ["education-path"] });
    },
  });
}

export function useUpdateEducationProgress() {
  const queryClient = useQueryClient();
  return useMutation<CompleteLessonResponse, Error, string>({
    mutationFn: (lessonId) => updateEducationProgress(lessonId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["education-paths"] });
      queryClient.invalidateQueries({ queryKey: ["education-path"] });
    },
  });
}

export function useQuizByLesson(lessonId: string) {
  return useQuery<QuizWithLesson>({
    queryKey: ["quiz", lessonId],
    queryFn: () => fetchQuizByLesson(lessonId),
    enabled: !!lessonId,
  });
}

export function useStartQuiz() {
  return useMutation<{ attemptId: string }, Error, string>({
    mutationFn: (id) => startQuiz(id),
  });
}

export function useSubmitQuiz() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (params: {
      id: string;
      answers: Array<{ questionId: string; choiceId: string }>;
    }) => submitQuiz(params.id, params.answers),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quiz-attempts"] });
    },
  });
}

export function useQuizAttempts() {
  return useQuery<QuizAttempt[]>({
    queryKey: ["quiz-attempts"],
    queryFn: fetchQuizAttempts,
  });
}

export function useQuizAttempt(attemptId: string) {
  return useQuery<QuizAttempt>({
    queryKey: ["quiz-attempt", attemptId],
    queryFn: () => fetchQuizAttempt(attemptId),
    enabled: !!attemptId,
  });
}

export function useRecommendedLessons() {
  return useQuery<Recommendation[]>({
    queryKey: ["recommended-lessons"],
    queryFn: fetchRecommendedLessons,
  });
}
