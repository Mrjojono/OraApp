import { View, Text, Pressable, StyleSheet } from "react-native";
import {
  Circle,
  CheckCircle,
  Lightbulb,
  AlertTriangle,
  Info,
  Key,
  BookOpen,
} from "lucide-react-native";
import { tokens } from "@/lib/tokens";
import type { Exercise, CalloutVariant, ContentBlockType } from "@/types/education";
import { getChoiceColors } from "@/components/education/choiceStyles";

interface ExerciseCardProps {
  exercise: Exercise;
  selectedChoice: number | null;
  onChoiceSelect: (index: number) => void;
  answered: boolean;
  isCorrect: boolean | null;
}

const CALLOUT_ICON: Record<CalloutVariant, typeof Lightbulb> = {
  tip: Lightbulb,
  warning: AlertTriangle,
  info: Info,
  key: Key,
};

const CALLOUT_COLOR: Record<CalloutVariant, string> = {
  tip: tokens.accent,
  warning: tokens.warning,
  info: "#007AFF",
  key: tokens.accent,
};

// ─── Header card: large title, centered, chapter-intro feel ───
function HeaderCard({ exercise }: { exercise: Exercise }) {
  return (
    <View style={s.headerContainer}>
      <View style={s.headerIconWrap}>
        <BookOpen size={28} color={tokens.accent} />
      </View>
      <Text style={s.headerTitle}>{exercise.title}</Text>
      <View style={s.headerDivider} />
    </View>
  );
}

// ─── Text card: left-aligned paragraph, reading mode ───
function TextCard({ exercise }: { exercise: Exercise }) {
  return (
    <View style={s.textContainer}>
      <Text style={s.textContent}>{exercise.content}</Text>
    </View>
  );
}

// ─── Callout card: tinted background, no border ───
function CalloutCard({ exercise }: { exercise: Exercise }) {
  const variant = exercise.variant ?? "info";
  const Icon = CALLOUT_ICON[variant];
  const color = CALLOUT_COLOR[variant];

  return (
    <View style={s.calloutContainer}>
      <View style={[s.calloutBox, { backgroundColor: `${color}10` }]}>
        <Icon size={22} color={color} />
        <Text style={s.calloutText}>{exercise.content}</Text>
      </View>
    </View>
  );
}

// ─── List card: compact items, left-aligned ───
function ListCard({ exercise }: { exercise: Exercise }) {
  return (
    <View style={s.listContainer}>
      {exercise.content ? (
        <Text style={s.listIntro}>{exercise.content}</Text>
      ) : null}
      <View style={s.listBox}>
        {(exercise.items ?? []).map((item, i) => (
          <View key={i} style={[s.listRow, i < (exercise.items?.length ?? 0) - 1 && s.listRowBorder]}>
            <View style={s.listBullet}>
              <Text style={s.listBulletText}>
                {exercise.ordered ? `${i + 1}` : "\u2022"}
              </Text>
            </View>
            <Text style={s.listItemText}>{item}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

// ─── Question card: QCM with choices ───
function QuestionCard({
  exercise,
  selectedChoice,
  onChoiceSelect,
  answered,
  isCorrect,
}: ExerciseCardProps) {
  return (
    <View style={s.questionContainer}>
      <Text style={s.questionText}>{exercise.question}</Text>

      <View style={s.choices}>
        {(exercise.choices ?? []).map((choice, i) => {
          const { bg, border, textColor, iconColor } = getChoiceColors({
            isSelected: selectedChoice === i,
            isCorrectChoice: i === exercise.correctIndex,
            answered,
            isGlobalCorrect: isCorrect,
          });
          const Icon =
            answered && selectedChoice === i
              ? isCorrect
                ? CheckCircle
                : Circle
              : Circle;

          return (
            <Pressable
              key={i}
              onPress={() => !answered && onChoiceSelect(i)}
              disabled={answered}
              style={({ pressed }) => [
                s.choice,
                { backgroundColor: bg, borderColor: border },
                pressed && !answered && s.choicePressed,
              ]}
            >
              <Icon size={20} color={iconColor} />
              <Text style={[s.choiceText, { color: textColor }]}>{choice}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

// ─── Router ───
export function ExerciseCard(props: ExerciseCardProps) {
  const { exercise } = props;

  if (exercise.type === "question") {
    return <QuestionCard {...props} />;
  }

  switch (exercise.blockType) {
    case "header":
      return <HeaderCard exercise={exercise} />;
    case "callout":
      return <CalloutCard exercise={exercise} />;
    case "list":
      return <ListCard exercise={exercise} />;
    case "text":
    default:
      return <TextCard exercise={exercise} />;
  }
}

const s = StyleSheet.create({
  // ── Header card ──
  headerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
    gap: 16,
  },
  headerIconWrap: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: tokens.accentContainer,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: tokens.onSurface,
    fontFamily: "DMSans_700Bold",
    textAlign: "center",
    lineHeight: 32,
  },
  headerDivider: {
    width: 40,
    height: 3,
    borderRadius: 2,
    backgroundColor: tokens.accent,
    marginTop: 4,
  },

  // ── Text card ──
  textContainer: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  textContent: {
    fontSize: 17,
    color: tokens.onSurface,
    fontFamily: "DMSans_400Regular",
    lineHeight: 26,
    textAlign: "left",
  },

  // ── Callout card ──
  calloutContainer: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  calloutBox: {
    borderRadius: 14,
    padding: 24,
    gap: 14,
    alignItems: "center",
  },
  calloutText: {
    fontSize: 16,
    color: tokens.onSurface,
    fontFamily: "DMSans_500Medium",
    lineHeight: 24,
    textAlign: "center",
  },

  // ── List card ──
  listContainer: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
    gap: 14,
  },
  listIntro: {
    fontSize: 16,
    fontWeight: "600",
    color: tokens.onSurface,
    fontFamily: "DMSans_600SemiBold",
    lineHeight: 22,
  },
  listBox: {
    backgroundColor: tokens.surface,
    borderRadius: 14,
    overflow: "hidden",
  },
  listRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 12,
  },
  listRowBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: tokens.outline,
  },
  listBullet: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: tokens.accentContainer,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 1,
  },
  listBulletText: {
    fontSize: 12,
    fontWeight: "700",
    color: tokens.accent,
    fontFamily: "DMSans_700Bold",
  },
  listItemText: {
    flex: 1,
    fontSize: 15,
    color: tokens.onSurface,
    fontFamily: "DMSans_400Regular",
    lineHeight: 22,
  },

  // ── Question card ──
  questionContainer: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    gap: 24,
  },
  questionText: {
    fontSize: 19,
    fontWeight: "600",
    color: tokens.onSurface,
    fontFamily: "DMSans_600SemiBold",
    textAlign: "center",
    lineHeight: 26,
  },
  choices: {
    gap: 10,
  },
  choice: {
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    borderRadius: 14,
    borderWidth: 1,
    gap: 12,
  },
  choicePressed: { opacity: 0.8 },
  choiceText: {
    fontSize: 15,
    fontWeight: "500",
    fontFamily: "DMSans_500Medium",
    flex: 1,
  },
});
