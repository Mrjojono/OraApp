import { api } from "./api";

export interface UserStats {
  deposits: number;
  loans: number;
  savings: number;
  score: number;
}

export async function fetchUserStats(): Promise<UserStats> {
  const res = await api.get<UserStats>("/user/stats");
  return res.data;
}
