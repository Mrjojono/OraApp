export interface AnalyticsQueryDto {
  from?: string;
  to?: string;
  year?: number;
  month?: number;
}

export interface RevenueVariationQueryDto {
  from?: string;
  to?: string;
  months?: number;
  year?: number;
  month?: number;
}

export interface CashFlowAnalyticsDto {
  period: { from: string; to: string };
  totalCredits: { count: number; amount: number };
  totalDebits: { count: number; amount: number };
  netFlow: number;
}

export interface RevenueAnalyticsDto {
  currentMonth: MonthTotalDto;
  previousMonth: MonthTotalDto;
  averageLast6Months: number;
  variationPercent: number;
  trend: 'UP' | 'DOWN' | 'STABLE';
  rolling30Days: number;
}

export interface MonthTotalDto {
  total: number;
  month: string;
}

export interface IncomeFrequencyDto {
  entriesPerMonth: number;
  entriesPerWeek: number;
  averageIntervalDays: number;
  stabilityStdDev: number;
  coefficientOfVariation: number;
  stabilityLabel: 'STABLE' | 'VARIABLE' | 'IRREGULIER';
  stabilityScore: number;
}

export interface RevenueSourcesResponseDto {
  source: RevenueSourceDto[];
  totalAmount: number;
  dominantSource: string;
}

export interface RevenueSourceDto {
  category: string;
  amount: number;
  percent: number;
  count: number;
}

export interface RevenueVariationResponseDto {
  monthlyRevenues: MonthlyRevenueDto[];
  averageVariationPercent: number;
  stdDev: number;
  coefficientOfVariation: number;
  trend: 'UP' | 'DOWN' | 'STABLE';
  volatilityScore: number;
}

export interface MonthlyRevenueDto {
  month: string;
  amount: number;
  variationPercent: number | null;
}

export interface FullOverviewResponseDto {
  cashFlow: CashFlowAnalyticsDto;
  revenueAnalytics: RevenueAnalyticsDto;
  monthlySummary: RevenueAnalyticsDto;
  incomeFrequency: IncomeFrequencyDto;
  revenueSources: RevenueSourcesResponseDto;
  revenueVariation: RevenueVariationResponseDto;
}

export interface ExpenseDto {
  totalExpenses: number;
  count: number;
  averageTransactionAmount: number;
  largestExpense: {
    amount: number;
    description: string;
    date: string;
  };
}

export interface CategoryExpenseDto {
  categories: CategoryDto[];
  totalExpenses: number;
}

export interface CategoryDto {
  category: string;
  amount: number;
  percent: number;
  count: number;
}

export interface RecurringExpenseDto {
  recurringExpenses: RecurringExpenseItemDto[];
  totalRecurringAmount: number;
  totalRecurringCount: number;
}

export interface RecurringExpenseItemDto {
  description: string;
  averageAmount: number;
  frequency: string;
  occurrences: number;
  nextExpectedDate: string;
  category: string;
}

export interface VariableExpenseAnalyticsDto {
  totalExpenses: number;
  recurringExpenses: number;
  variableExpenses: number;
  variablePercent: number;
  variableTransactions: VariableTransactionDto[];
}

export interface VariableTransactionDto {
  description: string;
  amount: number;
  date: string;
}

export interface ExpenseRatioDto {
  totalRevenues: number;
  totalExpenses: number;
  ratio: number;
  ratioLabel: string;
  score: number;
  interpretation: string;
}

export interface AverageBalanceResponseDto {
  month: string;
  averageBalance: number;
  dailyBalances: DailyBalanceDto[];
}

export interface DailyBalanceDto {
  date: string;
  balance: number;
}

export interface BalanceExtremesResponseDto {
  minimum: { amount: number; date: string };
  maximum: { amount: number; date: string };
  range: number;
}

export interface OverdraftAnalyticsResponseDto {
  overdraftDays: number;
  totalDays: number;
  overdraftRate: number;
  overdraftLabel: string;
  score: number;
  overdraftDates: string[];
}

export interface NegativePeriodsResponseDto {
  negativePeriods: NegativePeriodDto[];
  totalNegativeDays: number;
  averageDuration: number;
  maxDuration: number;
  longestPeriod: { from: string; to: string } | null;
}

export interface NegativePeriodDto {
  from: string;
  to: string;
  durationDays: number;
  minBalance: number;
}

export interface BalanceVolatilityResponseDto {
  averageBalance: number;
  stdDev: number;
  coefficientOfVariation: number;
  score: number;
}

export interface DebtDto {
  detectedCredits: DetectedCreditDto[];
  totalMonthlyDebt: number;
}

export interface DetectedCreditDto {
  description: string;
  monthlyAmount: number;
  firstDetected: string;
  occurences: number;
  confidence: 'HIGH' | 'MEDIUM' | 'LOW';
}

export interface TotalDebtResponseDto {
  debts: TotalDebtItemDto[];
  totalEstimatedDebt: number;
  totalMonthlyCommitments: number;
}

export interface TotalDebtItemDto {
  description: string;
  monthlyAmount: number;
  estimatedRemainingMonths: number;
  estimatedRemainingDebt: number;
}

export interface MonthlyPaymentsResponseDto {
  totalMonthlyPayments: number;
  breakdown: MonthlyPaymentsBreakdownDto[];
}

export interface MonthlyPaymentsBreakdownDto {
  description: string;
  amount: number;
  percent: number;
}

export interface DebtRatioResponseDto {
  monthlyIncome: number;
  monthlyDebtPayments: number;
  debtRatio: number;
  bceaoThreshold: number;
  label: string;
  score: number;
  margin: number;
  interpretation: string;
}

export interface RepaymentHistoryResponseDto {
  monthsAnalyzed: number;
  paymentsOnTime: number;
  regularityRate: number;
  score: number;
  history: RepaymentHistoryItemDto[];
}

export interface RepaymentHistoryItemDto {
  month: string;
  paid: boolean;
  daysFromExpected: number;
}

export interface SavingsRateAnalytics {
  monthlyIncome: number;
  monthlyExpenses: number;
  monthlyDebtPayments: number;
  netSavings: number;
  savingsRate: number;
  label: string;
  score: number;
  garmanForgueThreshold: number;
}

export interface SavingsFrequencyAnalytics {
  monthsWithSavings: number;
  totalMonths: number;
  regularityRate: number;
  score: number;
  averageDepositAmount: number;
  depositsByMonth: Array<{
    month: string;
    saved: boolean;
    amount: number;
  }>;
}

export interface SavingsRetentionAnalytics {
  averageRetentionDays: number;
  label: string;
  score: number;
  retentionByMonth: Array<{
    month: string;
    retentionDays: number;
  }>;
  interpretation: string;
}

export interface GlobalScoreResponse {
  globalScore: number;
  label: string;
  components: {
    C1_expenses: ScoreComponent;
    C2_debt: ScoreComponent;
    C3_savings: ScoreComponent;
    C4_stability: ScoreComponent;
  };
  interpretations: {
    C1_expenses: ComponentInterpretation;
    C2_debt: ComponentInterpretation;
    C3_savings: ComponentInterpretation;
    C4_stability: ComponentInterpretation;
  };
  methodology: string;
}

export interface ScoreComponent {
  score: number;
  weight: number;
  contribution: number;
}

export interface ComponentInterpretation {
  level: 'CRITIQUE' | 'FAIBLE' | 'MOYEN' | 'BON' | 'EXCELLENT';
  label: string;
  message: string;
  priorities: string[];
}

export interface ScoreExplanationResponse {
  globalScore: number;
  strengths: string[];
  weaknesses: string[];
  indicators: ScoreIndicator[];
}

export interface ScoreIndicator {
  name: string;
  value: string;
  score: number;
  impact: 'POSITIF' | 'NEGATIF' | 'NEUTRE';
}

export interface ScoreHistoryResponse {
  history: ScoreHistoryItem[];
  trend: 'UP' | 'DOWN' | 'STABLE';
  improvement: string;
}

export interface ScoreHistoryItem {
  month: string;
  score: number;
  label: string;
}

export interface RecommendationResponse {
  recommendations: Recommendation[];
}

export interface Recommendation {
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  component: string;
  trigger: string;
  title: string;
  message: string;
  actionAmount?: number;
  source: string;
}

import { AdviceInsightType, AdviceSeverity } from "@/types/shared";

export interface PersonalAdvice {
  type: AdviceInsightType;
  severity: AdviceSeverity;
  title: string;
  message: string;
  action?: string;
  category?: string;
  metric: {
    current: number;
    previous?: number;
    change?: number;
    threshold?: number;
  };
}

export interface ClassifierFeedbackDto {
  customerId: string;
  description: string;
  correctCategory: string;
}

export interface ClassifierFeedbackResponse {
  success: boolean;
}
