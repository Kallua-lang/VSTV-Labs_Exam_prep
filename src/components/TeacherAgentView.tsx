import React, { useState } from "react";

interface TeacherAgentViewProps {
  onOpenSource: (page: number, topic: string) => void;
}

export const TeacherAgentView: React.FC<TeacherAgentViewProps> = ({ onOpenSource }) => {
  const [currentTopic, setCurrentTopic] = useState("Binary Search");
  const [currentMode, setCurrentMode] = useState<"breakdown" | "visual" | "example" | "exam">("breakdown");
  const [inputQuery, setInputQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [customResponse, setCustomResponse] = useState<string | null>(null);

  const handleModeSwitch = async (mode: "breakdown" | "visual" | "example" | "exam") => {
    setCurrentMode(mode);
    setIsLoading(true);
    try {
      const res = await fetch("/api/agents/teacher", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: currentTopic,
          mode: mode,
        }),
      });
      const data = await res.json();
      if (data.response) {
        setCustomResponse(data.response);
      }
    } catch (err) {
      console.error("Teacher fetch error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendQuery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim() || isLoading) return;

    const query = inputQuery.trim();
    setInputQuery("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/agents/teacher", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: currentTopic,
          customPrompt: query,
          mode: currentMode,
        }),
      });
      const data = await res.json();
      if (data.response) {
        setCustomResponse(data.response);
      }
    } catch (err) {
      console.error("Teacher query error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <div>
        <span className="text-xs font-mono uppercase tracking-widest text-[#D4AF37]">Concept Dissector</span>
        <h1 className="font-serif-title text-3xl sm:text-4xl font-bold text-white mb-2 tracking-tight">
          Teacher Agent
        </h1>
        <p className="text-base sm:text-lg text-white/65 font-light">
          Complex concept → Simple, grounded explanation.
        </p>
      </div>

      {/* Demo Interaction Area */}
      <div className="space-y-6">
        {/* Student Request Bubble */}
        <div className="flex justify-end">
          <div className="bg-white/10 rounded-2xl rounded-tr-sm p-4 sm:p-5 max-w-[85%] sm:max-w-[70%] border border-white/15 shadow-lg">
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37] mb-1">
              Topic: {currentTopic}
            </div>
            <p className="text-sm sm:text-base text-white font-serif italic leading-relaxed">
              "Explain binary search in simple terms."
            </p>
          </div>
        </div>

        {/* AI Response Card */}
        <div className="artistic-card rounded-2xl border border-white/10 shadow-2xl overflow-hidden transition-all">
          {/* Agent Header Top Accent Line */}
          <div className="h-1 w-full bg-[#D4AF37]" />

          <div className="p-6 sm:p-8 space-y-6">
            {/* Agent Identity */}
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-white/5 text-[#D4AF37] flex items-center justify-center border border-[#D4AF37]/30 shadow-xs">
                <span className="material-symbols-outlined icon-filled text-2xl">psychology</span>
              </div>
              <div>
                <h3 className="font-serif-title font-bold text-base sm:text-lg text-white">
                  Teacher Agent
                </h3>
                <span className="text-[10px] font-mono font-bold text-[#D4AF37] uppercase tracking-widest">
                  {currentMode === "breakdown"
                    ? "Concept Breakdown"
                    : currentMode === "visual"
                    ? "Visual Mapping"
                    : currentMode === "example"
                    ? "Concrete Example"
                    : "Exam Ready Answer"}
                </span>
              </div>
            </div>

            {/* Content Body */}
            {isLoading ? (
              <div className="py-12 flex flex-col items-center justify-center text-white/60 gap-3">
                <span className="material-symbols-outlined text-3xl text-[#D4AF37] animate-spin">
                  progress_activity
                </span>
                <p className="text-xs font-mono uppercase tracking-wider text-[#D4AF37]">Teacher Agent synthesizing explanation...</p>
              </div>
            ) : customResponse ? (
              <div className="prose prose-invert max-w-none text-white/90 font-light text-sm sm:text-base leading-relaxed whitespace-pre-wrap">
                {customResponse}
              </div>
            ) : (
              <div className="text-white/85 text-sm sm:text-base leading-relaxed space-y-4 font-light">
                <p>
                  Imagine you are looking for the word <strong className="text-white font-semibold">"Python"</strong> in a physical dictionary.
                </p>
                <p>
                  Instead of turning page by page from the very beginning (Linear Search), you open the dictionary right in the middle.
                </p>
                <ul className="list-disc pl-5 space-y-2 text-white/80">
                  <li>
                    If the middle page is "M", you know "Python" comes <strong className="text-[#D4AF37] font-medium">after</strong> "M".
                  </li>
                  <li>You discard the entire first half of the dictionary.</li>
                  <li>You then open the middle of the remaining second half.</li>
                </ul>
                <p>
                  You repeat this process of halving the search area until you find the exact page. This is{" "}
                  <strong className="text-[#D4AF37] font-serif font-semibold">Binary Search</strong>. It only works if the list (or dictionary) is already{" "}
                  <strong className="text-white font-medium">sorted</strong>.
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              <button
                onClick={() => handleModeSwitch("visual")}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs font-bold uppercase tracking-wider transition-all ${
                  currentMode === "visual"
                    ? "bg-[#D4AF37] text-black border-[#D4AF37] shadow-lg"
                    : "bg-white/5 text-white/80 border-white/10 hover:border-[#D4AF37]/50 hover:text-white"
                }`}
              >
                <span className="material-symbols-outlined text-base">visibility</span>
                Explain visually
              </button>

              <button
                onClick={() => handleModeSwitch("example")}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs font-bold uppercase tracking-wider transition-all ${
                  currentMode === "example"
                    ? "bg-[#D4AF37] text-black border-[#D4AF37] shadow-lg"
                    : "bg-white/5 text-white/80 border-white/10 hover:border-[#D4AF37]/50 hover:text-white"
                }`}
              >
                <span className="material-symbols-outlined text-base">code</span>
                Give an example
              </button>

              <button
                onClick={() => handleModeSwitch("exam")}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs font-bold uppercase tracking-wider transition-all ${
                  currentMode === "exam"
                    ? "bg-[#D4AF37] text-black border-[#D4AF37] shadow-lg"
                    : "bg-white/5 text-white/80 border-white/10 hover:border-[#D4AF37]/50 hover:text-white"
                }`}
              >
                <span className="material-symbols-outlined text-base">assignment</span>
                Give an exam answer
              </button>

              <button
                onClick={() => {
                  const input = document.getElementById("teacher-input");
                  input?.focus();
                }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/10 bg-white/5 text-white/80 hover:border-[#D4AF37]/50 hover:text-white text-xs font-bold uppercase tracking-wider transition-all"
              >
                <span className="material-symbols-outlined text-base">chat_bubble</span>
                Ask a follow-up
              </button>
            </div>

            {/* Source Verification Footer */}
            <div className="bg-white/5 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border border-white/10">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#D4AF37] icon-filled text-xl">
                  check_circle
                </span>
                <div>
                  <div className="text-xs sm:text-sm font-semibold text-white">
                    Grounded in uploaded study material
                  </div>
                  <div className="font-mono text-xs text-[#D4AF37]/80 mt-0.5">
                    Source: Data Structures Notes — Page 24
                  </div>
                </div>
              </div>
              <button
                onClick={() => onOpenSource(24, "Binary Search")}
                className="text-[#D4AF37] text-xs sm:text-sm font-bold uppercase tracking-wider hover:underline flex items-center gap-1 self-end sm:self-center"
              >
                View Source →
              </button>
            </div>
          </div>
        </div>

        {/* Input Area */}
        <form onSubmit={handleSendQuery} className="relative group">
          <div className="relative bg-[#161616] rounded-full flex items-center p-2 border border-white/15 focus-within:border-[#D4AF37] shadow-xl transition-all">
            <input
              id="teacher-input"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Ask another question about this concept..."
              className="flex-1 bg-transparent border-none outline-hidden px-5 py-2.5 text-sm text-white placeholder:text-white/40"
            />
            <button
              type="submit"
              disabled={isLoading || !inputQuery.trim()}
              className="w-10 h-10 rounded-full bg-white hover:bg-[#D4AF37] disabled:opacity-30 text-black flex items-center justify-center shadow-lg transition-transform active:scale-95 shrink-0"
            >
              <span className="material-symbols-outlined text-lg icon-filled">send</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
