import { useLocalSearchParams, useRouter, Stack } from "expo-router";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { ChevronLeft, ChevronRight } from "lucide-react-native";
import { tokens } from "@/lib/tokens";
import { useProductRules } from "@/queries/useEligibility";
import type { RuleDetail } from "@/types/eligibility";

const ruleTypeLabels: Record<string, string> = {
  ELIGIBILITY: "Éligibilité",
  LIMIT: "Plafond",
  FEE: "Frais",
  VALUE_DATE: "Délai",
  INTEREST: "Taux",
};

const ruleTypeColors: Record<string, string> = {
  ELIGIBILITY: "#34C759",
  LIMIT: "#FFC043",
  FEE: "#FF9F0A",
  VALUE_DATE: "#5AC8FA",
  INTEREST: "#BF5AF2",
};

export default function ProductDetailPage() {
  const { code } = useLocalSearchParams<{ code: string }>();
  const router = useRouter();
  const { data: product, isLoading } = useProductRules(code ?? "");

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={tokens.accent} />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Produit introuvable</Text>
      </View>
    );
  }

  const eligibilityRules = product.rules.filter(
    (r) => r.type === "ELIGIBILITY",
  );
  const infoRules = product.rules.filter((r) => r.type !== "ELIGIBILITY");

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: product.name }} />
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

        <View style={styles.header}>
          <View style={styles.headerIconBox}>
            <Text style={styles.headerIcon}>
              {product.code === "COMPTES_PART"
                ? "🏦"
                : product.code === "VISA_CLASSIC"
                  ? "💳"
                  : "💰"}
            </Text>
          </View>
          <View style={styles.headerText}>
            <Text style={styles.productName}>{product.name}</Text>
            <Text style={styles.productTag}>
              {product.code === "COMPTES_PART"
                ? "Compte d'épargne"
                : product.code === "VISA_CLASSIC"
                  ? "Carte bancaire"
                  : "Crédit"}
            </Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>DESCRIPTION</Text>
          <Text style={styles.cardBody}>{product.description}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>RÈGLES D'ÉLIGIBILITÉ</Text>
          {eligibilityRules.map((rule) => (
            <RuleRow key={rule.code} rule={rule} />
          ))}
        </View>

        {infoRules.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.cardLabel}>FRAIS & CONDITIONS</Text>
            {infoRules.map((rule) => (
              <InfoRow key={rule.code} rule={rule} />
            ))}
          </View>
        )}

        <Pressable
          onPress={() => router.push(`/eligibility/check?code=${product.code}`)}
          style={({ pressed }) => [
            styles.cta,
            pressed && { opacity: 0.7 },
          ]}
        >
          <Text style={styles.ctaText}>Vérifier mon éligibilité</Text>
        </Pressable>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
}

function RuleRow({ rule }: { rule: RuleDetail }) {
  const valueText = rule.value != null
    ? rule.operator === "GREATER_OR_EQUAL"
      ? `≥ ${rule.value}`
      : rule.operator === "LESS_OR_EQUAL"
        ? `≤ ${rule.value}`
        : `${rule.value}`
    : "";
  const typeColor = ruleTypeColors[rule.type] ?? tokens.accent;
  const typeLabel = ruleTypeLabels[rule.type] ?? rule.type;

  return (
    <View style={styles.ruleRow}>
      <View style={styles.ruleHeader}>
        <View style={[styles.typeBadge, { backgroundColor: typeColor + "20" }]}>
          <Text style={[styles.typeText, { color: typeColor }]}>
            {typeLabel}
          </Text>
        </View>
        {rule.weight > 0 && (
          <Text style={styles.weightText}>Poids: {rule.weight}%</Text>
        )}
      </View>
      <View style={styles.ruleContent}>
        <Text style={styles.ruleLabel}>{rule.label}</Text>
        {valueText ? (
          <Text style={styles.ruleValue}>{valueText}</Text>
        ) : null}
        {rule.percentage != null ? (
          <Text style={styles.ruleValue}>{rule.percentage}%</Text>
        ) : null}
      </View>
      {rule.description ? (
        <Text style={styles.ruleDesc}>{rule.description}</Text>
      ) : null}
    </View>
  );
}

function InfoRow({ rule }: { rule: RuleDetail }) {
  const value =
    rule.value != null
      ? rule.value === 0
        ? "Gratuit"
        : rule.value >= 1000
          ? `${rule.value.toLocaleString("fr-FR")} XOF`
          : `${rule.value}`
      : rule.percentage != null
        ? `${rule.percentage}%`
        : "";
  return (
    <View style={styles.ruleRow}>
      <View style={styles.ruleContent}>
        <Text style={styles.ruleLabel}>{rule.label}</Text>
        <Text style={styles.ruleValue}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: tokens.background },
  center: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: tokens.background },
  errorText: { fontFamily: "DMSans_500Medium", fontSize: 14, color: tokens.onSurfaceVariant },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingTop: 24 },
  backBtn: { width: 32, height: 32, marginBottom: 16 },
  header: { flexDirection: "row", gap: 14, alignItems: "center", marginBottom: 20 },
  headerIconBox: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: tokens.accentContainer,
    alignItems: "center",
    justifyContent: "center",
  },
  headerIcon: { fontSize: 26 },
  headerText: { flex: 1, gap: 4 },
  productName: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 18,
    color: tokens.onSurface,
  },
  productTag: {
    fontFamily: "DMSans_500Medium",
    fontSize: 12,
    color: tokens.onSurfaceVariant,
  },
  card: {
    backgroundColor: tokens.surface,
    borderRadius: 14,
    padding: 20,
    borderWidth: 1,
    borderColor: tokens.outline,
    marginBottom: 16,
    gap: 12,
  },
  cardLabel: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 13,
    color: tokens.onSurfaceVariant,
    letterSpacing: 0.5,
  },
  cardBody: {
    fontFamily: "DMSans_400Regular",
    fontSize: 14,
    color: tokens.onSurface,
    lineHeight: 20,
  },
  ruleRow: { gap: 6 },
  ruleHeader: { flexDirection: "row", alignItems: "center", gap: 8 },
  typeBadge: { paddingVertical: 2, paddingHorizontal: 6, borderRadius: 4 },
  typeText: { fontFamily: "DMSans_600SemiBold", fontSize: 10 },
  weightText: { fontFamily: "DMSans_500Medium", fontSize: 10, color: tokens.muted },
  ruleContent: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  ruleLabel: {
    fontFamily: "DMSans_500Medium",
    fontSize: 13,
    color: tokens.onSurface,
  },
  ruleValue: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 13,
    color: tokens.onSurfaceVariant,
  },
  ruleDesc: {
    fontFamily: "DMSans_400Regular",
    fontSize: 11,
    color: tokens.onSurfaceVariant,
    lineHeight: 15,
  },
  cta: {
    height: 48,
    borderRadius: 12,
    backgroundColor: tokens.accent,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  ctaText: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 15,
    color: tokens.onAccent,
  },
  bottomSpacer: { height: 40 },
});
