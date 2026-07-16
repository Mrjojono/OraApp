import { useQuery } from "@tanstack/react-query";
import { fetchScore, fetchScoreExplanation, fetchScoreHistory } from "@/services/analytics";
import { useAuthStore } from "@/stores/authStore";

export function useScore() {
  const customerId = useAuthStore((s) => s.bankCustomerId);

  return useQuery({
    queryKey: ["score", customerId],
    queryFn: () => fetchScore(customerId!),
    enabled: !!customerId,
  });
}

export function useScoreExplanation() {
  const customerId = useAuthStore((s) => s.bankCustomerId);

  return useQuery({
    queryKey: ["score-explanation", customerId],
    queryFn: () => fetchScoreExplanation(customerId!),
    enabled: !!customerId,
  });
}

export function useScoreHistory() {
  const customerId = useAuthStore((s) => s.bankCustomerId);

  return useQuery({
    queryKey: ["score-history", customerId],
    queryFn: () => fetchScoreHistory(customerId!),
    enabled: !!customerId,
  });
}
