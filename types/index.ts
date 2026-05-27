export type Subject = "국어" | "영어" | "수학" | "과학" | "역사";

export interface AnalysisResult {
  success: boolean;
  subject: Subject;
  topicTitle: string;
  topicDescription: string;
  relatedConcepts: string[];
  unitSummary: string;
  similarProblems: SimilarProblem[];
  blankProblems: BlankProblem[];
}

export interface SimilarProblem {
  number: number;
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
}

export interface BlankProblem {
  number: number;
  sentence: string;
  blank: string;
  answer: string;
}
