import { useQuery } from "@tanstack/react-query";
import { fetchRecommendations, fetchPersonalAdvice } from "@/services/analytics";
import { useAuthStore } from "@/stores/authStore";

export function useRecommendations() {
  const customerId = useAuthStore((s) => s.bankCustomerId);
  return useQuery({
    queryKey: ["recommendations", customerId],
    queryFn: () => fetchRecommendations(customerId!),
    enabled: !!customerId,
  });
}

export function usePersonalAdvice() {
  const customerId = useAuthStore((s) => s.bankCustomerId);
  return useQuery({
    queryKey: ["personal-advice", customerId],
    queryFn: () => fetchPersonalAdvice(customerId!),
    enabled: !!customerId,
  });
}
