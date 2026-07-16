import { api } from "./api";

export interface SavingGoal {
  id: string;
  title: string;
  label?: string;
  targetAmount: number;
  currentAmount: number;
  monthlyContribution?: number;
  deadline?: string;
  category?: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSavingsGoalDto {
  title: string;
  targetAmount: number;
  currentAmount?: number;
  monthlyContribution?: number;
  deadline?: string;
  category?: string;
  description?: string;
}

export interface UpdateSavingsGoalDto {
  title?: string;
  targetAmount?: number;
  currentAmount?: number;
  deadline?: string;
  category?: string;
  description?: string;
}

export async function fetchSavingsGoals(): Promise<SavingGoal[]> {
  const res = await api.get<SavingGoal[]>("/savings/goals");
  return res.data;
}

export async function fetchSavingsGoal(id: string): Promise<SavingGoal> {
  const res = await api.get<SavingGoal>(`/savings/goals/${id}`);
  return res.data;
}

export async function createSavingsGoal(
  data: CreateSavingsGoalDto,
): Promise<SavingGoal> {
  const res = await api.post<SavingGoal>("/savings/goals", data);
  return res.data;
}

export async function updateSavingsGoal(
  id: string,
  data: UpdateSavingsGoalDto,
): Promise<SavingGoal> {
  const res = await api.patch<SavingGoal>(`/savings/goals/${id}`, data);
  return res.data;
}

export async function deleteSavingsGoal(id: string): Promise<void> {
  await api.delete(`/savings/goals/${id}`);
}
