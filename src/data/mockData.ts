import { AgentInfo, QuizQuestion, StudyPlanItem, TeamMember, TopicMastery, SourceDocument } from "../types";

export const AI_AGENTS: AgentInfo[] = [
  {
    id: "planner",
    name: "Study Planner",
    roleTitle: "Adaptive Scheduling Engine",
    description: "Creates tailored daily schedules based on your exam date, current proficiency, and available time.",
    icon: "calendar_today",
    accentColor: "#10b981",
    accentClass: "accent-planner",
    bgSubtle: "bg-emerald-50 text-emerald-600 border-emerald-200",
    tagColor: "bg-emerald-500",
    activeStatus: "Active",
  },
  {
    id: "teacher",
    name: "Teacher",
    roleTitle: "Pedagogical Simplifier",
    description: "Explains difficult concepts at your level, breaking down complex topics into digestible, understandable pieces.",
    icon: "psychology",
    accentColor: "#4648d4",
    accentClass: "accent-teacher",
    bgSubtle: "bg-indigo-50 text-indigo-600 border-indigo-200",
    tagColor: "bg-indigo-500",
    activeStatus: "Active",
  },
  {
    id: "quiz",
    name: "Quiz",
    roleTitle: "Adaptive Assessment Generator",
    description: "Generates adaptive exam practice, dynamically adjusting difficulty based on your real-time performance.",
    icon: "quiz",
    accentColor: "#f59e0b",
    accentClass: "accent-quiz",
    bgSubtle: "bg-amber-50 text-amber-600 border-amber-200",
    tagColor: "bg-amber-500",
    activeStatus: "Active",
  },
  {
    id: "doubt",
    name: "Doubt Solver",
    roleTitle: "Contextual RAG Assistant",
    description: "Answers doubts specifically using your uploaded student material, ensuring contextual accuracy.",
    icon: "help_center",
    accentColor: "#8b5cf6",
    accentClass: "accent-doubt",
    bgSubtle: "bg-purple-50 text-purple-600 border-purple-200",
    tagColor: "bg-purple-500",
    activeStatus: "Active",
  },
  {
    id: "tracker",
    name: "Progress Tracker",
    roleTitle: "Continuous Mastery Recalibrator",
    description: "Identifies weak areas in real-time and recalibrates your overall preparation strategy automatically.",
    icon: "trending_up",
    accentColor: "#ef4444",
    accentClass: "accent-tracker",
    bgSubtle: "bg-rose-50 text-rose-600 border-rose-200",
    tagColor: "bg-rose-500",
    activeStatus: "Active",
  },
];

export const VSTV_TEAM: TeamMember[] = [
  { name: "Vivek Srivastava", role: "Team Leader", isLeader: true },
  { name: "Vaibhav Singh", role: "Team Member" },
  { name: "Tejas Gupta", role: "Team Member" },
  { name: "Suryam Singh", role: "Team Member" },
  { name: "Vedika Yadav", role: "Team Member" },
  { name: "Shristi Maurya", role: "Team Member" },
];

export const INITIAL_STUDY_PLAN: StudyPlanItem[] = [
  {
    topic: "Arrays",
    subtitle: "Review & Practice",
    min: 30,
    icon: "data_array",
    tag: "Maintenance",
    tagType: "normal",
  },
  {
    topic: "Searching",
    subtitle: "Binary Search",
    min: 20,
    icon: "search",
    tag: "Active",
    tagType: "normal",
  },
  {
    topic: "Sorting",
    subtitle: "Merge Sort Intro",
    min: 20,
    icon: "sort",
    tag: "Active",
    tagType: "normal",
  },
];

export const ADAPTED_STUDY_PLAN: StudyPlanItem[] = [
  {
    topic: "Trees",
    subtitle: "Targeted Remediation",
    min: 40,
    icon: "account_tree",
    tag: "Priority",
    tagType: "critical",
    isNew: true,
  },
  {
    topic: "Linked Lists",
    subtitle: "Foundations",
    min: 30,
    icon: "link",
    tag: "Review",
    tagType: "review",
    isNew: true,
  },
  {
    topic: "Arrays",
    subtitle: "Maintenance only",
    min: 15,
    oldMin: 30,
    icon: "data_array",
    tag: "Maintenance",
    tagType: "maintenance",
    downgraded: true,
  },
];

export const TOPIC_MASTERY_LIST: TopicMastery[] = [
  { name: "Arrays", percentage: 92, status: "MASTERED" },
  { name: "Searching", percentage: 86, status: "NORMAL" },
  { name: "Sorting", percentage: 74, status: "NORMAL" },
  { name: "Linked Lists", percentage: 58, status: "REVIEW" },
  { name: "Trees", percentage: 39, status: "CRITICAL", isCritical: true },
];

export const INITIAL_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    topic: "DATA STRUCTURES",
    questionNumber: 4,
    totalQuestions: 10,
    question: "What is the time complexity of Binary Search?",
    options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
    correctIndex: 1,
    explanation: "Binary search repeatedly divides the search space into smaller halves.",
    sourceNote: "Data Structures Notes — Page 24",
  },
  {
    id: "q2",
    topic: "DATA STRUCTURES",
    questionNumber: 5,
    totalQuestions: 10,
    question: "Which condition must be satisfied before performing Binary Search?",
    options: [
      "The array must be unsorted",
      "The array elements must be sorted in monotonic order",
      "The data structure must be a linked list",
      "The array size must be a power of 2",
    ],
    correctIndex: 1,
    explanation: "Sorted order allows the algorithm to safely discard half of the remaining elements at each step.",
    sourceNote: "Data Structures Notes — Page 24",
  },
  {
    id: "q3",
    topic: "ALGORITHM ANALYSIS",
    questionNumber: 6,
    totalQuestions: 10,
    question: "What is the recurrence relation governing Binary Search?",
    options: [
      "T(n) = 2T(n/2) + O(n)",
      "T(n) = T(n/2) + O(1)",
      "T(n) = T(n-1) + O(1)",
      "T(n) = 2T(n-1) + O(1)",
    ],
    correctIndex: 1,
    explanation: "At each recursive step, we do one constant time comparison O(1) and solve one subproblem of size n/2.",
    sourceNote: "Data Structures Notes — Page 25",
  },
  {
    id: "q4",
    topic: "TREES (CRITICAL WEAK POINT)",
    questionNumber: 7,
    totalQuestions: 10,
    question: "What is the worst-case search time in an unbalanced Binary Search Tree?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    correctIndex: 2,
    explanation: "When nodes are inserted in strict ascending order, the BST degenerates into a linear chain (linked list).",
    sourceNote: "Data Structures Notes — Page 48",
  },
];

export const SAMPLE_NOTE_SOURCE: SourceDocument = {
  id: "ds-notes-p24",
  title: "Data Structures & Algorithms Lecture Notes",
  page: 24,
  uploadedAt: "August 2026",
  excerpt: "Section 4.2: Binary Search & Divide and Conquer Primitives",
  fullContent: `CHAPTER 4: SEARCHING ALGORITHMS & ASYMPTOTIC EFFICIENCY
Section 4.2: Binary Search Analysis (Page 24)

1. Principle of Operation:
Binary Search is a divide-and-conquer search strategy applied exclusively to collections with random access (e.g. contiguous arrays) where elements are arranged in strictly monotonic order (A[0] <= A[1] <= ... <= A[n-1]).

2. Algorithmic Trace:
- Initialize pointers: Low = 0, High = n - 1.
- While Low <= High:
    * Compute Mid = Low + ((High - Low) / 2) to prevent arithmetic integer overflow.
    * If A[Mid] == Target: Return Mid (Element located).
    * If A[Mid] < Target: Discard left half; Low = Mid + 1.
    * If A[Mid] > Target: Discard right half; High = Mid - 1.
- If loop terminates without match, Target is not present in collection (Return -1).

3. Mathematical Invariant & Proof of Monotonicity Requirement:
The algorithm's correctness hinges on the guarantee that if Target > A[Mid], then for all i in [0..Mid], Target > A[i] by transitivity. If the array is unsorted, this invariant is violated, causing valid target occurrences to be discarded unconditionally.

4. Time & Space Complexity:
- Best Case: O(1) [Target at initial midpoint]
- Average & Worst Case: O(log n)
- Recurrence Relation: T(n) = T(n/2) + O(1) => T(n) = Θ(log₂ n)
- Space: O(1) iterative implementation, O(log n) recursive call stack frames.`,
};
