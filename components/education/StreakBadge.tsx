import { View, Text, StyleSheet } from "react-native";
import { Flame } from "lucide-react-native";

export function StreakBadge({ count }: { count: number }) {
  if (count < 2) return null;
  return (
    <View style={s.badge}>
      <Flame size={14} color="#FF9500" />
      <Text style={s.text}>{count}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(255,149,0,0.15)",
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  text: {
    fontSize: 13,
    fontWeight: "700",
    color: "#FF9500",
    fontFamily: "DMSans_700Bold",
  },
});
