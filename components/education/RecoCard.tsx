import { View, Text, Pressable, StyleSheet } from "react-native";
import { Sparkles, ChevronRight } from "lucide-react-native";
import { tokens } from "@/lib/tokens";
import type { Recommendation } from "@/types/education";

interface Props {
  recommendation: Recommendation;
  highlighted?: boolean;
  onPress: () => void;
}

export function RecoCard({ recommendation, highlighted, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        highlighted && styles.highlighted,
        pressed && styles.pressed,
      ]}
    >
      <Sparkles
        size={20}
        color={highlighted ? tokens.accent : tokens.onSurfaceVariant}
      />
      <View style={styles.content}>
        <Text
          style={[styles.title, highlighted && styles.titleHighlighted]}
          numberOfLines={1}
        >
          {recommendation.lessonTitle}
        </Text>
        <Text
          style={[styles.pathTitle]}
          numberOfLines={1}
        >
          {recommendation.pathTitle}
        </Text>
        <Text
          style={[styles.reason, highlighted && styles.reasonHighlighted]}
        >
          {recommendation.reason}
        </Text>
      </View>
      <ChevronRight size={16} color={tokens.onSurfaceVariant} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 12,
    backgroundColor: tokens.surface,
  },
  highlighted: {
    backgroundColor: "#1A3A1A",
  },
  pressed: { opacity: 0.85 },
  content: {
    flex: 1,
    gap: 3,
  },
  title: {
    fontSize: 13,
    fontWeight: "600",
    color: tokens.onSurface,
    fontFamily: "DMSans_600SemiBold",
  },
  titleHighlighted: {
    color: "#FFFFFF",
  },
  pathTitle: {
    fontSize: 10,
    fontWeight: "500",
    color: tokens.muted,
    fontFamily: "DMSans_500Medium",
  },
  reason: {
    fontSize: 11,
    fontWeight: "500",
    color: tokens.onSurfaceVariant,
    fontFamily: "DMSans_500Medium",
  },
  reasonHighlighted: {
    color: tokens.onSurfaceVariant,
  },
});
