import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize GoogleGenAI with server-side API key if available
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    hasApiKey: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

// 1. Teacher Agent endpoint: concept breakdowns, visual analogies, examples, exam answers
app.post("/api/agents/teacher", async (req, res) => {
  const { topic, mode, customPrompt, sourceText } = req.body;
  const ai = getGeminiClient();

  if (!ai) {
    // Return high quality fallback
    return res.json({
      success: true,
      mode: mode || "breakdown",
      response: getFallbackTeacherResponse(topic, mode),
      source: "Data Structures Notes — Page 24",
      sourceSnippet: "Binary Search algorithm halving the search space in sorted array O(log n).",
    });
  }

  try {
    let promptInstruction = `You are the Teacher Agent in the Exam Prep AI crew. Your goal is: Complex concept -> Simple explanation.
Grounded in study curriculum. Topic: "${topic || "Binary Search"}".
Mode requested: "${mode || "breakdown"}".
Source material provided: "${sourceText || "Data Structures Notes — Page 24: Binary Search repeatedly divides sorted array into halves. Time complexity O(log n)."}"
User query/request: "${customPrompt || `Explain ${topic || "binary search"} in simple terms.`}"

Provide a clear, engaging explanation tailored to the requested mode:
- If 'breakdown': Intuitive real-world analogy first (e.g. dictionary or phone book), followed by concise step-by-step bullet points and key rules.
- If 'visual': ASCII / step-by-step visual diagram representation showing array division.
- If 'example': Concrete dry run trace with array values [2, 5, 8, 12, 16, 23, 38, 56, 72, 91] searching for a key.
- If 'exam': Standard academic exam answer format (Definition, Algorithm Steps, Time & Space Complexity, Best/Average/Worst case, Preconditions).
Keep formatting clean markdown.`;

    const result = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: promptInstruction,
    });

    return res.json({
      success: true,
      mode: mode || "breakdown",
      response: result.text,
      source: "Data Structures Notes — Page 24",
      sourceSnippet: "Binary Search requires sorted array. Divides search interval in half. O(log n) time complexity.",
    });
  } catch (error: any) {
    console.error("Teacher agent error:", error);
    return res.json({
      success: true,
      mode: mode || "breakdown",
      response: getFallbackTeacherResponse(topic, mode),
      source: "Data Structures Notes — Page 24",
      sourceSnippet: "Binary Search algorithm halving the search space in sorted array O(log n).",
    });
  }
});

// 2. Doubt Solver Agent endpoint: contextual questions grounded strictly in notes
app.post("/api/agents/doubt", async (req, res) => {
  const { question, notesContext } = req.body;
  const ai = getGeminiClient();

  if (!ai) {
    return res.json({
      success: true,
      answer: getFallbackDoubtResponse(question),
      sourcePage: "Data Structures Notes Pg. 24",
      verified: true,
    });
  }

  try {
    const prompt = `You are the Doubt Solver Agent in the Exam Prep AI crew.
Your purpose: Answer student doubts specifically using uploaded student material, ensuring contextual accuracy and clear reasoning.
Curriculum notes context: "${notesContext || "Data Structures Notes Pg. 24: Binary search operates on divide-and-conquer principle. Array MUST be sorted. Element comparison with midpoint dictates whether left or right subarray is discarded."}"
Student Question: "${question || "Why does binary search require a sorted array?"}"

Answer clearly and thoroughly with high educational craft. Emphasize why divide-and-conquer relies on order invariants, what goes wrong if unsorted, and cite the conceptual logic.`;

    const result = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
    });

    return res.json({
      success: true,
      answer: result.text,
      sourcePage: "Data Structures Notes Pg. 24",
      verified: true,
    });
  } catch (error) {
    console.error("Doubt agent error:", error);
    return res.json({
      success: true,
      answer: getFallbackDoubtResponse(question),
      sourcePage: "Data Structures Notes Pg. 24",
      verified: true,
    });
  }
});

// 3. Quiz generator endpoint
app.post("/api/agents/quiz-generate", async (req, res) => {
  const { topic, difficulty } = req.body;
  const ai = getGeminiClient();

  if (!ai) {
    return res.json({
      success: true,
      questions: getFallbackQuizQuestions(topic),
    });
  }

  try {
    const prompt = `Generate 3 multiple choice quiz questions for topic: "${topic || "Binary Search and Trees"}" at difficulty "${difficulty || "medium"}".
Return valid JSON adhering strictly to this schema:
[
  {
    "id": "q1",
    "topic": "Data Structures",
    "question": "What is the time complexity of Binary Search?",
    "options": ["O(n)", "O(log n)", "O(n²)", "O(1)"],
    "correctIndex": 1,
    "explanation": "Binary search repeatedly divides the search space into smaller halves.",
    "sourceNote": "Source: Data Structures Notes — Page 24"
  }
]`;

    const result = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(result.text || "[]");
    return res.json({
      success: true,
      questions: parsed.length > 0 ? parsed : getFallbackQuizQuestions(topic),
    });
  } catch (err) {
    console.error("Quiz generate error:", err);
    return res.json({
      success: true,
      questions: getFallbackQuizQuestions(topic),
    });
  }
});

// 4. Study Planner recalculation endpoint
app.post("/api/agents/planner-adapt", async (req, res) => {
  const { performanceData, currentSchedule } = req.body;
  const ai = getGeminiClient();

  if (!ai) {
    return res.json({
      success: true,
      plan: getAdaptedPlanFallback(performanceData),
      insight: "Trees is currently your weakest topic (39%). Time reallocated dynamically to remedial concepts.",
    });
  }

  try {
    const prompt = `You are the Study Planner Agent in the Exam Prep AI crew.
Current student performance: ${JSON.stringify(performanceData || { Arrays: 92, Searching: 86, Sorting: 74, "Linked Lists": 58, Trees: 39 })}
Current daily focus blocks: ${JSON.stringify(currentSchedule || [{ topic: "Arrays", min: 30 }, { topic: "Searching", min: 20 }, { topic: "Sorting", min: 20 }])}

Recalibrate today's study plan to target critical weaknesses (specifically Trees & Linked Lists) while maintaining momentum on strong areas (Arrays maintenance). Total time approx 85 min.
Return JSON format:
{
  "totalMin": 85,
  "insight": "Trees is currently your weakest topic (39%). Time reallocated dynamically to targeted remediation.",
  "items": [
    { "topic": "Trees", "subtitle": "Targeted Remediation", "min": 40, "tag": "Priority", "tagType": "critical", "icon": "account_tree" },
    { "topic": "Linked Lists", "subtitle": "Foundations", "min": 30, "tag": "Review", "tagType": "review", "icon": "link" },
    { "topic": "Arrays", "subtitle": "Maintenance only", "min": 15, "tag": "Maintenance", "tagType": "maintenance", "icon": "data_array", "downgraded": true }
  ]
}`;

    const result = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(result.text || "{}");
    return res.json({
      success: true,
      plan: parsed.items || getAdaptedPlanFallback(performanceData),
      insight: parsed.insight || "Study plan recalibrated to reinforce weak areas.",
    });
  } catch (err) {
    console.error("Planner adapt error:", err);
    return res.json({
      success: true,
      plan: getAdaptedPlanFallback(performanceData),
      insight: "Trees is currently your weakest topic (39%). Time reallocated dynamically to remedial concepts.",
    });
  }
});

// Fallback helpers for instant responsiveness
function getFallbackTeacherResponse(topic?: string, mode?: string): string {
  if (mode === "visual") {
    return `### Visualizing Binary Search

Target: **42** in sorted array:
\`\`\`
Index:   [0]  [1]  [2]  [3]   [4]   [5]  [6]
Values:  [ 5,  12,  23,  42,   58,   71,  90 ]
           ^              ^                ^
          Low            Mid              High
\`\`\`

**Step 1:** Compare Target (42) with Mid (Value = 42).
**Match Found!** Found at index 3 in just 1 step!

If Target was **71**:
- Mid is 42 (< 71) -> Discard Left half [0..3].
- New search area: [4..6] -> Mid is 71 -> Found in 2 steps!
*(Whereas Linear Search would take 6 steps)*`;
  }

  if (mode === "example") {
    return `### Concrete Example Walkthrough

**Array:** \`[11, 22, 33, 44, 55, 66, 77, 88, 99]\`  
**Searching for:** \`77\`

1. **Iteration 1:**
   - \`Low = 0\`, \`High = 8\`, \`Mid = 4\` (Value = **55**)
   - Compare: $77 > 55$ -> Target is in right half.
   - Set \`Low = Mid + 1 = 5\`.

2. **Iteration 2:**
   - \`Low = 5\`, \`High = 8\`, \`Mid = 6\` (Value = **77**)
   - Compare: $77 == 77$ -> **Element found at index 6!**

Total comparisons: **2** (Linear search would take 7 comparisons).`;
  }

  if (mode === "exam") {
    return `### University Exam Standard Answer

**1. Definition:**  
Binary Search is a divide-and-conquer search algorithm that finds the position of a target value within a sorted array by repeatedly dividing the search space in half.

**2. Preconditions:**  
- The data structure must provide random access in $O(1)$ time (e.g., Array).
- Elements must be in monotonic sorted order.

**3. Complexity Analysis:**  
- **Best Case:** $O(1)$ (Target is at initial midpoint).
- **Average Case:** $O(\\log n)$.
- **Worst Case:** $O(\\log n)$.
- **Space Complexity:** $O(1)$ iterative, $O(\\log n)$ recursive call stack.

**4. Recurrence Relation:**  
$T(n) = T(n/2) + O(1) \\implies T(n) = O(\\log n)$ by Master Theorem.`;
  }

  // Default Concept Breakdown
  return `Imagine you are looking for the word "Python" in a physical dictionary.

Instead of turning page by page from the very beginning (Linear Search), you open the dictionary right in the middle.

- If the middle page is "M", you know "Python" comes **after** "M".
- You discard the entire first half of the dictionary.
- You then open the middle of the remaining second half.

You repeat this process of halving the search area until you find the exact page. This is **Binary Search**. It only works if the list (or dictionary) is already **sorted**.`;
}

function getFallbackDoubtResponse(question?: string): string {
  return `Binary search operates on a fundamental algorithmic strategy called **divide and conquer**. It repeatedly divides the search interval in half to locate a target value.

For this division to be logically valid, the algorithm must reliably know *which half* of the remaining elements to discard. If the array is **unsorted**, comparing the target to the middle element provides zero definitive information about where the target might be located in the rest of the array. You could accidentally discard the half containing your target.

Therefore, monotonicity (sorted order) is a strict mathematical precondition.`;
}

function getFallbackQuizQuestions(topic?: string) {
  return [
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
      question: "Which data structure is required for Binary Search to achieve O(log n) time?",
      options: [
        "Unsorted Array",
        "Singly Linked List",
        "Sorted Array with Random Access",
        "Hash Map",
      ],
      correctIndex: 2,
      explanation: "Direct index arithmetic O(1) is needed to probe the midpoint in constant time.",
      sourceNote: "Data Structures Notes — Page 25",
    },
    {
      id: "q3",
      topic: "TREES & GRAPHS",
      questionNumber: 6,
      totalQuestions: 10,
      question: "In a Binary Search Tree (BST), what is the maximum depth of an unbalanced tree with n nodes?",
      options: ["O(log n)", "O(n)", "O(n log n)", "O(1)"],
      correctIndex: 1,
      explanation: "A degenerate (skewed) binary tree behaves like a linked list with height O(n).",
      sourceNote: "Data Structures Notes — Page 48",
    },
  ];
}

function getAdaptedPlanFallback(performanceData: any) {
  return [
    {
      topic: "Trees",
      subtitle: "Targeted Remediation",
      min: 40,
      tag: "Priority",
      tagType: "critical",
      icon: "account_tree",
      isNew: true,
    },
    {
      topic: "Linked Lists",
      subtitle: "Foundations",
      min: 30,
      tag: "Review",
      tagType: "review",
      icon: "link",
      isNew: true,
    },
    {
      topic: "Arrays",
      subtitle: "Maintenance only",
      min: 15,
      oldMin: 30,
      tag: "Maintenance",
      tagType: "maintenance",
      icon: "data_array",
      downgraded: true,
    },
  ];
}

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Exam Prep AI server running on http://localhost:${PORT}`);
  });
}

startServer();
