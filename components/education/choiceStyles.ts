import { tokens } from "@/lib/tokens";

interface ChoiceStyleInput {
  isSelected: boolean;
  isCorrectChoice: boolean;
  answered: boolean;
  isGlobalCorrect: boolean | null;
}

export interface ChoiceColors {
  bg: string;
  border: string;
  textColor: string;
  iconColor: string;
}

export function getChoiceColors({
  isSelected,
  isCorrectChoice,
  answered,
  isGlobalCorrect,
}: ChoiceStyleInput): ChoiceColors {
  let bg: string = tokens.surface;
  let border: string = tokens.outline;
  let textColor: string = tokens.onSurface;
  let iconColor: string = tokens.muted;

  if (answered && isSelected && isGlobalCorrect) {
    bg = tokens.accentContainer;
    border = tokens.accent;
    textColor = tokens.accent;
    iconColor = tokens.accent;
  } else if (answered && isSelected && !isGlobalCorrect) {
    bg = "rgba(255,69,58,0.12)";
    border = tokens.negative;
    textColor = tokens.negative;
    iconColor = tokens.negative;
  } else if (answered && isCorrectChoice && !isGlobalCorrect) {
    bg = tokens.accentContainer;
    border = tokens.accent;
    textColor = tokens.accent;
    iconColor = tokens.accent;
  } else if (!answered && isSelected) {
    bg = tokens.accentContainer;
    border = tokens.accent;
    textColor = tokens.accent;
    iconColor = tokens.accent;
  }

  return { bg, border, textColor, iconColor };
}
