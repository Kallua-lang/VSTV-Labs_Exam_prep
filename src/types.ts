export type AppView =
  | "landing"
  | "crew"
  | "planner"
  | "teacher"
  | "quiz"
  | "doubt"
  | "tracker"
  | "team";

export type AgentId = "planner" | "teacher" | "quiz" | "doubt" | "tracker";

export interface AgentInfo {
  id: AgentId;
  name: string;
  roleTitle: string;
  description: string;
  icon: string;
  accentColor: string;
  accentClass: string;
  bgSubtle: string;
  tagColor: string;
  activeStatus: string;
}

export interface StudyPlanItem {
  id?: string;
  topic: string;
  subtitle: string;
  min: number;
  oldMin?: number;
  tag?: string;
  tagType?: "critical" | "review" | "maintenance" | "normal";
  icon: string;
  downgraded?: boolean;
  isNew?: boolean;
}

export interface QuizQuestion {
  id: string;
  topic: string;
  questionNumber: number;
  totalQuestions: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  sourceNote: string;
}

export interface TopicMastery {
  name: string;
  percentage: number;
  status?: "MASTERED" | "REVIEW" | "CRITICAL" | "NORMAL";
  statusColor?: string;
  isCritical?: boolean;
}

export interface TeamMember {
  name: string;
  role: string;
  isLeader?: boolean;
}

export interface SourceDocument {
  id: string;
  title: string;
  page: number;
  excerpt: string;
  fullContent: string;
  uploadedAt: string;
}
