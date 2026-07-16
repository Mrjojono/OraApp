import React, { useRef, useState, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import {
  BottomSheetModal,
  BottomSheetView,
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
} from "@gorhom/bottom-sheet";
import { tokens } from "@/lib/tokens";
import { useNetworkStatus } from "@/hooks/useNetworkStatus";
import { OfflineState } from "@/components/ui/OfflineState";
import { BalanceSection } from "@/components/dashboard/BalanceSection";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { AlertBanner } from "@/components/dashboard/AlertBanner";
import { OraScoreCard } from "@/components/dashboard/OraScoreCard";
import { BudgetCard } from "@/components/dashboard/BudgetCard";
import { syncNewSms } from "@/services/sms-sync";
import { useExpensesCategories, useFullOverview } from "@/queries/useAnalysis";
import { useScore } from "@/queries/useScore";
import { useAuthStore } from "@/stores/authStore";

import {
  Home,
  Car,
  UtensilsCrossed,
  Gamepad2,
  Wrench,
} from "lucide-react-native";

const P = tokens.accent;
const FG = tokens.onSurface;
const MFG = tokens.onSurfaceVariant;
const ACCENT = tokens.surface;
const BORDER = tokens.outline;

const categoryIcons: Record<string, (c: string) => React.ReactNode> = {
  LOGEMENT: (c) => <Home size={16} color={c} />,
  NOURRITURE: (c) => <UtensilsCrossed size={16} color={c} />,
  ALIMENTATION: (c) => <UtensilsCrossed size={16} color={c} />,
  TRANSPORT: (c) => <Car size={16} color={c} />,
  LOISIRS: (c) => <Gamepad2 size={16} color={c} />,
  SERVICES: (c) => <Wrench size={16} color={c} />,
};

const categoryColors: Record<string, string> = {
  LOGEMENT: tokens.accent,
  NOURRITURE: tokens.warning,
  ALIMENTATION: tokens.warning,
  TRANSPORT: tokens.positive,
  LOISIRS: "#FFC043",
  SERVICES: "#A5A5A5",
  AUTRES: "#A5A5A5",
  DIVERS: "#A5A5A5",
};

const categoryLabels: Record<string, string> = {
  LOGEMENT: "Logement",
  NOURRITURE: "Alimentation",
  ALIMENTATION: "Alimentation",
  TRANSPORT: "Transport",
  LOISIRS: "Loisirs",
  SERVICES: "Services",
  AUTRES: "Autres",
  DIVERS: "Divers",
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    paddingHorizontal: 1,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: "500",
    color: FG,
  },
  headerTotal: {
    fontSize: 12,
    color: MFG,
  },
  item: {
    backgroundColor: tokens.surfaceDim,
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  iconBox: {
    width: 35,
    height: 35,
    borderRadius: 5,
    backgroundColor: ACCENT,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  labelArea: { flex: 1 },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: "500",
    color: FG,
  },
  badge: {
    backgroundColor: ACCENT,
    borderRadius: 3,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  badgeText: {
    fontSize: 10,
    color: P,
  },
  subtitle: {
    fontSize: 11,
    color: MFG,
    marginTop: 1,
  },
  percentRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  percent: {
    fontSize: 14,
    fontWeight: "600",
  },
  barTrack: {
    height: 4,
    backgroundColor: ACCENT,
    borderRadius: 4,
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    borderRadius: 4,
  },
});

const Index = () => {
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  const budgetSheetRef = useRef<BottomSheetModal>(null);
  const alertSheetRef = useRef<BottomSheetModal>(null);
  const customerId = useAuthStore((s) => s.bankCustomerId);
  const now = new Date();
  const { data: expenseCategories, isLoading: isLoadingCategories } = useExpensesCategories({
    year: now.getFullYear(),
    month: now.getMonth() + 1,
  });
  const { data: overview } = useFullOverview({
    year: now.getFullYear(),
    month: now.getMonth() + 1,
  });
  const { data: scoreData } = useScore();

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await syncNewSms();
    setRefreshing(false);
  }, []);

  const { isConnected, connectionStatus, recheck } = useNetworkStatus();

  const openBudgetSheet = useCallback(() => {
    budgetSheetRef.current?.present();
  }, []);

  const budgetItems = (expenseCategories?.categories ?? []).map((cat) => ({
    key: cat.category,
    label: categoryLabels[cat.category] ?? cat.category,
    amount: cat.amount,
    color: categoryColors[cat.category] ?? tokens.accent,
    percent: cat.percent,
    count: cat.count,
  }));

  const totalBudget = budgetItems
    .reduce((sum, i) => sum + i.amount, 0)
    .toLocaleString("fr-FR");

  const dominantCategory = budgetItems.length > 0
    ? budgetItems.reduce((max, i) => (i.percent > max.percent ? i : max)).key
    : "";

  const onQuickAction = useCallback(
    (label: string) => {
      switch (label) {
        case "Score":
          router.push("/(tabs)/score");
          break;
        case "Objectifs":
          router.push("/objectifs");
          break;
        case "Conseils":
          router.push("/conseils");
          break;
        case "Aide":
          router.push("/aide");
          break;
      }
    },
    [router],
  );

  const openAlertDetail = useCallback(() => {
    alertSheetRef.current?.present();
  }, []);

  if (!isConnected) {
    return <OfflineState variant={connectionStatus} onRetry={recheck} />
  }

  return (
    <View className="flex-1" style={{ backgroundColor: tokens.background }}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        className="flex-1"
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <BalanceSection
          amount={overview?.cashFlow
            ? `${overview.cashFlow.netFlow.toLocaleString("fr-FR")} F`
            : undefined}
          changeText={overview?.cashFlow
            ? `${overview.cashFlow.totalCredits.count} revenus / ${overview.cashFlow.totalDebits.count} dépenses`
            : undefined}
        />
        <QuickActions onPress={onQuickAction} />
        <AlertBanner
          onPress={openAlertDetail}
          visible={!!overview?.cashFlow && overview.cashFlow.netFlow < 0}
          title="Risque de découvert"
          message={overview?.cashFlow ? `${overview.cashFlow.totalDebits.count} dépenses détectées ce mois` : ""}
        />
        <OraScoreCard
          score={scoreData?.globalScore}
          scorePercent={scoreData?.globalScore}
          badge={scoreData?.globalScore
            ? scoreData.globalScore >= 70
              ? "BON"
              : scoreData.globalScore >= 50
                ? "MOYEN"
                : scoreData.globalScore >= 30
                  ? "ATTENTION"
                  : "CRITIQUE"
            : undefined}
          changeText={scoreData?.label}
          tipText={scoreData?.globalScore
            ? `Score: ${scoreData.globalScore}/100`
            : undefined}
          onCtaPress={() => router.push("/conseils")}
        />
        <BudgetCard
          total={expenseCategories?.totalExpenses
            ? `${expenseCategories.totalExpenses.toLocaleString("fr-FR")} F`
            : undefined}
          items={budgetItems.length > 0 ? budgetItems.map((b) => ({
            label: b.label,
            amount: b.amount,
            color: b.color,
            percent: b.percent,
          })) : undefined}
          onSeeAll={openBudgetSheet}
        />
      </ScrollView>

      <BottomSheetModal
        ref={budgetSheetRef}
        snapPoints={["50%"]}
        enablePanDownToClose
        backgroundStyle={{ backgroundColor: tokens.surface }}
        backdropComponent={(props: BottomSheetBackdropProps) => (
          <BottomSheetBackdrop
            {...props}
            appearsOnIndex={0}
            disappearsOnIndex={-1}
            opacity={0.9}
          />
        )}
      >
        <BottomSheetView style={{ padding: 16 }}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Catégories de dépenses</Text>
            <Text style={styles.headerTotal}>{totalBudget} F</Text>
          </View>

          {isLoadingCategories ? (
            <ActivityIndicator size="large" color={tokens.accent} />
          ) : (
            budgetItems.map((item) => {
            const renderIcon =
              categoryIcons[item.key] ?? categoryIcons.LOGEMENT;
            const isDominant = item.key === dominantCategory;

            return (
              <View key={item.key} style={styles.item}>
                <View style={styles.row}>
                  <View style={styles.iconBox}>{renderIcon(item.color)}</View>

                  <View style={styles.labelArea}>
                    <View style={styles.labelRow}>
                      <Text style={styles.label}>{item.label}</Text>
                      {isDominant && (
                        <View style={styles.badge}>
                          <Text style={styles.badgeText}>Principal</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.subtitle}>
                      {item.amount.toLocaleString("fr-FR")} F · {item.count}{" "}
                      {item.count > 1 ? "transactions" : "transaction"}
                    </Text>
                  </View>

                  <View style={styles.percentRow}>
                    <Text
                      style={[
                        styles.percent,
                        {
                          color: item.percent >= 50 ? item.color : FG,
                        },
                      ]}
                    >
                      {item.percent}%
                    </Text>
                  </View>
                </View>

                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.barFill,
                      {
                        width: `${item.percent}%`,
                        backgroundColor: item.color,
                      },
                    ]}
                  />
                </View>
              </View>
            );
          })
          )}
        </BottomSheetView>
      </BottomSheetModal>

      <BottomSheetModal
        ref={alertSheetRef}
        snapPoints={["45%"]}
        enablePanDownToClose
        backgroundStyle={{ backgroundColor: tokens.surface }}
        backdropComponent={(props: BottomSheetBackdropProps) => (
          <BottomSheetBackdrop
            {...props}
            appearsOnIndex={0}
            disappearsOnIndex={-1}
            opacity={0.9}
          />
        )}
      >
        <BottomSheetView style={{ padding: 24, gap: 16 }}>
          <Text style={[styles.headerTitle, { fontSize: 17 }]}>
            Risque de découvert
          </Text>

          <View style={styles.item}>
            <View style={styles.labelArea}>
              <Text style={styles.label}>Flux net du mois</Text>
              <Text style={styles.subtitle}>
                {overview?.cashFlow
                  ? `${overview.cashFlow.netFlow.toLocaleString("fr-FR")} F`
                  : "Indisponible"}
              </Text>
            </View>
            <Text
              style={[
                styles.percent,
                {
                  color:
                    overview?.cashFlow && overview.cashFlow.netFlow < 0
                      ? tokens.negative
                      : tokens.positive,
                  fontSize: 16,
                },
              ]}
            >
              {overview?.cashFlow
                ? `${overview.cashFlow.totalDebits.count} dep.`
                : "—"}
            </Text>
          </View>

          <View style={styles.item}>
            <View style={styles.labelArea}>
              <Text style={styles.label}>Total dépensé</Text>
              <Text style={styles.subtitle}>
                {overview?.cashFlow
                  ? `${overview.cashFlow.totalDebits.amount.toLocaleString("fr-FR")} F`
                  : "Indisponible"}
              </Text>
            </View>
            <Text
              style={[styles.percent, { color: tokens.warning, fontSize: 16 }]}
            >
              {overview?.cashFlow
                ? `${overview.cashFlow.totalDebits.count} trans.`
                : "—"}
            </Text>
          </View>

          <View style={styles.item}>
            <View style={styles.labelArea}>
              <Text style={styles.label}>Revenus reçus</Text>
              <Text style={styles.subtitle}>
                {overview?.cashFlow
                  ? `${overview.cashFlow.totalCredits.amount.toLocaleString("fr-FR")} F`
                  : "Indisponible"}
              </Text>
            </View>
            <Text
              style={[styles.percent, { color: tokens.positive, fontSize: 16 }]}
            >
              {overview?.cashFlow
                ? `${overview.cashFlow.totalCredits.count} trans.`
                : "—"}
            </Text>
          </View>

          <Pressable
            onPress={() => {
              alertSheetRef.current?.dismiss();
              router.push("/securite");
            }}
            style={({ pressed }) => [
              {
                backgroundColor: tokens.accent,
                borderRadius: 10,
                height: 48,
                alignItems: "center",
                justifyContent: "center",
                marginTop: 8,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
          >
            <Text
              style={{
                fontFamily: "DMSans_600SemiBold",
                fontSize: 15,
                color: "#FFFFFF",
              }}
            >
              Activer les alertes
            </Text>
          </Pressable>
        </BottomSheetView>
      </BottomSheetModal>
    </View>
  );
};

export default Index;
