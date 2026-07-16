import { View, Text, StyleSheet } from "react-native";
import { tokens } from "@/lib/tokens";

interface ProgressBarProps {
  label: string;
  progress: number;
  height?: number;
}

export function ProgressBar({
  label,
  progress,
  height = 6,
}: ProgressBarProps) {
  return (
    <View style={s.row}>
      <Text style={s.label}>{label}</Text>
      <View style={[s.track, { height, borderRadius: height / 2 }]}>
        <View
          style={[
            s.fill,
            {
              height,
              borderRadius: height / 2,
              width: `${Math.min(100, Math.max(0, progress))}%`,
            },
          ]}
        />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  row: { gap: 12 },
  label: {
    fontSize: 12,
    fontWeight: "500",
    color: tokens.onSurfaceVariant,
    fontFamily: "DMSans_500Medium",
  },
  track: {
    borderRadius: 3,
    backgroundColor: tokens.surfaceDim,
    overflow: "hidden",
  },
  fill: { borderRadius: 3, backgroundColor: tokens.accent },
});
