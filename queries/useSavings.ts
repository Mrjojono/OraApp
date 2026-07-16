import { useQuery, useMutation, useQueryClient, useQueries } from "@tanstack/react-query";
import {
  fetchSavingsGoals,
  fetchSavingsGoal,
  createSavingsGoal,
  updateSavingsGoal,
  deleteSavingsGoal,
  CreateSavingsGoalDto,
  UpdateSavingsGoalDto,
} from "@/services/savings";
import {
  fetchSavingsRate,
  fetchSavingsFrequency,
  fetchSavingsRetention,
} from "@/services/analytics";
import { useAuthStore } from "@/stores/authStore";

export function useSavingsGoals() {
  return useQuery({
    queryKey: ["savings-goals"],
    queryFn: fetchSavingsGoals,
  });
}

export function useSavingsGoal(id: string) {
  return useQuery({
    queryKey: ["savings-goal", id],
    queryFn: () => fetchSavingsGoal(id),
    enabled: !!id,
  });
}

export function useCreateSavingsGoal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateSavingsGoalDto) => createSavingsGoal(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["savings-goals"] });
    },
  });
}

export function useUpdateSavingsGoal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (params: { id: string; data: UpdateSavingsGoalDto }) =>
      updateSavingsGoal(params.id, params.data),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["savings-goals"] });
      queryClient.invalidateQueries({ queryKey: ["savings-goal", variables.id] });
    },
  });
}

export function useDeleteSavingsGoal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteSavingsGoal(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["savings-goals"] });
    },
  });
}

export function useSavingsIndicators() {
  const customerId = useAuthStore((s) => s.bankCustomerId);
  return useQueries({
    queries: [
      { queryKey: ["savings-rate-ind", customerId], queryFn: () => fetchSavingsRate(customerId!), enabled: !!customerId },
      { queryKey: ["savings-freq-ind", customerId], queryFn: () => fetchSavingsFrequency(customerId!, { months: 6 }), enabled: !!customerId },
      { queryKey: ["savings-ret-ind", customerId], queryFn: () => fetchSavingsRetention(customerId!, { months: 3 }), enabled: !!customerId },
    ],
  });
}

export function useCreateGoal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateSavingsGoalDto) => createSavingsGoal(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["savings-goals"] });
    },
  });
}
