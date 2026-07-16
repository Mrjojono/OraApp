import { api } from "./api";
import {
  AnalyticsQueryDto,
  RevenueVariationQueryDto,
  CashFlowAnalyticsDto,
  RevenueAnalyticsDto,
  IncomeFrequencyDto,
  RevenueSourcesResponseDto,
  RevenueVariationResponseDto,
  ExpenseDto,
  CategoryExpenseDto,
  RecurringExpenseDto,
  VariableExpenseAnalyticsDto,
  ExpenseRatioDto,
  AverageBalanceResponseDto,
  BalanceExtremesResponseDto,
  OverdraftAnalyticsResponseDto,
  NegativePeriodsResponseDto,
  NegativePeriodDto,
  BalanceVolatilityResponseDto,
  DebtDto,
  DetectedCreditDto,
  TotalDebtResponseDto,
  TotalDebtItemDto,
  MonthlyPaymentsResponseDto,
  MonthlyPaymentsBreakdownDto,
  DebtRatioResponseDto,
  RepaymentHistoryResponseDto,
  RepaymentHistoryItemDto,
  SavingsRateAnalytics,
  SavingsFrequencyAnalytics,
  SavingsRetentionAnalytics,
  GlobalScoreResponse,
  ScoreExplanationResponse,
  ScoreHistoryResponse,
  RecommendationResponse,
  PersonalAdvice,
  ClassifierFeedbackDto,
  ClassifierFeedbackResponse,
  FullOverviewResponseDto,
} from "@/types/analytics";

// Helper to build base URL with customer ID
const getAnalyticsUrl = (customerId: string) => `/analytics/${customerId}`;

// Revenues
export async function fetchRevenuesCashflow(
  customerId: string,
  query?: AnalyticsQueryDto,
): Promise<CashFlowAnalyticsDto> {
  const res = await api.get<CashFlowAnalyticsDto>(
    `${getAnalyticsUrl(customerId)}/revenues/cashflow`,
    { params: query },
  );
  return res.data;
}

export async function fetchRevenuesMonthly(
  customerId: string,
  query?: AnalyticsQueryDto,
): Promise<RevenueAnalyticsDto> {
  const res = await api.get<RevenueAnalyticsDto>(
    `${getAnalyticsUrl(customerId)}/revenues/monthly`,
    { params: query },
  );
  return res.data;
}

export async function fetchRevenuesSummary(
  customerId: string,
  query?: AnalyticsQueryDto,
): Promise<RevenueAnalyticsDto> {
  const res = await api.get<RevenueAnalyticsDto>(
    `${getAnalyticsUrl(customerId)}/revenues/summary`,
    { params: query },
  );
  return res.data;
}

export async function fetchRevenuesFrequency(
  customerId: string,
  query?: AnalyticsQueryDto,
): Promise<IncomeFrequencyDto> {
  const res = await api.get<IncomeFrequencyDto>(
    `${getAnalyticsUrl(customerId)}/revenues/frequency`,
    { params: query },
  );
  return res.data;
}

export async function fetchRevenuesSources(
  customerId: string,
  query?: AnalyticsQueryDto,
): Promise<RevenueSourcesResponseDto> {
  const res = await api.get<RevenueSourcesResponseDto>(
    `${getAnalyticsUrl(customerId)}/revenues/sources`,
    { params: query },
  );
  return res.data;
}

export async function fetchRevenuesVariation(
  customerId: string,
  query?: RevenueVariationQueryDto,
): Promise<RevenueVariationResponseDto> {
  const res = await api.get<RevenueVariationResponseDto>(
    `${getAnalyticsUrl(customerId)}/revenues/variation`,
    { params: query },
  );
  return res.data;
}

// Expenses
export async function fetchExpensesDetect(
  customerId: string,
  query?: AnalyticsQueryDto,
): Promise<ExpenseDto> {
  const res = await api.get<ExpenseDto>(
    `${getAnalyticsUrl(customerId)}/expenses/detect`,
    { params: query },
  );
  return res.data;
}

export async function fetchExpensesCategories(
  customerId: string,
  query?: AnalyticsQueryDto,
): Promise<CategoryExpenseDto> {
  const res = await api.get<CategoryExpenseDto>(
    `${getAnalyticsUrl(customerId)}/expenses/categories`,
    { params: query },
  );
  return res.data;
}

export async function fetchExpensesRecurring(
  customerId: string,
  query?: AnalyticsQueryDto,
): Promise<RecurringExpenseDto> {
  const res = await api.get<RecurringExpenseDto>(
    `${getAnalyticsUrl(customerId)}/expenses/recurring`,
    { params: query },
  );
  return res.data;
}

export async function fetchExpensesVariable(
  customerId: string,
  query?: AnalyticsQueryDto,
): Promise<VariableExpenseAnalyticsDto> {
  const res = await api.get<VariableExpenseAnalyticsDto>(
    `${getAnalyticsUrl(customerId)}/expenses/variable`,
    { params: query },
  );
  return res.data;
}

export async function fetchExpensesRatio(
  customerId: string,
  query?: AnalyticsQueryDto,
): Promise<ExpenseRatioDto> {
  const res = await api.get<ExpenseRatioDto>(
    `${getAnalyticsUrl(customerId)}/expenses/ratio`,
    { params: query },
  );
  return res.data;
}

// Balance
export async function fetchBalanceAverage(
  customerId: string,
  query?: AnalyticsQueryDto,
): Promise<AverageBalanceResponseDto> {
  const res = await api.get<AverageBalanceResponseDto>(
    `${getAnalyticsUrl(customerId)}/balance/average`,
    { params: query },
  );
  return res.data;
}

export async function fetchBalanceExtremes(
  customerId: string,
  query?: AnalyticsQueryDto,
): Promise<BalanceExtremesResponseDto> {
  const res = await api.get<BalanceExtremesResponseDto>(
    `${getAnalyticsUrl(customerId)}/balance/extremes`,
    { params: query },
  );
  return res.data;
}

export async function fetchBalanceOverdrafts(
  customerId: string,
  query?: AnalyticsQueryDto,
): Promise<OverdraftAnalyticsResponseDto> {
  const res = await api.get<OverdraftAnalyticsResponseDto>(
    `${getAnalyticsUrl(customerId)}/balance/overdrafts`,
    { params: query },
  );
  return res.data;
}

export async function fetchBalanceNegativePeriods(
  customerId: string,
  query?: AnalyticsQueryDto,
): Promise<NegativePeriodsResponseDto> {
  const res = await api.get<NegativePeriodsResponseDto>(
    `${getAnalyticsUrl(customerId)}/balance/negative-periods`,
    { params: query },
  );
  return res.data;
}

export async function fetchBalanceVolatility(
  customerId: string,
  query?: AnalyticsQueryDto,
): Promise<BalanceVolatilityResponseDto> {
  const res = await api.get<BalanceVolatilityResponseDto>(
    `${getAnalyticsUrl(customerId)}/balance/volatility`,
    { params: query },
  );
  return res.data;
}

// Debts
export async function fetchDebtsDetect(
  customerId: string,
  query?: AnalyticsQueryDto,
): Promise<DebtDto> {
  const res = await api.get<DebtDto>(
    `${getAnalyticsUrl(customerId)}/debts/detect`,
    { params: query },
  );
  return res.data;
}

export async function fetchDebtTotal(
  customerId: string,
  query?: AnalyticsQueryDto,
): Promise<TotalDebtResponseDto> {
  const res = await api.get<TotalDebtResponseDto>(
    `${getAnalyticsUrl(customerId)}/debt/total`,
    { params: query },
  );
  return res.data;
}

export async function fetchDebtMonthlyPayments(
  customerId: string,
  query?: AnalyticsQueryDto,
): Promise<MonthlyPaymentsResponseDto> {
  const res = await api.get<MonthlyPaymentsResponseDto>(
    `${getAnalyticsUrl(customerId)}/debt/monthly-payments`,
    { params: query },
  );
  return res.data;
}

export async function fetchDebtRatio(
  customerId: string,
  query?: AnalyticsQueryDto,
): Promise<DebtRatioResponseDto> {
  const res = await api.get<DebtRatioResponseDto>(
    `${getAnalyticsUrl(customerId)}/debt/ratio`,
    { params: query },
  );
  return res.data;
}

export async function fetchDebtRepaymentHistory(
  customerId: string,
  query?: RevenueVariationQueryDto,
): Promise<RepaymentHistoryResponseDto> {
  const res = await api.get<RepaymentHistoryResponseDto>(
    `${getAnalyticsUrl(customerId)}/debt/repayment-history`,
    { params: query },
  );
  return res.data;
}

// Savings (analytics)
export async function fetchSavingsRate(
  customerId: string,
  query?: AnalyticsQueryDto,
): Promise<SavingsRateAnalytics> {
  const res = await api.get<SavingsRateAnalytics>(
    `${getAnalyticsUrl(customerId)}/savings/rate`,
    { params: query },
  );
  return res.data;
}

export async function fetchSavingsFrequency(
  customerId: string,
  query?: RevenueVariationQueryDto,
): Promise<SavingsFrequencyAnalytics> {
  const res = await api.get<SavingsFrequencyAnalytics>(
    `${getAnalyticsUrl(customerId)}/savings/frequency`,
    { params: query },
  );
  return res.data;
}

export async function fetchSavingsRetention(
  customerId: string,
  query?: RevenueVariationQueryDto,
): Promise<SavingsRetentionAnalytics> {
  const res = await api.get<SavingsRetentionAnalytics>(
    `${getAnalyticsUrl(customerId)}/savings/retention`,
    { params: query },
  );
  return res.data;
}

// Score
export async function fetchScore(
  customerId: string,
  query?: AnalyticsQueryDto,
): Promise<GlobalScoreResponse> {
  const res = await api.get<GlobalScoreResponse>(
    `${getAnalyticsUrl(customerId)}/score`,
    { params: query },
  );
  return res.data;
}

export async function fetchScoreExplanation(
  customerId: string,
  query?: AnalyticsQueryDto,
): Promise<ScoreExplanationResponse> {
  const res = await api.get<ScoreExplanationResponse>(
    `${getAnalyticsUrl(customerId)}/score/explanation`,
    { params: query },
  );
  return res.data;
}

export async function fetchScoreHistory(
  customerId: string,
  query?: RevenueVariationQueryDto,
): Promise<ScoreHistoryResponse> {
  const res = await api.get<ScoreHistoryResponse>(
    `${getAnalyticsUrl(customerId)}/score/history`,
    { params: query },
  );
  return res.data;
}

export async function fetchRecommendations(
  customerId: string,
  query?: AnalyticsQueryDto,
): Promise<RecommendationResponse> {
  const res = await api.get<RecommendationResponse>(
    `${getAnalyticsUrl(customerId)}/score/recommendations`,
    { params: query },
  );
  return res.data;
}

export async function fetchPersonalAdvice(
  customerId: string,
  query?: AnalyticsQueryDto,
): Promise<PersonalAdvice> {
  const res = await api.get<PersonalAdvice>(
    `${getAnalyticsUrl(customerId)}/advice`,
    { params: query },
  );
  return res.data;
}

// Classifier
export async function postClassifierFeedback(
  data: ClassifierFeedbackDto,
): Promise<ClassifierFeedbackResponse> {
  const res = await api.post<ClassifierFeedbackResponse>(
    "/analytics/classifier/feedback",
    data,
  );
  return res.data;
}

// Overview (combined)
export async function fetchFullOverview(
  customerId: string,
  query?: AnalyticsQueryDto,
): Promise<FullOverviewResponseDto> {
  const res = await api.get<FullOverviewResponseDto>(
    `${getAnalyticsUrl(customerId)}/overview`,
    { params: query },
  );
  return res.data;
}

// Re-export DTOs for consumers
export type {
  AnalyticsQueryDto,
  RevenueVariationQueryDto,
  CashFlowAnalyticsDto,
  RevenueAnalyticsDto,
  IncomeFrequencyDto,
  RevenueSourcesResponseDto,
  RevenueVariationResponseDto,
  ExpenseDto,
  CategoryExpenseDto,
  RecurringExpenseDto,
  VariableExpenseAnalyticsDto,
  ExpenseRatioDto,
  AverageBalanceResponseDto,
  BalanceExtremesResponseDto,
  OverdraftAnalyticsResponseDto,
  NegativePeriodsResponseDto,
  BalanceVolatilityResponseDto,
  DebtDto,
  TotalDebtResponseDto,
  MonthlyPaymentsResponseDto,
  DebtRatioResponseDto,
  RepaymentHistoryResponseDto,
  SavingsRateAnalytics,
  SavingsFrequencyAnalytics,
  SavingsRetentionAnalytics,
  GlobalScoreResponse,
  ScoreExplanationResponse,
  ScoreHistoryResponse,
  RecommendationResponse,
  PersonalAdvice,
  ClassifierFeedbackDto,
  ClassifierFeedbackResponse,
  FullOverviewResponseDto,
} from "@/types/analytics";
