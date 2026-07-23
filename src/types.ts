/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CheatSheetData {
  title: string;
  summary: string;
  bottomLine: string[];
  atAGlance: { term: string; category: string; description: string }[];
  quickRules: string[];
  intakeQuestions: string[];
  searchKeywords: string;
  salarySignals: string[];
  redFlags: string[];
}

export interface Module {
  id: number;
  title: string;
  topic: string;
}

export interface QuizQuestion {
  id?: number;
  question: string;
  options: string[];
  correctIndex: number; // Index of the correct answer
  explanation: string;
}

export interface AssessmentStats {
  bestScore: number | null;
  attempts: number;
  passed: boolean;
  certificateId: string | null;
  certificateDate: string | null;
  certificateName: string | null;
}

export interface UserProfile {
  email: string;
  role: 'admin' | 'learner';
}

export interface UserProgress {
  userProfile?: UserProfile | null;
  viewedModuleIds: number[];
  completedModuleIds: number[];
  quizScores: Record<number, number>;
  isDarkMode: boolean;
  lastActiveModuleId: number;
  assessmentStats?: AssessmentStats;
}
