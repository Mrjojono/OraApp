import { View, Text, StyleSheet } from "react-native";
import { tokens } from "@/lib/tokens";

interface StepIndicatorProps {
  currentIndex: number;
  total: number;
  questionsLeft: number;
}

export function StepIndicator({
  currentIndex,
  total,
  questionsLeft,
}: StepIndicatorProps) {
  const pct = total > 0 ? ((currentIndex + 1) / total) * 100 : 0;
  return (
    <View style={s.wrap}>
      <View style={s.track}>
        <View style={[s.fill, { width: `${pct}%` }]} />
      </View>
      <Text style={s.label}>
        Étape {currentIndex + 1} sur {total}
        {questionsLeft > 0
          ? `  ·  ${questionsLeft} quiz restant${questionsLeft > 1 ? "s" : ""}`
          : ""}
      </Text>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { flex: 1, gap: 6 },
  track: {
    height: 6,
    borderRadius: 3,
    backgroundColor: tokens.surface,
    overflow: "hidden",
  },
  fill: { height: "100%", borderRadius: 3, backgroundColor: tokens.accent },
  label: {
    fontSize: 11,
    fontWeight: "500",
    color: tokens.muted,
    fontFamily: "DMSans_500Medium",
    textAlign: "center",
  },
});
