import { Currency, RuleOperator, RulePeriod, RuleType } from './shared';

export interface BankProduct {
  id: string;
  code: string;
  name: string;
  description?: string;
  reference?: string;
  category?: string;
  isActive: boolean;
  rules: Rule[];
}

export interface Rule {
  id: string;
  productId?: string;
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
  flatAmount?: number;
  minAmount?: number;
  maxAmount?: number;
  currency?: Currency;
  period?: RulePeriod;
  conditions?: Record<string, any>;
  weight: number;
  priority: number;
  isActive: boolean;
}

export interface LinkRulesDto {
  ruleIds: string[];
}

export interface LinkRulesResponse {
  cleared: number;
  updated: number;
}
