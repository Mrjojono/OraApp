import { View, Text, Pressable, StyleSheet } from "react-native";
import { CheckCircle, XCircle, Flame } from "lucide-react-native";
import { tokens } from "@/lib/tokens";
import type { Exercise } from "@/types/education";

interface LessonResultProps {
  exercises: Exercise[];
  answers: Map<number, number>;
  streak: number;
  onContinue: () => void;
  onRetry: () => void;
}

export function LessonResult({
  exercises,
  answers,
  streak,
  onContinue,
  onRetry,
}: LessonResultProps) {
  const questions = exercises.filter((e) => e.type === "question");
  let correct = 0;
  const missed: { question: string; explanation: string }[] = [];

  questions.forEach((q) => {
    const selected = answers.get(exercises.indexOf(q));
    const isCorrect = selected === q.correctIndex;
    if (isCorrect) {
      correct++;
    } else {
      missed.push({
        question: q.question ?? "",
        explanation: q.explanation ?? "",
      });
    }
  });

  return (
    <View style={s.container}>
      <View style={s.icon}>
        {correct === questions.length ? (
          <CheckCircle size={56} color={tokens.accent} />
        ) : (
          <XCircle size={56} color={tokens.warning} />
        )}
      </View>

      <Text style={s.title}>Leçon terminée</Text>

      <Text style={s.score}>
        {correct}/{questions.length}
      </Text>

      {streak >= 3 && (
        <View style={s.streak}>
          <Flame size={18} color="#FF9500" />
          <Text style={s.streakText}>
            Série de {streak} bonnes réponses !
          </Text>
        </View>
      )}

      {missed.length > 0 ? (
        <View style={s.missed}>
          <Text style={s.missedTitle}>À revoir</Text>
          {missed.map((m, i) => (
            <View key={i} style={s.missedItem}>
              <Text style={s.missedQ}>{m.question}</Text>
              <Text style={s.missedA}>{m.explanation}</Text>
            </View>
          ))}
        </View>
      ) : (
        <Text style={s.perfect}>Toutes les réponses sont correctes !</Text>
      )}

      <View style={s.actions}>
        <Pressable
          onPress={onRetry}
          style={({ pressed }) => [s.btnOutline, pressed && { opacity: 0.7 }]}
        >
          <Text style={s.btnOutlineText}>Réessayer</Text>
        </Pressable>
        <Pressable
          onPress={onContinue}
          style={({ pressed }) => [s.btnSolid, pressed && { opacity: 0.8 }]}
        >
          <Text style={s.btnSolidText}>Continuer</Text>
        </Pressable>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    gap: 20,
  },
  icon: { marginBottom: 8 },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: tokens.onSurface,
    fontFamily: "DMSans_700Bold",
  },
  score: {
    fontSize: 40,
    fontWeight: "700",
    color: tokens.accent,
    fontFamily: "DMSans_700Bold",
  },
  streak: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(255,149,0,0.12)",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  streakText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FF9500",
    fontFamily: "DMSans_600SemiBold",
  },
  perfect: {
    fontSize: 15,
    color: tokens.accent,
    fontFamily: "DMSans_500Medium",
    textAlign: "center",
  },
  missed: { width: "100%", gap: 10, marginTop: 8 },
  missedTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: tokens.warning,
    fontFamily: "DMSans_600SemiBold",
    textTransform: "uppercase" as const,
    letterSpacing: 0.5,
  },
  missedItem: {
    backgroundColor: tokens.surface,
    borderRadius: 10,
    padding: 12,
    gap: 4,
  },
  missedQ: {
    fontSize: 13,
    fontWeight: "600",
    color: tokens.onSurface,
    fontFamily: "DMSans_600SemiBold",
  },
  missedA: {
    fontSize: 12,
    color: tokens.onSurfaceVariant,
    fontFamily: "DMSans_400Regular",
    lineHeight: 18,
  },
  actions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 16,
    width: "100%",
  },
  btnOutline: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: tokens.outline,
    alignItems: "center",
  },
  btnOutlineText: {
    fontSize: 14,
    fontWeight: "600",
    color: tokens.onSurfaceVariant,
    fontFamily: "DMSans_600SemiBold",
  },
  btnSolid: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: tokens.accent,
    alignItems: "center",
  },
  btnSolidText: {
    fontSize: 14,
    fontWeight: "600",
    color: tokens.onAccent,
    fontFamily: "DMSans_600SemiBold",
  },
});
