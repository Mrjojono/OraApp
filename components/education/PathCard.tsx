import { View, Text, Pressable, StyleSheet } from "react-native";
import {
  BookOpen,
  CreditCard,
  CircleDollarSign,
  Wallet,
  TrendingUp,
  PiggyBank,
  Shield,
  ShieldCheck,
  Leaf,
  Landmark,
} from "lucide-react-native";
import type { PathSummary } from "@/types/education";
import { tokens } from "@/lib/tokens";
import { PathBadge } from "@/components/education/PathBadge";
import { ProgressBar } from "@/components/ui/ProgressBar";

const iconComponents: Record<string, React.ComponentType<{ size: number; color: string }>> = {
  BookOpen,
  CreditCard,
  CircleDollarSign,
  Wallet,
  TrendingUp,
  PiggyBank,
  Shield,
  ShieldCheck,
  Leaf,
  Landmark,
};

interface Props {
  path: PathSummary;
  onPress: () => void;
}

export function PathCard({ path, onPress }: Props) {
  const Icon = iconComponents[path.icon ?? "BookOpen"] ?? BookOpen;
  const progress =
    path.totalLessons > 0
      ? (path.completedLessons / path.totalLessons) * 100
      : 0;
  const progressLabel =
    progress >= 100
      ? "Termin\u00e9"
      : `${path.completedLessons}/${path.totalLessons} le\u00e7ons`;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.head}>
        <Icon size={32} color={tokens.accent} />
        <Text style={styles.title} numberOfLines={1}>
          {path.title}
        </Text>
        <PathBadge difficulty={path.difficulty} />
      </View>

      <Text style={styles.desc} numberOfLines={2}>
        {path.description}
      </Text>

      <ProgressBar
        label={progressLabel}
        progress={Math.min(100, Math.max(0, progress))}
        height={8}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: tokens.surface,
    borderRadius: 14,
    padding: 20,
    gap: 12,
    borderWidth: 1,
    borderColor: "#2C2C2E",
  },
  pressed: { opacity: 0.85 },
  head: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  title: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
    color: tokens.onSurface,
    fontFamily: "DMSans_600SemiBold",
  },
  desc: {
    fontSize: 11,
    fontWeight: "500",
    color: tokens.onSurfaceVariant,
    fontFamily: "DMSans_500Medium",
    lineHeight: 16,
  },
});
