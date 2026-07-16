import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Animated,
} from "react-native";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tokens } from "@/lib/tokens";
import { useNetworkStatus } from "@/hooks/useNetworkStatus";
import { OfflineState } from "@/components/ui/OfflineState";
import {
  useEducationPath,
  useQuizByLesson,
  useStartQuiz,
} from "@/queries/useEducation";
import { SkeletonCard } from "@/components/ui/Skeleton";
import { ErrorState } from "@/components/ui/ErrorState";
import { QuizOption } from "@/components/education/QuizOption";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { showAlert } from "@/components/ui/CustomAlert";
import { BackLink } from "@/components/ui/back-button";
import { parseLessonRoute } from "@/lib/education/parseLessonRoute";
import type { QuizPublicQuestion, QuizPublicChoice } from "@/types/education";

export default function Quiz() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const { pathId, lessonId } = parseLessonRoute(id);

  const { isConnected, connectionStatus, recheck } = useNetworkStatus();
  const { data: path, isLoading: isLoadingPath } = useEducationPath(pathId);
  const {
    data: quizData,
    isLoading: isLoadingQuiz,
    error: quizError,
    refetch,
  } = useQuizByLesson(lessonId ?? "");
  const startQuizMutation = useStartQuiz();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedChoiceIds, setSelectedChoiceIds] = useState<string[]>([]);

  const quiz = quizData?.quiz ?? null;
  const questions = quiz?.questions ?? [];
  const question = questions[currentIndex] ?? null;
  const total = questions.length;
  const isLast = currentIndex === total - 1;

  const selectedChoiceId = selectedChoiceIds[currentIndex] ?? null;
  const selectedIndex = question
    ? question.choices.findIndex((c) => c.id === selectedChoiceId)
    : -1;

  const handleSelect = useCallback(
    (choice: QuizPublicChoice) => {
      if (selectedChoiceId) return;
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      const next = [...selectedChoiceIds];
      next[currentIndex] = choice.id;
      setSelectedChoiceIds(next);
    },
    [selectedChoiceIds, currentIndex, selectedChoiceId],
  );

  const animValue = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    animValue.setValue(0.85);
    Animated.timing(animValue, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, [currentIndex]);

  const handleNext = useCallback(() => {
    if (isLast) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.replace(
        `/education/results/${pathId}_${lessonId}?answers=${JSON.stringify(selectedChoiceIds)}` as any,
      );
    } else {
      animValue.setValue(0.85);
      setCurrentIndex((i) => i + 1);
    }
  }, [isLast, pathId, lessonId, selectedChoiceIds, router, animValue]);

  const progressPercent =
    total > 0 ? ((currentIndex + 1) / total) * 100 : 0;

  if (!isConnected) {
    return <OfflineState variant={connectionStatus} onRetry={recheck} />;
  }

  if (isLoadingPath || isLoadingQuiz) {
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

  if (quizError) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <BackLink onPress={() => router.back()} />
        <ErrorState onRetry={refetch} />
      </View>
    );
  }

  if (!quiz || total === 0) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <BackLink onPress={() => router.back()} />
        <View style={styles.centered}>
          <Text style={styles.errorText}>Pas de quiz pour cette leçon</Text>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.retourLink}>Retour</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <BackLink
        onPress={() => {
          if (selectedChoiceIds.length > 0) {
            showAlert({
              title: "Quitter le quiz ?",
              message: "Votre progression sera perdue.",
              buttons: [
                { text: "Annuler", style: "cancel" },
                {
                  text: "Quitter",
                  style: "destructive",
                  onPress: () =>
                    router.replace(`/education/path/${pathId}` as any),
                },
              ],
            });
          } else {
            router.replace(`/education/path/${pathId}` as any);
          }
        }}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.quizTitle}>{quiz.title}</Text>

        <ProgressBar
          label={`Question ${currentIndex + 1}/${total}`}
          progress={progressPercent}
        />

        <Animated.View
          style={[
            styles.questionCard,
            { opacity: animValue, transform: [{ scale: animValue }] },
          ]}
        >
          {question ? (
            <Text style={styles.questionText}>{question.question}</Text>
          ) : (
            <Text style={styles.questionText}>Chargement...</Text>
          )}
        </Animated.View>

        <View style={styles.choices}>
          {question?.choices.map((choice) => (
            <QuizOption
              key={choice.id}
              label={choice.text}
              selected={selectedChoiceId === choice.id}
              correct={null}
              disabled={!!selectedChoiceId}
              onPress={() => handleSelect(choice)}
            />
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={handleNext}
          disabled={!selectedChoiceId}
          style={({ pressed }) => [
            styles.cta,
            pressed && selectedChoiceId && { opacity: 0.8 },
          ]}
        >
          <Text
            style={[
              styles.ctaText,
              !selectedChoiceId && styles.ctaTextDisabled,
            ]}
          >
            {isLast ? "Voir les résultats" : "Question suivante"}
          </Text>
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
  centered: {
    flex: 1,
    backgroundColor: tokens.background,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  errorText: {
    fontSize: 16,
    color: tokens.onSurfaceVariant,
    fontFamily: "DMSans_500Medium",
  },
  retourLink: {
    fontSize: 14,
    color: tokens.accent,
    fontFamily: "DMSans_500Medium",
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
    gap: 20,
  },
  quizTitle: {
    fontSize: 22,
    fontWeight: "600",
    color: tokens.onSurface,
    fontFamily: "DMSans_600SemiBold",
  },
  questionCard: {
    borderRadius: 14,
    backgroundColor: tokens.surface,
    borderWidth: 1,
    borderColor: tokens.outline,
    padding: 20,
  },
  questionText: {
    fontSize: 15,
    fontWeight: "500",
    color: tokens.onSurface,
    fontFamily: "DMSans_500Medium",
    lineHeight: 22,
  },
  choices: {
    gap: 10,
  },
  footer: {
    padding: 16,
    paddingBottom: 40,
    alignItems: "flex-end",
  },
  cta: {
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 12,
  },
  ctaText: {
    fontSize: 14,
    fontWeight: "600",
    color: tokens.accent,
    fontFamily: "DMSans_600SemiBold",
  },
  ctaTextDisabled: {
    color: tokens.muted,
  },
});
