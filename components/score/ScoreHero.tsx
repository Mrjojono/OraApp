import { View, Text, StyleSheet } from "react-native";
import { tokens } from "@/lib/tokens";
import { getGlobalLevel } from "@/types/score";

interface Props {
  score: number;
  label: string;
  history?: Array<{ month: string; score: number }>;
}

export default function ScoreHero({ score, label, history }: Props) {
  const { level, color } = getGlobalLevel(score);

  const trend = (() => {
    if (!history || history.length < 2) return null;
    const sorted = [...history].sort((a, b) => a.month.localeCompare(b.month));
    const first = sorted[0].score;
    const last = sorted[sorted.length - 1].score;
    const diff = last - first;
    const months = sorted.length;
    const sign = diff > 0 ? "+" : "";
    return `${sign}${diff} pts / ${months} mois`;
  })();

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.label}>OraScore</Text>
        <View style={[styles.badge, { backgroundColor: color + "20" }]}>
          <Text style={[styles.badgeText, { color }]}>{level}</Text>
        </View>
      </View>

      <View style={styles.scoreSection}>
        <View style={styles.scoreRow}>
          <Text style={[styles.scoreNum, { color }]}>{score}</Text>
          <Text style={styles.scoreDenom}>/100</Text>
          {trend ? (
            <View style={styles.trendBadge}>
              <Text style={styles.trendText}>{trend}</Text>
            </View>
          ) : null}
        </View>
      </View>

      <View style={styles.gaugeTrack}>
        <View style={[styles.gaugeFill, { width: `${score}%`, backgroundColor: color }]} />
      </View>

      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: tokens.surface,
    borderRadius: 14,
    padding: 20,
    gap: 14,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  label: {
    fontFamily: "DMSans_500Medium",
    fontSize: 12,
    color: tokens.onSurfaceVariant,
    flex: 1,
  },
  badge: {
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  badgeText: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 11,
    fontWeight: "600",
  },
  scoreSection: {
    gap: 8,
  },
  scoreRow: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  scoreNum: {
    fontFamily: "PlayfairDisplay_700Bold",
    fontSize: 64,
    lineHeight: 64,
  },
  scoreDenom: {
    fontFamily: "DMSans_500Medium",
    fontSize: 20,
    color: tokens.onSurfaceVariant,
    marginLeft: 4,
  },
  trendBadge: {
    backgroundColor: tokens.negative + "20",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginLeft: 12,
  },
  trendText: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 11,
    color: tokens.negative,
    fontWeight: "600",
  },
  gaugeTrack: {
    height: 8,
    backgroundColor: tokens.outline,
    borderRadius: 4,
    overflow: "hidden",
  },
  gaugeFill: {
    height: "100%",
    borderRadius: 4,
  },
});
