import { ExpenseCategory, RecurringExpense, VariableTransaction } from "@/types/expense";

export interface AnalyseData {
  monthKey: string;
  label: string;
  totalExpenses: number;
  transactionCount: number;
  averageTransaction: number;
  categories: ExpenseCategory[];
  recurring: RecurringExpense[];
  variable: {
    totalAmount: number;
    count: number;
    percent: number;
    transactions: VariableTransaction[];
  };
  ratio: {
    ratio: number;
    label: string;
    expensesAmount: number;
    revenueAmount: number;
    interpretation: string;
  };
  advice: {
    severity: "INFO" | "WARNING";
    title: string;
    message: string;
  } | null;
  revenueVariation: {
    monthlyRevenues: {
      month: string;
      amount: number;
      variationPercent: number | null;
    }[];
    averageVariationPercent: number;
    trend: "UP" | "DOWN" | "STABLE";
    volatilityScore: number;
    coefficientOfVariation: number;
  };
}
