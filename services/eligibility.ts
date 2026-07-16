import { api } from "./api";
import {
  ProductListItem,
  ProductWithRules,
  EligibilityResult,
  EvaluateEligibilityDto,
} from "@/types/eligibility";

export async function fetchProducts(): Promise<ProductListItem[]> {
  const res = await api.get<ProductListItem[]>("/eligibility/products");
  return res.data;
}

export async function fetchProductRules(code: string): Promise<ProductWithRules> {
  const res = await api.get<ProductWithRules>(`/eligibility/products/${code}/rules`);
  return res.data;
}

export async function evaluateEligibility(
  data: EvaluateEligibilityDto,
): Promise<EligibilityResult> {
  const res = await api.post<EligibilityResult>("/eligibility/evaluate", data);
  return res.data;
}
