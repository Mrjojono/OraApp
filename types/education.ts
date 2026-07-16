// Education Types — matches backend API exactly

// === Enums / Literals ===

export type Difficulty = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";

export type LessonStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export type QuizQuestionType = "MCQ" | "TRUE_FALSE";

// === Content Blocks (DuoLearn lesson format) ===

export type ContentBlockType =
  | "header"
  | "text"
  | "callout"
  | "list"
  | "image"
  | "divider"
  | "miniQuiz";

export type CalloutVariant = "tip" | "warning" | "info" | "key";

export interface ContentBlock {
  type: ContentBlockType;
  /** header, text, callout */
  text?: string;
  /** header: 1–3 */
  level?: number;
  /** callout: tip | warning | info | key */
  variant?: CalloutVariant;
  /** list */
  items?: string[];
  /** list */
  ordered?: boolean;
  /** image */
  url?: string;
  /** image */
  alt?: string;
  /** image */
  caption?: string;
  /** miniQuiz */
  question?: string;
  /** miniQuiz */
  choices?: string[];
  /** miniQuiz — index into choices */
  correctIndex?: number;
  /** miniQuiz */
  explanation?: string;
}

// === Backend response shapes ===

export interface LessonProgress {
  completed: boolean;
  completedAt: string | null;
  viewedAt: string | null;
}

export interface LessonSummary {
  id: string;
  title: string;
  summary: string | null;
  imageUrl: string | null;
  difficulty: Difficulty;
  order: number;
  estimatedMinutes: number | null;
  minScore: number | null;
  maxScore: number | null;
}

export interface PathSummary {
  id: string;
  title: string;
  description: string | null;
  icon: string | null;
  difficulty: Difficulty;
  order: number;
  totalLessons: number;
  completedLessons: number;
  isCompleted: boolean;
  lessons: LessonSummary[];
}

export interface LessonWithProgress extends LessonSummary {
  learningPathId: string;
  progress: LessonProgress;
}

export interface PathDetail {
  id: string;
  title: string;
  description: string | null;
  icon: string | null;
  difficulty: Difficulty;
  order: number;
  totalLessons: number;
  completedLessons: number;
  isCompleted: boolean;
  lessons: LessonWithProgress[];
}

export interface LessonDetail {
  id: string;
  learningPathId: string;
  title: string;
  content: string; // Markdown fallback
  contentBlocks?: ContentBlock[] | null; // DuoLearn structured blocks
  summary: string | null;
  imageUrl: string | null;
  videoUrl: string | null;
  difficulty: Difficulty;
  order: number;
  estimatedMinutes: number | null;
  progress: LessonProgress;
}

export interface CompleteLessonResponse {
  completed: true;
  totalInPath: number;
  completedCount: number;
}

// === Recommendations ===

export interface Recommendation {
  lessonId: string;
  lessonTitle: string;
  pathTitle: string;
  reason: "Basé sur votre profil financier" | "Recommandé pour votre niveau";
  score: number;
}

// === Quiz ===

export interface QuizChoice {
  id: string;
  text: string;
  isCorrect: boolean;
  order: number;
}

export interface QuizQuestion {
  id: string;
  quizId: string;
  question: string;
  type: QuizQuestionType;
  explanation: string | null;
  order: number;
  choices: QuizChoice[];
}

/** Quiz as returned by GET /quiz/by-lesson (choices stripped of isCorrect) */
export interface QuizPublicChoice {
  id: string;
  text: string;
  order: number;
}

export interface QuizPublicQuestion {
  id: string;
  quizId: string;
  question: string;
  type: QuizQuestionType;
  explanation: string | null;
  order: number;
  choices: QuizPublicChoice[];
}

export interface Quiz {
  id: string;
  title: string;
  description: string | null;
  passingScore: number;
  questions: QuizPublicQuestion[];
}

export interface QuizWithLesson {
  quiz: Quiz;
  lastAttempt: QuizAttempt | null;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  score: number;
  total: number;
  passed: boolean;
  startedAt: string;
  completedAt: string | null;
}

export interface QuizResult {
  quizId: string;
  attemptId: string;
  score: number;
  total: number;
  passed: boolean;
  answers: { questionId: string; choiceId: string; isCorrect: boolean }[];
  lessonCompleted?: boolean;
}

// === Mapping helpers for display ===

export const DIFFICULTY_COLORS: Record<Difficulty, { bg: string; text: string }> = {
  BEGINNER: { bg: "rgba(52,199,89,0.12)", text: "#34C759" },
  INTERMEDIATE: { bg: "rgba(255,192,67,0.12)", text: "#FFC043" },
  ADVANCED: { bg: "rgba(255,69,58,0.12)", text: "#FF453A" },
};

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  BEGINNER: "DEBUTANT",
  INTERMEDIATE: "INTERMEDIAIRE",
  ADVANCED: "AVANCE",
};

/** Backend icon names → Lucide icon component names */
export const ICON_MAP: Record<string, string> = {
  BookOpen: "BookOpen",
  Landmark: "Landmark",
  CreditCard: "CreditCard",
  Shield: "Shield",
  Leaf: "Leaf",
  ShieldCheck: "ShieldCheck",
  Wallet: "Wallet",
  TrendingUp: "TrendingUp",
  PiggyBank: "PiggyBank",
  CircleDollarSign: "CircleDollarSign",
};

// === Exercise types (DuoLearn interactive flow) ===

export type ExerciseType = "concept" | "question";

export interface Exercise {
  type: ExerciseType;
  /** original block type for visual rendering */
  blockType?: ContentBlockType;
  /** concept card */
  title?: string;
  content?: string;
  variant?: CalloutVariant;
  items?: string[];
  ordered?: boolean;
  /** question */
  question?: string;
  choices?: string[];
  correctIndex?: number;
  explanation?: string;
}

/** Convert backend contentBlocks into a flat exercise array for the lesson sequencer */
export function blocksToExercises(blocks: ContentBlock[]): Exercise[] {
  const exercises: Exercise[] = [];
  for (const block of blocks) {
    if (block.type === "divider") continue;
    if (block.type === "miniQuiz") {
      exercises.push({
        type: "question",
        blockType: "miniQuiz",
        question: block.question,
        choices: block.choices,
        correctIndex: block.correctIndex,
        explanation: block.explanation,
      });
    } else if (block.type === "header") {
      exercises.push({ type: "concept", blockType: "header", title: block.text, content: "" });
    } else if (block.type === "text") {
      exercises.push({ type: "concept", blockType: "text", content: block.text });
    } else if (block.type === "callout") {
      exercises.push({
        type: "concept",
        blockType: "callout",
        content: block.text,
        variant: block.variant,
      });
    } else if (block.type === "list") {
      exercises.push({
        type: "concept",
        blockType: "list",
        content: block.text,
        items: block.items,
        ordered: block.ordered,
      });
    } else if (block.type === "image") {
      exercises.push({
        type: "concept",
        blockType: "image",
        content: block.caption ?? block.alt ?? "",
      });
    }
  }
  return exercises;
}
