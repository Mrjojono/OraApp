import { View, Text, Pressable, StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withSequence,
  withDelay,
} from "react-native-reanimated";
import { useEffect, useRef } from "react";
import { CheckCircle, XCircle } from "lucide-react-native";
import { tokens } from "@/lib/tokens";
import { Confetti } from "@/components/ui/Confetti";

const POSITIVE_MSGS = ["Exact !", "Bravo !", "Impressionnant !", "Correct !", "Bien joué !"];
const NEGATIVE_MSGS = ["Pas tout à fait", "Presque !", "Essaie encore", "Pas exactement"];

function pickRandom(arr: string[]): string {
  return arr[Math.floor(Math.random() * arr.length)];
}

interface FeedbackSheetProps {
  visible: boolean;
  correct: boolean;
  correctAnswer?: string;
  explanation?: string;
  onContinue: () => void;
  onRetry?: () => void;
}

export function FeedbackSheet({
  visible,
  correct,
  correctAnswer,
  explanation,
  onContinue,
  onRetry,
}: FeedbackSheetProps) {
  const overlayOpacity = useSharedValue(0);
  const sheetTranslateY = useSharedValue(300);
  const sheetOpacity = useSharedValue(0);
  const iconScale = useSharedValue(0);
  const msgRef = useRef("");
  const prevVisible = useRef(false);

  useEffect(() => {
    if (visible && !prevVisible.current) {
      msgRef.current = correct ? pickRandom(POSITIVE_MSGS) : pickRandom(NEGATIVE_MSGS);
      iconScale.value = 0;
      overlayOpacity.value = withTiming(1, { duration: 200 });
      sheetTranslateY.value = withSpring(0, { damping: 18, stiffness: 200 });
      sheetOpacity.value = withTiming(1, { duration: 250 });
      if (correct) {
        iconScale.value = withSequence(
          withTiming(0, { duration: 0 }),
          withDelay(80, withSpring(1, { damping: 8, stiffness: 150 })),
        );
      } else {
        iconScale.value = withSpring(1, { damping: 12 });
      }
    } else if (!visible && prevVisible.current) {
      overlayOpacity.value = withTiming(0, { duration: 150 });
      sheetTranslateY.value = withTiming(300, { duration: 150 });
      sheetOpacity.value = withTiming(0, { duration: 150 });
    }
    prevVisible.current = visible;
  }, [visible, correct]);

  const overlayStyle = useAnimatedStyle(() => ({
    opacity: overlayOpacity.value,
    pointerEvents: visible ? "auto" : "none",
  }));

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: sheetTranslateY.value }],
    opacity: sheetOpacity.value,
  }));

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: iconScale.value }],
  }));

  if (!visible && sheetOpacity.value === 0) return null;

  return (
    <Animated.View style={[s.overlay, overlayStyle]}>
      <Confetti active={correct && visible} />
      <Pressable style={StyleSheet.absoluteFill} onPress={onContinue} />
      <Animated.View
        style={[
          s.sheet,
          correct ? s.sheetCorrect : s.sheetWrong,
          sheetStyle,
        ]}
      >
        <View style={s.header}>
          {correct ? (
            <Animated.View style={iconStyle}>
              <CheckCircle size={28} color={tokens.accent} />
            </Animated.View>
          ) : (
            <Animated.View style={iconStyle}>
              <XCircle size={28} color={tokens.negative} />
            </Animated.View>
          )}
          <Text
            style={[
              s.title,
              correct ? { color: tokens.accent } : { color: tokens.negative },
            ]}
          >
            {msgRef.current}
          </Text>
        </View>

        {!correct && correctAnswer ? (
          <View style={s.correctAnswerBox}>
            <Text style={s.correctLabel}>Bonne réponse</Text>
            <Text style={s.correctAnswerText}>{correctAnswer}</Text>
          </View>
        ) : null}

        {explanation ? (
          <Text style={s.explanation}>{explanation}</Text>
        ) : null}

        <View style={s.actions}>
          {!correct && onRetry ? (
            <Pressable
              onPress={onRetry}
              style={({ pressed }) => [
                s.retryBtn,
                pressed && { opacity: 0.7 },
              ]}
            >
              <Text style={s.retryText}>Réessayer</Text>
            </Pressable>
          ) : null}
          <Pressable
            onPress={onContinue}
            style={({ pressed }) => [
              s.continueBtn,
              !correct && onRetry && s.continueBtnNarrow,
              pressed && { opacity: 0.8 },
            ]}
          >
            <Text style={s.continueText}>Continuer</Text>
          </Pressable>
        </View>
      </Animated.View>
    </Animated.View>
  );
}

const s = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  sheet: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 40,
    gap: 16,
  },
  sheetCorrect: {
    backgroundColor: "#0D1F14",
    borderTopColor: tokens.accent,
    borderTopWidth: 2,
  },
  sheetWrong: {
    backgroundColor: "#1F0D0D",
    borderTopColor: tokens.negative,
    borderTopWidth: 2,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    fontFamily: "DMSans_700Bold",
  },
  correctAnswerBox: {
    backgroundColor: "rgba(52,199,89,0.10)",
    borderRadius: 10,
    padding: 12,
    gap: 4,
  },
  correctLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: tokens.accent,
    fontFamily: "DMSans_600SemiBold",
    textTransform: "uppercase" as const,
    letterSpacing: 0.5,
  },
  correctAnswerText: {
    fontSize: 15,
    fontWeight: "500",
    color: tokens.onSurface,
    fontFamily: "DMSans_500Medium",
  },
  explanation: {
    fontSize: 14,
    color: tokens.onSurfaceVariant,
    fontFamily: "DMSans_400Regular",
    lineHeight: 21,
  },
  actions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 8,
  },
  retryBtn: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: tokens.outline,
    alignItems: "center",
  },
  retryText: {
    fontSize: 16,
    fontWeight: "600",
    color: tokens.onSurfaceVariant,
    fontFamily: "DMSans_600SemiBold",
  },
  continueBtn: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 14,
    backgroundColor: tokens.accent,
    alignItems: "center",
  },
  continueBtnNarrow: {},
  continueText: {
    fontSize: 16,
    fontWeight: "600",
    color: tokens.onAccent,
    fontFamily: "DMSans_600SemiBold",
  },
});
