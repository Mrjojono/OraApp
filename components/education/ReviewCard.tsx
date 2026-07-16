import { View, Text, StyleSheet } from "react-native";
import { Check, X } from "lucide-react-native";
import { tokens } from "@/lib/tokens";
import type { QuizPublicQuestion, QuizPublicChoice } from "@/types/education";
import { getChoiceColors } from "@/components/education/choiceStyles";

interface Props {
  question: QuizPublicQuestion;
  selectedChoiceId: string | null;
  correctChoiceId: string | null;
}

export function ReviewCard({ question, selectedChoiceId, correctChoiceId }: Props) {
  const isCorrect = selectedChoiceId === correctChoiceId;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View
          style={[
            styles.iconBox,
            {
              backgroundColor: isCorrect
                ? tokens.accentContainer
                : "rgba(255,69,58,0.12)",
            },
          ]}
        >
          {isCorrect ? (
            <Check size={16} color={tokens.accent} />
          ) : (
            <X size={16} color={tokens.negative} />
          )}
        </View>
        <Text style={styles.question}>{question.question}</Text>
      </View>
      {question.choices.map((choice) => {
        const isSelected = choice.id === selectedChoiceId;
        const isCorrectOpt = choice.id === correctChoiceId;
        const { bg, textColor: color } = getChoiceColors({
          isSelected,
          isCorrectChoice: isCorrectOpt,
          answered: true,
          isGlobalCorrect: isCorrectOpt,
        });

        return (
          <View
            key={choice.id}
            style={[styles.optionRow, { backgroundColor: bg }]}
          >
            <Text style={[styles.optionText, { color }]}>{choice.text}</Text>
          </View>
        );
      })}
      {question.explanation ? (
        <Text style={styles.explanation}>{question.explanation}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: tokens.surface,
    borderRadius: 14,
    padding: 18,
    gap: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  iconBox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 1,
  },
  question: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
    color: tokens.onSurface,
    fontFamily: "DMSans_500Medium",
    lineHeight: 21,
  },
  optionRow: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginLeft: 38,
  },
  optionText: {
    fontSize: 14,
    fontFamily: "DMSans_400Regular",
  },
  explanation: {
    fontSize: 13,
    color: tokens.onSurfaceVariant,
    fontFamily: "DMSans_400Regular",
    lineHeight: 18,
    marginTop: 4,
  },
});
