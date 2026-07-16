import { View, Text, Pressable, StyleSheet, Dimensions } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { X } from "lucide-react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
} from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { tokens } from "@/lib/tokens";
import { useNetworkStatus } from "@/hooks/useNetworkStatus";
import { OfflineState } from "@/components/ui/OfflineState";
import {
  useEducationPath,
  useLesson,
  useCompleteLesson,
} from "@/queries/useEducation";
import { SkeletonCard } from "@/components/ui/Skeleton";
import { ErrorState } from "@/components/ui/ErrorState";
import { ExerciseCard } from "@/components/education/ExerciseCard";
import { FeedbackSheet } from "@/components/education/FeedbackSheet";
import { LessonResult } from "@/components/education/LessonResult";
import { StepIndicator } from "@/components/education/StepIndicator";
import { StreakBadge } from "@/components/education/StreakBadge";
import { parseLessonRoute } from "@/lib/education/parseLessonRoute";
import { blocksToExercises, type Exercise } from "@/types/education";
import { useCallback, useMemo, useState } from "react";
import * as Haptics from "expo-haptics";
import { showAlert } from "@/components/ui/CustomAlert";

const SCREEN_W = Dimensions.get("window").width;
const SWIPE_THRESHOLD = 50;

export default function Lesson() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const completeLesson = useCompleteLesson();

  const { pathId, lessonId } = parseLessonRoute(id);

  const { isConnected, connectionStatus, recheck } = useNetworkStatus();
  const {
    data: path,
    isLoading: isLoadingPath,
    error: pathError,
    refetch: refetchPath,
  } = useEducationPath(pathId);
  const {
    data: lessonDetail,
    isLoading: isLoadingLesson,
    error: lessonError,
    refetch: refetchLesson,
  } = useLesson(lessonId ?? "");

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [answers] = useState<Map<number, number>>(new Map());
  const [finished, setFinished] = useState(false);
  const [streak, setStreak] = useState(0);

  const translateX = useSharedValue(0);

  const exercises = useMemo(() => {
    if (!lessonDetail?.contentBlocks) return [];
    return blocksToExercises(lessonDetail.contentBlocks);
  }, [lessonDetail?.contentBlocks]);

  const currentExercise: Exercise | undefined = exercises[currentIndex];
  const isLastExercise = currentIndex === exercises.length - 1;
  const isQuestion = currentExercise?.type === "question";

  const questionsLeft = useMemo(() => {
    let count = 0;
    for (let i = currentIndex; i < exercises.length; i++) {
      if (exercises[i].type === "question") count++;
    }
    return count;
  }, [currentIndex, exercises]);

  // Shared values for gesture thread
  const isQuestionSV = useSharedValue(false);
  const answeredSV = useSharedValue(false);
  const showFeedbackSV = useSharedValue(false);
  const isLastSV = useSharedValue(false);
  const indexSV = useSharedValue(0);

  isQuestionSV.value = isQuestion;
  answeredSV.value = answered;
  showFeedbackSV.value = showFeedback;
  isLastSV.value = isLastExercise;
  indexSV.value = currentIndex;

  // --- Unified animated navigation ---
  const navigate = useCallback(
    (direction: "next" | "prev") => {
      if (direction === "next") {
        setShowFeedback(false);
        if (isLastExercise) {
          setFinished(true);
          completeLesson.mutateAsync(lessonId!).catch(() => {});
          return;
        }
        translateX.value = SCREEN_W;
        setCurrentIndex((i) => i + 1);
      } else {
        if (currentIndex <= 0) return;
        translateX.value = -SCREEN_W;
        setCurrentIndex((i) => i - 1);
      }
      setSelectedChoice(null);
      setAnswered(false);
      setIsCorrect(null);
      setShowFeedback(false);
      translateX.value = withTiming(0, { duration: 250 });
    },
    [currentIndex, isLastExercise, lessonId, completeLesson, translateX],
  );

  // --- Swipe gesture ---
  const swipeGesture = Gesture.Pan()
    .activeOffsetX([-SWIPE_THRESHOLD, SWIPE_THRESHOLD])
    .onUpdate((e) => {
      if (
        (isQuestionSV.value && !answeredSV.value) ||
        showFeedbackSV.value
      ) {
        return;
      }
      let x = e.translationX;
      if (isLastSV.value) {
        x = Math.max(0, x);
      } else if (indexSV.value <= 0) {
        x = Math.min(0, x);
      } else {
        x = Math.max(-SCREEN_W * 0.5, Math.min(SCREEN_W * 0.5, x));
      }
      translateX.value = x;
    })
    .onEnd((e) => {
      if (
        (isQuestionSV.value && !answeredSV.value) ||
        showFeedbackSV.value
      ) {
        translateX.value = withTiming(0, { duration: 200 });
        return;
      }
      if (e.translationX < -SWIPE_THRESHOLD && !isLastSV.value) {
        translateX.value = withTiming(
          -SCREEN_W,
          { duration: 150 },
          (finished) => {
            if (finished) runOnJS(navigate)("next");
          },
        );
      } else if (e.translationX > SWIPE_THRESHOLD && indexSV.value > 0) {
        translateX.value = withTiming(
          SCREEN_W,
          { duration: 150 },
          (finished) => {
            if (finished) runOnJS(navigate)("prev");
          },
        );
      } else {
        translateX.value = withTiming(0, { duration: 200 });
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  // --- Handlers ---
  const handleChoiceSelect = useCallback(
    (index: number) => {
      if (answered) return;
      setSelectedChoice(index);
      setAnswered(true);
      const correct = index === currentExercise?.correctIndex;
      setIsCorrect(correct);
      answers.set(currentIndex, index);
      if (correct) {
        setStreak((s) => s + 1);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } else {
        setStreak(0);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
      setShowFeedback(true);
    },
    [answered, currentExercise, currentIndex, answers],
  );

  const handleContinue = useCallback(() => {
    navigate("next");
  }, [navigate]);

  const handleQuestionRetry = useCallback(() => {
    setShowFeedback(false);
    setSelectedChoice(null);
    setAnswered(false);
    setIsCorrect(null);
  }, []);

  const handleRetry = useCallback(() => {
    setCurrentIndex(0);
    setSelectedChoice(null);
    setAnswered(false);
    setIsCorrect(null);
    setShowFeedback(false);
    setFinished(false);
    setStreak(0);
    answers.clear();
    translateX.value = 0;
  }, [answers, translateX]);

  const handleClose = useCallback(() => {
    if (currentIndex > 0 && !finished) {
      showAlert({
        title: "Quitter la leçon ?",
        message: "Votre progression sera perdue.",
        severity: "warning",
        buttons: [
          { text: "Annuler", style: "cancel" },
          {
            text: "Quitter",
            style: "destructive",
            onPress: () => router.back(),
          },
        ],
      });
    } else {
      router.back();
    }
  }, [currentIndex, finished, router]);

  // --- Loading / error states ---
  if (!isConnected) {
    return <OfflineState variant={connectionStatus} onRetry={recheck} />;
  }

  if (isLoadingPath || isLoadingLesson) {
    return (
      <View style={[s.container, { paddingTop: insets.top }]}>
        <View style={s.header}>
          <Pressable onPress={handleClose} style={s.closeBtn}>
            <X size={22} color={tokens.onSurfaceVariant} />
          </Pressable>
          <StepIndicator currentIndex={0} total={1} questionsLeft={0} />
        </View>
        <View style={s.loadingBody}>
          <SkeletonCard />
          <SkeletonCard />
        </View>
      </View>
    );
  }

  if (pathError || lessonError) {
    return (
      <View style={[s.container, { paddingTop: insets.top }]}>
        <View style={s.header}>
          <Pressable onPress={handleClose} style={s.closeBtn}>
            <X size={22} color={tokens.onSurfaceVariant} />
          </Pressable>
        </View>
        <ErrorState
          onRetry={() => {
            refetchPath();
            refetchLesson();
          }}
        />
      </View>
    );
  }

  if (!lessonDetail || !path) {
    return (
      <View style={[s.container, s.centered, { paddingTop: insets.top }]}>
        <Text style={s.errorText}>Leçon introuvable</Text>
      </View>
    );
  }

  if (exercises.length === 0) {
    return (
      <View style={[s.container, { paddingTop: insets.top }]}>
        <View style={s.header}>
          <Pressable onPress={handleClose} style={s.closeBtn}>
            <X size={22} color={tokens.onSurfaceVariant} />
          </Pressable>
        </View>
        <View style={[s.centered, { flex: 1 }]}>
          <Text style={s.errorText}>
            Cette leçon n&apos;a pas encore d&apos;exercices interactifs.
          </Text>
          <Text
            style={[
              s.errorText,
              { marginTop: 8, fontSize: 13, color: tokens.muted },
            ]}
          >
            Contenu Markdown disponible en mode lecture.
          </Text>
        </View>
      </View>
    );
  }

  if (finished) {
    return (
      <View style={[s.container, { paddingTop: insets.top }]}>
        <View style={s.header}>
          <Pressable onPress={handleClose} style={s.closeBtn}>
            <X size={22} color={tokens.onSurfaceVariant} />
          </Pressable>
        </View>
        <LessonResult
          exercises={exercises}
          answers={answers}
          streak={streak}
          onRetry={handleRetry}
          onContinue={() => {
            const ci = path.lessons.findIndex((l) => l.id === lessonId);
            const next = path.lessons[ci + 1];
            if (next) {
              router.replace(
                `/education/lesson/${pathId}_${next.id}` as any,
              );
            } else {
              router.replace(`/education/path/${pathId}` as any);
            }
          }}
        />
      </View>
    );
  }

  return (
    <View style={[s.container, { paddingTop: insets.top }]}>
      <View style={s.header}>
        <Pressable onPress={handleClose} style={s.closeBtn}>
          <X size={22} color={tokens.onSurfaceVariant} />
        </Pressable>
        <StepIndicator
          currentIndex={currentIndex}
          total={exercises.length}
          questionsLeft={questionsLeft}
        />
        <StreakBadge count={streak} />
      </View>

      <GestureDetector gesture={swipeGesture}>
        <Animated.View style={[s.exerciseArea, animatedStyle]}>
          <ExerciseCard
            exercise={currentExercise!}
            selectedChoice={selectedChoice}
            onChoiceSelect={handleChoiceSelect}
            answered={answered}
            isCorrect={isCorrect}
          />
        </Animated.View>
      </GestureDetector>

      <View style={s.footer}>
        {isQuestion && !answered ? null : (
          <Pressable
            onPress={handleContinue}
            style={({ pressed }) => [
              s.continueBtn,
              pressed && { opacity: 0.8 },
            ]}
          >
            <Text style={s.continueText}>Continuer</Text>
          </Pressable>
        )}
      </View>

      <FeedbackSheet
        visible={showFeedback}
        correct={isCorrect ?? false}
        correctAnswer={
          !isCorrect && currentExercise?.choices
            ? currentExercise.choices[currentExercise.correctIndex ?? 0]
            : undefined
        }
        explanation={currentExercise?.explanation}
        onContinue={handleContinue}
        onRetry={handleQuestionRetry}
      />
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: tokens.background,
  },
  centered: {
    alignItems: "center",
    justifyContent: "center",
  },
  errorText: {
    fontSize: 16,
    color: tokens.onSurfaceVariant,
    fontFamily: "DMSans_500Medium",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: tokens.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingBody: {
    flex: 1,
    padding: 16,
    gap: 16,
  },
  exerciseArea: {
    flex: 1,
    justifyContent: "center",
  },
  footer: {
    paddingHorizontal: 16,
    paddingBottom: 40,
    paddingTop: 8,
    alignItems: "center",
  },
  continueBtn: {
    width: "100%",
    paddingVertical: 16,
    borderRadius: 14,
    backgroundColor: tokens.accent,
    alignItems: "center",
  },
  continueText: {
    fontSize: 16,
    fontWeight: "600",
    color: tokens.onAccent,
    fontFamily: "DMSans_600SemiBold",
  },
});
