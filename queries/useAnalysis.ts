import { useQuery, useQueries } from "@tanstack/react-query";
import type { AnalyseData } from "@/types/analysis";
import {
  fetchExpensesCategories,
  fetchExpensesDetect,
  fetchExpensesRatio,
  fetchExpensesRecurring,
  fetchExpensesVariable,
  fetchRevenuesCashflow,
  fetchRevenuesFrequency,
  fetchRevenuesMonthly,
  fetchRevenuesSources,
  fetchRevenuesVariation,
  fetchBalanceAverage,
  fetchBalanceExtremes,
  fetchBalanceOverdrafts,
  fetchBalanceNegativePeriods,
  fetchBalanceVolatility,
  fetchDebtsDetect,
  fetchDebtTotal,
  fetchDebtMonthlyPayments,
  fetchDebtRatio,
  fetchDebtRepaymentHistory,
  fetchSavingsRate,
  fetchSavingsFrequency,
  fetchSavingsRetention,
  fetchFullOverview,
  AnalyticsQueryDto,
  RevenueVariationQueryDto,
} from "@/services/analytics";
import { useAuthStore } from "@/stores/authStore";

const useCustomerId = () => useAuthStore((s) => s.bankCustomerId);

export function useExpensesCategories(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["expenses-categories", customerId, query],
    queryFn: () => fetchExpensesCategories(customerId!, query),
    enabled: !!customerId,
  });
}

export function useExpensesDetect(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["expenses-detect", customerId, query],
    queryFn: () => fetchExpensesDetect(customerId!, query),
    enabled: !!customerId,
  });
}

export function useExpensesRatio(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["expenses-ratio", customerId, query],
    queryFn: () => fetchExpensesRatio(customerId!, query),
    enabled: !!customerId,
  });
}

export function useExpensesRecurring(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["expenses-recurring", customerId, query],
    queryFn: () => fetchExpensesRecurring(customerId!, query),
    enabled: !!customerId,
  });
}

export function useExpensesVariable(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["expenses-variable", customerId, query],
    queryFn: () => fetchExpensesVariable(customerId!, query),
    enabled: !!customerId,
  });
}

export function useRevenuesCashflow(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["revenues-cashflow", customerId, query],
    queryFn: () => fetchRevenuesCashflow(customerId!, query),
    enabled: !!customerId,
  });
}

export function useRevenuesMonthly(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["revenues-monthly", customerId, query],
    queryFn: () => fetchRevenuesMonthly(customerId!, query),
    enabled: !!customerId,
  });
}

export function useRevenuesSources(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["revenues-sources", customerId, query],
    queryFn: () => fetchRevenuesSources(customerId!, query),
    enabled: !!customerId,
  });
}

export function useRevenuesFrequency(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["revenues-frequency", customerId, query],
    queryFn: () => fetchRevenuesFrequency(customerId!, query),
    enabled: !!customerId,
  });
}

export function useRevenuesVariation(query?: RevenueVariationQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["revenues-variation", customerId, query],
    queryFn: () => fetchRevenuesVariation(customerId!, query),
    enabled: !!customerId,
  });
}

export function useBalanceAverage(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["balance-average", customerId, query],
    queryFn: () => fetchBalanceAverage(customerId!, query),
    enabled: !!customerId,
  });
}

export function useBalanceExtremes(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["balance-extremes", customerId, query],
    queryFn: () => fetchBalanceExtremes(customerId!, query),
    enabled: !!customerId,
  });
}

export function useBalanceOverdrafts(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["balance-overdrafts", customerId, query],
    queryFn: () => fetchBalanceOverdrafts(customerId!, query),
    enabled: !!customerId,
  });
}

export function useBalanceNegativePeriods(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["balance-negative-periods", customerId, query],
    queryFn: () => fetchBalanceNegativePeriods(customerId!, query),
    enabled: !!customerId,
  });
}

export function useBalanceVolatility(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["balance-volatility", customerId, query],
    queryFn: () => fetchBalanceVolatility(customerId!, query),
    enabled: !!customerId,
  });
}

export function useDebtsDetect(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["debts-detect", customerId, query],
    queryFn: () => fetchDebtsDetect(customerId!, query),
    enabled: !!customerId,
  });
}

export function useDebtTotal(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["debt-total", customerId, query],
    queryFn: () => fetchDebtTotal(customerId!, query),
    enabled: !!customerId,
  });
}

export function useDebtMonthlyPayments(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["debt-monthly-payments", customerId, query],
    queryFn: () => fetchDebtMonthlyPayments(customerId!, query),
    enabled: !!customerId,
  });
}

export function useDebtRatio(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["debt-ratio", customerId, query],
    queryFn: () => fetchDebtRatio(customerId!, query),
    enabled: !!customerId,
  });
}

export function useDebtRepaymentHistory(query?: RevenueVariationQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["debt-repayment-history", customerId, query],
    queryFn: () => fetchDebtRepaymentHistory(customerId!, query),
    enabled: !!customerId,
  });
}

export function useSavingsRate(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["savings-rate", customerId, query],
    queryFn: () => fetchSavingsRate(customerId!, query),
    enabled: !!customerId,
  });
}

export function useSavingsFrequency(query?: RevenueVariationQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["savings-frequency", customerId, query],
    queryFn: () => fetchSavingsFrequency(customerId!, query),
    enabled: !!customerId,
  });
}

export function useSavingsRetention(query?: RevenueVariationQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["savings-retention", customerId, query],
    queryFn: () => fetchSavingsRetention(customerId!, query),
    enabled: !!customerId,
  });
}

export function useFullOverview(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["full-overview", customerId, query],
    queryFn: () => fetchFullOverview(customerId!, query),
    enabled: !!customerId,
  });
}

// Extract both year and month from "YYYY-MM" key
function parseMonthKey(monthKey: string): { year: number; month: number } {
  const parts = monthKey.split("-");
  const now = new Date();
  const year = parts.length === 2 ? parseInt(parts[0], 10) : now.getFullYear();
  const month = parts.length === 2 ? parseInt(parts[1], 10) : now.getMonth() + 1;
  return { year, month };
}

function getMonthLabel(monthKey: string): string {
  const months = [
    "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
    "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre",
  ];
  const { year, month } = parseMonthKey(monthKey);
  return `${months[month - 1]} ${year}`;
}

// Combined hook that maps real API data to the AnalyseData shape
export function useAnalysis(monthKey: string) {
  const customerId = useCustomerId();
  const { year, month } = parseMonthKey(monthKey);

  const results = useQueries({
    queries: [
      { queryKey: ["expenses-categories-a", customerId, monthKey], queryFn: () => fetchExpensesCategories(customerId!, { year, month }), enabled: !!customerId },
      { queryKey: ["expenses-detect-a", customerId, monthKey], queryFn: () => fetchExpensesDetect(customerId!, { year, month }), enabled: !!customerId },
      { queryKey: ["expenses-recurring-a", customerId, monthKey], queryFn: () => fetchExpensesRecurring(customerId!, { year, month }), enabled: !!customerId },
      { queryKey: ["expenses-variable-a", customerId, monthKey], queryFn: () => fetchExpensesVariable(customerId!, { year, month }), enabled: !!customerId },
      { queryKey: ["expenses-ratio-a", customerId, monthKey], queryFn: () => fetchExpensesRatio(customerId!, { year, month }), enabled: !!customerId },
      { queryKey: ["revenues-variation-a", customerId, monthKey], queryFn: () => fetchRevenuesVariation(customerId!, { months: 6, year, month }), enabled: !!customerId },
    ],
  });

  const [categories, detect, recurring, variable, ratio, revenueVariation] = results;
  const isLoading = results.some((r) => r.isLoading);
  const error = results.find((r) => r.error)?.error;
  const refetch = () => results.forEach((r) => r.refetch());
  const isRefetching = results.some((r) => r.isFetching);

  if (isLoading || !categories.data || !detect.data || !recurring.data || !variable.data || !ratio.data || !revenueVariation.data) {
    return { data: undefined, isLoading, error, refetch, isRefetching };
  }

  const data: AnalyseData = {
    monthKey,
    label: getMonthLabel(monthKey),
    totalExpenses: detect.data.totalExpenses,
    transactionCount: detect.data.count,
    averageTransaction: detect.data.averageTransactionAmount,
    categories: categories.data.categories.map((c: any) => ({
      category: c.category,
      amount: c.amount,
      percent: c.percent,
      count: c.count,
    })),
    recurring: recurring.data.recurringExpenses.map((r: any) => ({
      description: r.description,
      averageAmount: r.averageAmount,
      frequency: r.frequency,
      occurrences: r.occurrences,
      nextExpectedDate: r.nextExpectedDate,
      category: r.category,
    })),
    variable: {
      totalAmount: variable.data.variableExpenses,
      count: variable.data.variableTransactions.length,
      percent: variable.data.variablePercent,
      transactions: variable.data.variableTransactions.map((t: any) => ({
        description: t.description,
        amount: t.amount,
        date: t.date,
      })),
    },
    ratio: {
      ratio: ratio.data.ratio,
      label: ratio.data.ratioLabel,
      expensesAmount: ratio.data.totalExpenses,
      revenueAmount: ratio.data.totalRevenues,
      interpretation: ratio.data.interpretation,
    },
    advice: null,
    revenueVariation: {
      monthlyRevenues: revenueVariation.data.monthlyRevenues.map((m: any) => ({
        month: m.month,
        amount: m.amount,
        variationPercent: m.variationPercent,
      })),
      averageVariationPercent: revenueVariation.data.averageVariationPercent,
      trend: revenueVariation.data.trend,
      volatilityScore: revenueVariation.data.volatilityScore,
      coefficientOfVariation: revenueVariation.data.coefficientOfVariation,
    },
  };

  return { data, isLoading: false, error: undefined, refetch, isRefetching };
}

