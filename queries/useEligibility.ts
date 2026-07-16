import { useQuery, useMutation } from "@tanstack/react-query";
import {
  fetchProducts,
  fetchProductRules,
  evaluateEligibility,
} from "@/services/eligibility";
import type { EvaluateEligibilityDto } from "@/types/eligibility";

export function useProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });
}

export function useProductRules(code: string) {
  return useQuery({
    queryKey: ["product-rules", code],
    queryFn: () => fetchProductRules(code),
    enabled: !!code,
  });
}

export function useEvaluateEligibility() {
  return useMutation({
    mutationFn: (data: EvaluateEligibilityDto) => evaluateEligibility(data),
  });
}
