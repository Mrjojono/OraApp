import { useQuery } from "@tanstack/react-query";
import { fetchUserStats } from "@/services/user";

const USER_STATS_KEY = ["user-stats"];

export function useUserStats() {
  return useQuery({
    queryKey: USER_STATS_KEY,
    queryFn: fetchUserStats,
    staleTime: 60_000,
  });
}
