import { View, Text, Pressable, StyleSheet } from "react-native";
import { Circle, CheckCircle } from "lucide-react-native";
import { tokens } from "@/lib/tokens";
import { getChoiceColors } from "@/components/education/choiceStyles";

interface Props {
  label: string;
  selected: boolean;
  correct: boolean | null;
  disabled: boolean;
  onPress: () => void;
}

export function QuizOption({
  label,
  selected,
  correct,
  disabled,
  onPress,
}: Props) {
  const { bg, border, textColor, iconColor } = getChoiceColors({
    isSelected: selected,
    isCorrectChoice: selected,
    answered: disabled,
    isGlobalCorrect: correct,
  });
  const Icon = selected ? CheckCircle : Circle;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.row,
        { backgroundColor: bg, borderColor: border },
        pressed && !disabled && styles.pressed,
      ]}
    >
      <Icon size={20} color={iconColor} />
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    gap: 12,
  },
  pressed: { opacity: 0.8 },
  label: {
    fontSize: 14,
    fontWeight: "500",
    fontFamily: "DMSans_500Medium",
  },
});
