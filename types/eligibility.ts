export interface ProductListItem {
  code: string;
  name: string;
  description: string | null;
  category: "ACCOUNT" | "CARD" | "LOAN";
  _count: { rules: number };
}

export interface ProductWithRules {
  code: string;
  name: string;
  description: string | null;
  rules: RuleDetail[];
}

export interface RuleDetail {
  code: string;
  label: string;
  description?: string;
  type: RuleType;
  field: string;
  operator?: RuleOperator;
  value?: number;
  valueMin?: number;
  valueMax?: number;
  percentage?: number;
  weight: number;
  priority: number;
}

export type RuleType = "ELIGIBILITY" | "LIMIT" | "FEE" | "VALUE_DATE" | "INTEREST";
export type RuleOperator = "GREATER_THAN" | "LESS_THAN" | "EQUALS" | "GREATER_OR_EQUAL" | "LESS_OR_EQUAL" | "BETWEEN" | "NOT_EQUALS" | "IN" | "NOT_IN";
export type EligibilityStatus = "ELIGIBLE" | "PARTIAL" | "NOT_ELIGIBLE";
export type RuleResultStatus = "PASS" | "FAIL" | "PARTIAL";
export type ValueSource = "analytics" | "input" | "not_found";

export interface RuleResult {
  ruleId: string;
  ruleCode: string;
  label: string;
  status: RuleResultStatus;
  valueSource: ValueSource;
  clientValue: number | boolean | string | null;
  threshold: number | null;
  thresholdMin: number | null;
  thresholdMax: number | null;
  scoreEarned: number;
  scoreMax: number;
  message: string;
  advice: string | null;
}

export interface EligibilityResult {
  productCode: string;
  productName: string;
  productDescription: string;
  hasEligibilityRules: boolean;
  globalScore: number;
  maxScore: number;
  scorePercent: number;
  status: EligibilityStatus;
  ruleResults: RuleResult[];
  infoRules: RuleResult[];
  passedRules: RuleResult[];
  failedRules: RuleResult[];
  partialRules: RuleResult[];
}

export interface EvaluateEligibilityDto {
  customerId: string;
  productCode: string;
  inputs?: Record<string, number | boolean | string>;
  mode?: "matrix" | "rules";
}

export function getStatusColor(status: EligibilityStatus): string {
  switch (status) {
    case "ELIGIBLE": return "#34C759";
    case "PARTIAL": return "#FFC043";
    case "NOT_ELIGIBLE": return "#FF453A";
  }
}

export function getRuleStatusColor(status: RuleResultStatus): string {
  switch (status) {
    case "PASS": return "#34C759";
    case "PARTIAL": return "#FFC043";
    case "FAIL": return "#FF453A";
  }
}

export function getScorePercentColor(score: number): string {
  if (score >= 80) return "#34C759";
  if (score >= 60) return "#FFC043";
  return "#FF453A";
}
