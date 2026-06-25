export interface SentenceBreakdown {
  text: string;
  score: number; // 0 to 100
  type: "AI" | "MUNGKIN AI" | "MANUSIA";
}

export interface SummaryPoint {
  type: "warning" | "info" | "success";
  title: string;
  description: string;
}

export interface ScanResult {
  id: string;
  documentName: string;
  className: string;
  studentName: string;
  text: string;
  date: string; // ISO string or formatted date
  wordCount: number;
  sentenceCount: number;
  overallScore: number; // 0 to 100
  perplexity: number;
  burstiness: number;
  summary: string;
  sentences: SentenceBreakdown[];
  summaryPoints: SummaryPoint[];
}

export interface LecturerProfile {
  name: string;
  department: string;
  email: string;
  avatarUrl: string;
}

export interface SystemPreferences {
  language: "id" | "en";
  darkMode: "light" | "dark" | "system";
  notificationsEnabled: boolean;
}
