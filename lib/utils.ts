import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { tokens } from "./tokens";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getProgressColor = (value: number) => {
  if (value < 25) return { hex: tokens.negative, tw: "bg-error", label: "Critique" };
  if (value < 50) return { hex: tokens.warning, tw: "bg-warning", label: "Fragile" };
  if (value < 75)
    return { hex: tokens.onSurfaceVariant, tw: "bg-secondary", label: "Correct" };
  return { hex: tokens.positive, tw: "bg-primary", label: "Solide" };
};

export const getScoreVariant = (value: number) => {
  if (value < 25) return "danger" as const;
  if (value < 50) return "warning" as const;
  if (value < 75) return "success" as const;
  return "success" as const;
};

const MONTH_SHORT_LABELS = [
  "Jan", "Fév", "Mar", "Avr", "Mai", "Juin",
  "Juil", "Août", "Sep", "Oct", "Nov", "Déc",
];

// Format a "YYYY-MM" string into a short month label, e.g. "2026-02" -> "Fév"
export function formatMonthKey(monthKey: string): string {
  const match = /^(\d{4})-(\d{2})/.exec(monthKey);
  if (!match) return monthKey;
  const monthIndex = parseInt(match[2], 10) - 1;
  return MONTH_SHORT_LABELS[monthIndex] ?? monthKey;
}
