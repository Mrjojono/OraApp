import { View, Text, StyleSheet, Dimensions } from "react-native";
import { LineChart } from "react-native-gifted-charts";
import { tokens } from "@/lib/tokens";

const SCREEN_WIDTH = Dimensions.get("window").width;

type MonthlyPoint = {
  month: string;
  amount: number;
  variationPercent: number | null;
};

interface ImmersiveChartProps {
  monthlyRevenues: MonthlyPoint[];
  expenseRatio: number;
  currentRevenue: number;
}

function buildCurves(data: MonthlyPoint[], expenseRatio: number) {
  return data.map((d) => {
    const revenue = d.amount;
    const expenses = Math.round(revenue * (expenseRatio / 100));
    const savings = revenue - expenses;
    return {
      revenue: Math.round(revenue / 1000),
      expenses: Math.round(expenses / 1000),
      savings: Math.round(savings / 1000),
      label: d.month.slice(5),
      revenueRaw: revenue,
      expensesRaw: expenses,
      savingsRaw: savings,
    };
  });
}

const formatLabel = (v: number) => {
  if (v >= 1000000) return `${(v / 1000000).toFixed(1)}M`;
  if (v >= 1000) return `${(v / 1000).toFixed(0)}k`;
  return `${v}`;
};

export default function ImmersiveChart({
  monthlyRevenues,
  expenseRatio,
}: ImmersiveChartProps) {
  const curves = buildCurves(monthlyRevenues, expenseRatio);
  const maxVal = Math.max(...curves.map((c) => c.revenue)) * 1.18;

  const chartWidth = SCREEN_WIDTH;
  const spacing = Math.max(60, chartWidth / (curves.length + 0.2));

  const series1 = curves.map((c) => ({ value: c.revenue, label: c.label }));
  const series2 = curves.map((c) => ({ value: c.expenses }));
  const series3 = curves.map((c) => ({ value: c.savings }));

  const totalRevenue = curves.reduce((s, c) => s + c.revenueRaw, 0);
  const totalExpenses = curves.reduce((s, c) => s + c.expensesRaw, 0);
  const totalSavings = curves.reduce((s, c) => s + c.savingsRaw, 0);

  const periodLabel =
    curves.length > 0
      ? `${curves[0].label} – ${curves[curves.length - 1].label}`
      : "";

  return (
    <View style={styles.wrapper}>
      <View style={styles.header}>
        <Text style={styles.title}>Revenus vs Dépenses</Text>
        <Text style={styles.subtitle}>{periodLabel}</Text>
      </View>

      <View style={styles.legend}>
        {[
          { color: tokens.accent, label: "Revenus" },
          { color: tokens.negative, label: "Dépenses" },
          { color: tokens.warning, label: "Épargne" },
        ].map((item) => (
          <View key={item.label} style={styles.legendItem}>
            <View style={[styles.dot, { backgroundColor: item.color }]} />
            <Text style={styles.legendLabel}>{item.label}</Text>
          </View>
        ))}
      </View>

      <LineChart
        data={series1}
        data2={series2}
        data3={series3}
        width={chartWidth}
        height={300}
        spacing={spacing}
        initialSpacing={24}
        endSpacing={24}
        color={tokens.accent}
        color2={tokens.negative}
        color3={tokens.warning}
        thickness={2.5}
        thickness2={2.5}
        thickness3={1.5}
        strokeDashArray3={[6, 4]}
        hideYAxisText={false}
        yAxisTextStyle={styles.yLabel}
        yAxisOffset={0}
        noOfSections={2}
        maxValue={maxVal}
        yAxisColor={tokens.outline}
        yAxisThickness={0.5}
        yAxisLabelSuffix=""
        showVerticalLines={false}
        xAxisColor={tokens.outline}
        xAxisThickness={0.5}
        xAxisLabelTextStyle={styles.xLabel}
        hideDataPoints
        startFillColor={tokens.accent}
        startFillColor2={tokens.negative}
        startOpacity={0.12}
        startOpacity2={0.08}
        endOpacity={0}
        endOpacity2={0}
        isAnimated
        animationDuration={900}
        curved
        pointerConfig={{
          pointerStripHeight: 260,
          pointerStripWidth: 1,
          pointerStripColor: tokens.onSurfaceVariant,
          pointer1Color: tokens.accent,
          pointer2Color: tokens.negative,
          pointer3Color: tokens.warning,
          radius: 6,
          pointerLabelWidth: 130,
          pointerLabelHeight: 130,
          activatePointersOnLongPress: true,
          autoAdjustPointerLabelPosition: true,
          pointerLabelComponent: (
            items: { value: number; index: number }[],
          ) => {
            const rev = items[0]?.value ?? 0;
            const exp = items[1]?.value ?? 0;
            const sav = items[2]?.value ?? 0;
            const month = curves[items[0]?.index]?.label ?? "";
            return (
              <View style={styles.tooltip}>
                <Text style={styles.tooltipMonth}>{month}</Text>
                <View style={styles.tooltipDivider} />
                <View style={styles.tooltipRow}>
                  <View
                    style={[
                      styles.tooltipDot,
                      { backgroundColor: tokens.accent },
                    ]}
                  />
                  <Text style={styles.tooltipLabel}>Revenus</Text>
                  <Text style={styles.tooltipValue}>
                    +{rev.toLocaleString("fr-FR")}k
                  </Text>
                </View>
                <View style={styles.tooltipRow}>
                  <View
                    style={[
                      styles.tooltipDot,
                      { backgroundColor: tokens.negative },
                    ]}
                  />
                  <Text style={styles.tooltipLabel}>Dépenses</Text>
                  <Text
                    style={[styles.tooltipValue, { color: tokens.negative }]}
                  >
                    -{exp.toLocaleString("fr-FR")}k
                  </Text>
                </View>
                <View style={styles.tooltipRow}>
                  <View
                    style={[
                      styles.tooltipDot,
                      { backgroundColor: tokens.warning },
                    ]}
                  />
                  <Text style={styles.tooltipLabel}>Épargne</Text>
                  <Text
                    style={[styles.tooltipValue, { color: tokens.warning }]}
                  >
                    ={sav.toLocaleString("fr-FR")}k
                  </Text>
                </View>
                <View style={styles.tooltipDivider} />
                <Text style={styles.tooltipRate}>
                  Taux épargne :{" "}
                  <Text style={styles.tooltipRateNum}>
                    {rev > 0 ? `${Math.round((sav / rev) * 100)}%` : "—"}
                  </Text>
                </Text>
              </View>
            );
          },
        }}
      />

      <View style={styles.summary}>
        <View style={styles.summaryItem}>
          <View
            style={[styles.summaryDot, { backgroundColor: tokens.accent }]}
          />
          <Text style={styles.summaryLabel}>Revenus</Text>
          <Text style={styles.summaryValue}>
            {totalRevenue.toLocaleString("fr-FR")} F
          </Text>
        </View>
        <View style={styles.summaryItem}>
          <View
            style={[styles.summaryDot, { backgroundColor: tokens.negative }]}
          />
          <Text style={styles.summaryLabel}>Dépenses</Text>
          <Text style={styles.summaryValue}>
            {totalExpenses.toLocaleString("fr-FR")} F
          </Text>
        </View>
        <View style={styles.summaryItem}>
          <View
            style={[styles.summaryDot, { backgroundColor: tokens.warning }]}
          />
          <Text style={styles.summaryLabel}>Épargne</Text>
          <Text style={[styles.summaryValue, { color: tokens.warning }]}>
            {totalSavings.toLocaleString("fr-FR")} F
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: -16,
    paddingTop: 8,
    paddingBottom: 4,
    paddingHorizontal: 2,
    gap: 8,
  },
  header: {
    alignItems: "center",
    gap: 2,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 17,
    fontFamily: "DMSans_600SemiBold",
    color: tokens.onSurface,
  },
  subtitle: {
    fontSize: 12,
    fontFamily: "DMSans_400Regular",
    color: tokens.onSurfaceVariant,
  },
  legend: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
    paddingVertical: 4,
    paddingHorizontal: 16,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendLabel: {
    fontSize: 12,
    fontFamily: "DMSans_500Medium",
    color: tokens.onSurfaceVariant,
  },
  yLabel: {
    fontSize: 10,
    fontFamily: "DMSans_500Medium",
    color: tokens.onSurfaceVariant,
  },
  xLabel: {
    fontSize: 11,
    color: tokens.onSurfaceVariant,
    marginTop: 4,
  },
  tooltip: {
    backgroundColor: tokens.surfaceDim,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    gap: 6,
    borderWidth: 0.5,
    borderColor: tokens.outline,
  },
  tooltipMonth: {
    fontSize: 12,
    fontFamily: "DMSans_600SemiBold",
    color: tokens.onSurface,
    textAlign: "center",
  },
  tooltipDivider: {
    height: 1,
    backgroundColor: tokens.outline,
    opacity: 0.5,
  },
  tooltipRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  tooltipDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  tooltipLabel: {
    flex: 1,
    fontSize: 12,
    fontFamily: "DMSans_400Regular",
    color: tokens.onSurfaceVariant,
  },
  tooltipValue: {
    fontSize: 13,
    fontFamily: "DMSans_600SemiBold",
    color: tokens.onSurface,
  },
  tooltipRate: {
    fontSize: 11,
    fontFamily: "DMSans_400Regular",
    color: tokens.onSurfaceVariant,
    textAlign: "center",
  },
  tooltipRateNum: {
    fontFamily: "DMSans_600SemiBold",
    color: tokens.warning,
  },
  summary: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: 12,
    paddingBottom: 8,
    paddingHorizontal: 16,
    borderTopWidth: 0.5,
    borderTopColor: tokens.outline,
  },
  summaryItem: {
    alignItems: "center",
    gap: 4,
  },
  summaryDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  summaryLabel: {
    fontSize: 11,
    fontFamily: "DMSans_400Regular",
    color: tokens.onSurfaceVariant,
  },
  summaryValue: {
    fontSize: 14,
    fontFamily: "DMSans_600SemiBold",
    color: tokens.onSurface,
  },
});
