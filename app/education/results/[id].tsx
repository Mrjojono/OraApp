import { useMemo, useEffect, useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Animated,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Home, RotateCcw } from "lucide-react-native";
import { tokens } from "@/lib/tokens";
import {
  useEducationPath,
  useSubmitQuiz,
} from "@/queries/useEducation";
import { SkeletonCard } from "@/components/ui/Skeleton";
import { ErrorState } from "@/components/ui/ErrorState";
import { ScoreCircle } from "@/components/education/ScoreCircle";
import { ReviewCard } from "@/components/education/ReviewCard";
import { BackLink } from "@/components/ui/back-button";
import { parseLessonRoute } from "@/lib/education/parseLessonRoute";
import { api } from "@/services/api";
import { useEffect as useEffectState, useState } from "react";

export default function Results() {
  const { id, answers: answersRaw } = useLocalSearchParams<{
    id: string;
    answers: string;
  }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const submitQuiz = useSubmitQuiz();

  const { pathId, lessonId } = parseLessonRoute(id);

  const { data: path, isLoading, error, refetch } = useEducationPath(pathId);

  const lesson = path?.lessons.find((l) => l.id === lessonId) ?? null;
  const lessonTitle = lesson?.title ?? "";

  const selectedChoiceIds: string[] = useMemo(() => {
    try {
      return answersRaw ? JSON.parse(answersRaw) : [];
    } catch {
      return [];
    }
  }, [answersRaw]);

  const [quizResult, setQuizResult] = useState<{
    score: number;
    total: number;
    passed: boolean;
    answers: { questionId: string; choiceId: string; isCorrect: boolean }[];
  } | null>(null);

  const [reviewQuestions, setReviewQuestions] = useState<
    {
      question: string;
      choices: { id: string; text: string }[];
      selectedChoiceId: string | null;
      correctChoiceId: string | null;
      explanation: string | null;
    }[]
  >([]);

  useEffectState(() => {
    if (!path || !lessonId) return;
    const lessonObj = path.lessons.find((l) => l.id === lessonId);
    if (!lessonObj) return;

    async function submit() {
      try {
        const quizRes = await api.get(`/quiz/by-lesson/${lessonId}`);
        const quiz = quizRes.data?.quiz;
        if (!quiz) return;

        const answersPayload = quiz.questions.map(
          (q: any, qi: number) => ({
            questionId: q.id,
            choiceId: selectedChoiceIds[qi] ?? q.choices[0]?.id,
          }),
        );

        const res = await api.post(`/quiz/${quiz.id}/submit`, {
          answers: answersPayload,
        });
        const result = res.data;

        setQuizResult({
          score: result.score ?? 0,
          total: result.total ?? quiz.questions.length,
          passed: result.passed ?? false,
          answers: result.answers ?? [],
        });

        const questionsWithCorrect = quiz.questions.map((q: any) => {
          const answer = result.answers?.find(
            (a: any) => a.questionId === q.id,
          );
          return {
            question: q.question,
            choices: q.choices.map((c: any) => ({
              id: c.id,
              text: c.text,
            })),
            selectedChoiceId: answer?.choiceId ?? null,
            correctChoiceId:
              q.choices.find((c: any) => c.isCorrect)?.id ?? null,
            explanation: q.explanation,
          };
        });
        setReviewQuestions(questionsWithCorrect);
      } catch {
        // silent fail
      }
    }
    submit();
  }, [path, lessonId, selectedChoiceIds]);

  const scoreNum = quizResult?.score ?? 0;
  const totalNum = quizResult?.total ?? 0;
  const passed = quizResult?.passed ?? false;

  const heroScale = useRef(new Animated.Value(0.8)).current;
  const heroOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(heroScale, {
        toValue: 1,
        friction: 6,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(heroOpacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  if (isLoading) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <BackLink onPress={() => router.back()} />
        <View style={styles.scroll}>
          <View style={styles.scrollContent}>
            <SkeletonCard />
            <SkeletonCard />
          </View>
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <BackLink onPress={() => router.back()} />
        <ErrorState onRetry={refetch} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <BackLink
        onPress={() => router.replace(`/education/path/${pathId}` as any)}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={[
            styles.hero,
            {
              opacity: heroOpacity,
              transform: [{ scale: heroScale }],
            },
          ]}
        >
          <ScoreCircle score={passed ? 100 : Math.round((scoreNum / (totalNum || 1)) * 100)} />
          <Text style={styles.lessonContext}>{lessonTitle}</Text>
          <Text style={[styles.title, passed && styles.titlePassed]}>
            {passed ? "Bravo !" : "Continuez à apprendre"}
          </Text>
          <Text style={styles.subtitle}>
            {passed
              ? "Vous avez réussi ce quiz !"
              : "Révisez et réessayez"}
          </Text>
          <Text style={styles.detail}>
            {scoreNum}/{totalNum} bonnes réponses
          </Text>
        </Animated.View>

        {reviewQuestions.map((q, i) => (
          <ReviewCard
            key={i}
            question={{
              id: String(i),
              quizId: "",
              question: q.question,
              type: "MCQ",
              explanation: q.explanation,
              order: i,
              choices: q.choices.map((c, ci) => ({
                id: c.id,
                text: c.text,
                isCorrect: c.id === q.correctChoiceId,
                order: ci,
              })),
            }}
            selectedChoiceId={q.selectedChoiceId}
            correctChoiceId={q.correctChoiceId}
          />
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={() =>
            router.replace(`/education/path/${pathId}` as any)
          }
          style={({ pressed }) => [
            styles.btnPrimary,
            pressed && { opacity: 0.85 },
          ]}
        >
          <Home size={20} color={tokens.onAccent} />
          <Text style={styles.btnPrimaryText}>Retour au parcours</Text>
        </Pressable>
        <Pressable
          onPress={() =>
            router.replace(`/education/quiz/${pathId}_${lessonId}` as any)
          }
          style={({ pressed }) => [
            styles.btnSecondary,
            pressed && { opacity: 0.7 },
          ]}
        >
          <RotateCcw size={18} color={tokens.accent} />
          <Text style={styles.btnSecondaryText}>Réessayer</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: tokens.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
    gap: 16,
  },
  hero: {
    alignItems: "center",
    paddingVertical: 32,
    gap: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: tokens.onSurface,
    fontFamily: "DMSans_700Bold",
  },
  titlePassed: {
    color: tokens.accent,
  },
  subtitle: {
    fontSize: 15,
    color: tokens.onSurfaceVariant,
    fontFamily: "DMSans_400Regular",
  },
  lessonContext: {
    fontSize: 12,
    color: tokens.onSurfaceVariant,
    fontFamily: "DMSans_500Medium",
  },
  detail: {
    fontSize: 14,
    color: tokens.accent,
    fontWeight: "600",
    fontFamily: "DMSans_600SemiBold",
  },
  footer: {
    padding: 16,
    paddingBottom: 40,
    gap: 10,
    backgroundColor: tokens.background,
  },
  btnPrimary: {
    flexDirection: "row",
    backgroundColor: tokens.accent,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  btnPrimaryText: {
    fontSize: 16,
    fontWeight: "700",
    color: tokens.onAccent,
    fontFamily: "DMSans_700Bold",
  },
  btnSecondary: {
    flexDirection: "row",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: tokens.surface,
  },
  btnSecondaryText: {
    fontSize: 15,
    fontWeight: "600",
    color: tokens.accent,
    fontFamily: "DMSans_600SemiBold",
  },
});
