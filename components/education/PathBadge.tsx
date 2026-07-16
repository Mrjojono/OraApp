import { View, Text, StyleSheet } from "react-native";
import { tokens } from "@/lib/tokens";
import { DIFFICULTY_COLORS, DIFFICULTY_LABELS, type Difficulty } from "@/types/education";

interface Props {
  difficulty: Difficulty;
}

export function PathBadge({ difficulty }: Props) {
  const colors = DIFFICULTY_COLORS[difficulty] ?? DIFFICULTY_COLORS.BEGINNER;
  const label = DIFFICULTY_LABELS[difficulty] ?? "DEBUTANT";

  return (
    <View style={[styles.badge, { backgroundColor: colors.bg }]}>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
  },
  label: {
    fontSize: 9,
    fontWeight: "600",
    fontFamily: "DMSans_600SemiBold",
  },
});
