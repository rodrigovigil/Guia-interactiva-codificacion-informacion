export interface StudentProgress {
  completedTheorySections: string[];
  completedSimulators: string[];
  quizScores: Record<string, { score: number; total: number; passed: boolean; date: string }>;
  solvedExercises: Record<string, boolean>;
  totalPoints: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topic: string;
}

export interface TheorySection {
  id: string;
  title: string;
  summary: string;
  content: string[];
  subsections?: { title: string; text: string }[];
}
