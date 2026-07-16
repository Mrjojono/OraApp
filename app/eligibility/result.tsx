import { useLocalSearchParams, useRouter, Stack } from "expo-router";
import { View, Text, ScrollView, StyleSheet, Pressable, ActivityIndicator } from "react-native";
import { ChevronLeft, CircleCheck, CircleX, Info } from "lucide-react-native";
import { tokens } from "@/lib/tokens";
import type { RuleResult, EligibilityResult } from "@/types/eligibility";

function getScoreColor(score: number, maxScore: number): string {
  const pct = maxScore > 0 ? (score / maxScore) * 100 : 0;
  if (pct >= 80) return "#34C759";
  if (pct >= 60) return "#FFC043";
  return "#FF453A";
}

const ruleCodePrefixes: Record<string, string> = {
  FRAIS: "Frais",
  PLAFOND: "Plafond",
  TAUX: "Taux",
  REMBOURS: "Remboursement",
};

function inferRuleType(code: string): string {
  for (const [prefix, label] of Object.entries(ruleCodePrefixes)) {
    if (code.startsWith(prefix)) return label;
  }
  return "Éligibilité";
}

export default function EligibilityResultPage() {
  const { code, result: resultParam, error } = useLocalSearchParams<{
    code: string;
    result: string;
    error: string;
  }>();
  const router = useRouter();

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>
          Impossible de vérifier l'éligibilité. Veuillez réessayer.
        </Text>
      </View>
    );
  }

  if (!resultParam) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={tokens.accent} />
      </View>
    );
  }

  const result: EligibilityResult = JSON.parse(resultParam);

  const { globalScore: score, maxScore, ruleResults, infoRules, failedRules, passedRules } = result;
  const scorePct = maxScore > 0 ? (score / maxScore) * 100 : 0;
  const scoreColor = getScoreColor(score, maxScore);
  const gaugeFillStyle = { width: `${Math.min(scorePct, 100)}%` as const, backgroundColor: scoreColor };
  const passed = passedRules;
  const failed = failedRules;

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Résultat" }} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [
            styles.backBtn,
            pressed && { opacity: 0.7 },
          ]}
        >
          <ChevronLeft size={24} color={tokens.onSurface} />
        </Pressable>

        <View style={styles.scoreSection}>
          <View style={styles.scoreCircleOuter}>
            <View
              style={[
                styles.scoreCircle,
                { borderColor: scoreColor },
              ]}
            >
              <Text style={[styles.scoreValue, { color: scoreColor }]}>
                {score}
              </Text>
              <Text style={styles.scoreMax}>sur {maxScore}</Text>
            </View>
          </View>

          <View style={styles.gaugeTrack}>
            <View
              style={[
                styles.gaugeFill,
                gaugeFillStyle,
              ]}
            />
          </View>

          <View style={styles.scoreLabelRow}>
            <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor:
                    scorePct >= 80
                      ? "#34C75920"
                      : scorePct >= 60
                        ? "#FFC04320"
                        : "#FF453A20",
                },
              ]}
            >
              <Text
                style={[
                  styles.statusText,
                  {
                    color:
                      scorePct >= 80
                        ? "#34C759"
                        : scorePct >= 60
                          ? "#FFC043"
                          : "#FF453A",
                  },
                ]}
              >
                {scorePct >= 80
                  ? "Excellent"
                  : scorePct >= 60
                    ? "Acceptable"
                    : "Insuffisant"}
              </Text>
            </View>
          </View>
        </View>

        <Pressable
          onPress={() => router.push(`/products/${code}`)}
          style={({ pressed }) => [
            styles.detailLink,
            pressed && { opacity: 0.7 },
          ]}
        >
          <Text style={styles.detailLinkText}>
            Voir le détail du produit
          </Text>
        </Pressable>

        {failedRules.length > 0 && (
          <View style={styles.card}>
            <View style={styles.sectionHeaderRow}>
              <CircleX size={16} color="#FF453A" />
              <Text style={styles.cardLabelFailed}>RÈGLES NON SATISFAITES</Text>
            </View>
            {failed.map((rule: RuleResult) => (
              <RuleResultItem key={rule.ruleCode} rule={rule} passed={false} />
            ))}
          </View>
        )}

        {passed.length > 0 && (
          <View style={styles.card}>
            <View style={styles.sectionHeaderRow}>
              <CircleCheck size={16} color="#34C759" />
              <Text style={styles.cardLabelPassed}>RÈGLES SATISFAITES</Text>
            </View>
            {passed.map((rule: RuleResult) => (
              <RuleResultItem key={rule.ruleCode} rule={rule} passed={true} />
            ))}
          </View>
        )}

        {infoRules && infoRules.length > 0 && (
          <View style={styles.card}>
            <View style={styles.sectionHeaderRow}>
              <Info size={16} color={tokens.onSurfaceVariant} />
              <Text style={styles.cardLabelInfo}>FRAIS & CONDITIONS</Text>
            </View>
            {infoRules.map((rule: RuleResult) => (
              <InfoResultItem key={rule.ruleCode} rule={rule} />
            ))}
          </View>
        )}

        <Pressable
          onPress={() => {}}
          style={({ pressed }) => [
            styles.cta,
            pressed && { opacity: 0.7 },
          ]}
        >
          <Text style={styles.ctaText}>Contacter un conseiller</Text>
        </Pressable>

        <Pressable
          onPress={() => router.push("/products")}
          style={({ pressed }) => [
            styles.secondaryCta,
            pressed && { opacity: 0.7 },
          ]}
        >
          <Text style={styles.secondaryCtaText}>
            Voir d'autres produits
          </Text>
        </Pressable>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
}

function RuleResultItem({
  rule,
  passed,
}: {
  rule: RuleResult;
  passed: boolean;
}) {
  const typeLabel = inferRuleType(rule.ruleCode);

  return (
    <View style={styles.ruleRow}>
      <View style={styles.ruleHeader}>
        <View style={styles.ruleDot}>
          {passed ? (
            <CircleCheck size={16} color="#34C759" />
          ) : (
            <CircleX size={16} color="#FF453A" />
          )}
        </View>
        <View style={styles.ruleBody}>
          <View style={styles.ruleMeta}>
            <Text style={styles.ruleLabel}>{rule.label}</Text>
            <View
              style={[
                styles.typeBadge,
                {
                  backgroundColor: passed
                    ? "#34C75920"
                    : "#FF453A20",
                },
              ]}
            >
              <Text
                style={[
                  styles.typeText,
                  { color: passed ? "#34C759" : "#FF453A" },
                ]}
              >
                {typeLabel}
              </Text>
            </View>
          </View>
          <Text style={[styles.satisfiedText, { color: passed ? "#34C759" : "#FF453A" }]}>
            {passed ? "Condition satisfaite" : "Condition non satisfaite"}
          </Text>
          {rule.advice ? (
            <Text style={styles.adviceText}>{rule.advice}</Text>
          ) : null}
        </View>
      </View>
    </View>
  );
}

function InfoResultItem({ rule }: { rule: RuleResult }) {
  const typeLabel = inferRuleType(rule.ruleCode);
  return (
    <View style={styles.infoRow}>
      <Info size={14} color={tokens.onSurfaceVariant} />
      <View style={styles.infoBody}>
        <Text style={styles.infoLabel}>{rule.label}</Text>
        <Text style={styles.typeText}>{typeLabel}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: tokens.background },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: tokens.background,
  },
  errorText: {
    fontFamily: "DMSans_500Medium",
    fontSize: 14,
    color: tokens.onSurfaceVariant,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingTop: 24 },
  backBtn: { width: 32, height: 32, marginBottom: 16 },

  scoreSection: {
    alignItems: "center",
    marginBottom: 8,
  },
  scoreCircleOuter: { marginBottom: 24 },
  scoreCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: tokens.surface,
  },
  scoreValue: {
    fontFamily: "DMSans_700Bold",
    fontSize: 36,
    color: tokens.onSurface,
  },
  scoreMax: {
    fontFamily: "DMSans_500Medium",
    fontSize: 11,
    color: tokens.onSurfaceVariant,
  },

  gaugeTrack: {
    width: "100%",
    height: 8,
    borderRadius: 4,
    backgroundColor: tokens.surface,
    overflow: "hidden",
    marginBottom: 16,
  },
  gaugeFill: {
    height: "100%",
    borderRadius: 4,
  },
  scoreLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  statusText: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 13,
  },

  detailLink: { alignItems: "center", marginBottom: 24 },
  detailLinkText: {
    fontFamily: "DMSans_500Medium",
    fontSize: 13,
    color: tokens.accent,
    textDecorationLine: "underline",
  },

  card: {
    backgroundColor: tokens.surface,
    borderRadius: 14,
    padding: 20,
    borderWidth: 1,
    borderColor: tokens.outline,
    marginBottom: 16,
    gap: 16,
  },
  sectionHeaderRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  cardLabelFailed: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 12,
    color: "#FF453A",
    letterSpacing: 0.5,
  },
  cardLabelPassed: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 12,
    color: "#34C759",
    letterSpacing: 0.5,
  },
  cardLabelInfo: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 12,
    color: tokens.onSurfaceVariant,
    letterSpacing: 0.5,
  },

  ruleRow: {},
  ruleHeader: { flexDirection: "row", gap: 10 },
  ruleDot: { marginTop: 2 },
  ruleBody: { flex: 1, gap: 4 },
  ruleMeta: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  ruleLabel: {
    fontFamily: "DMSans_500Medium",
    fontSize: 13,
    color: tokens.onSurface,
    flex: 1,
  },
  typeBadge: { paddingVertical: 2, paddingHorizontal: 6, borderRadius: 4 },
  typeText: { fontFamily: "DMSans_600SemiBold", fontSize: 10 },
  satisfiedText: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 11,
  },
  adviceText: {
    fontFamily: "DMSans_400Regular",
    fontSize: 12,
    color: tokens.onSurfaceVariant,
    lineHeight: 16,
    marginTop: 4,
  },

  infoRow: {
    flexDirection: "row",
    gap: 10,
    alignItems: "flex-start",
  },
  infoBody: { flex: 1, gap: 2 },
  infoLabel: {
    fontFamily: "DMSans_500Medium",
    fontSize: 13,
    color: tokens.onSurface,
  },

  cta: {
    height: 48,
    borderRadius: 12,
    backgroundColor: tokens.accent,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  ctaText: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 15,
    color: tokens.onAccent,
  },
  secondaryCta: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: tokens.outline,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  secondaryCtaText: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 15,
    color: tokens.onSurface,
  },
  bottomSpacer: { height: 40 },
});
