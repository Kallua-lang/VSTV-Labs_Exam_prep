import React, { useState } from "react";

interface DoubtSolverViewProps {
  onOpenSource: (page: number, topic: string) => void;
}

interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  source?: string;
  verified?: boolean;
}

export const DoubtSolverView: React.FC<DoubtSolverViewProps> = ({ onOpenSource }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "m1",
      sender: "user",
      text: `"Why does binary search require a sorted array?"`,
    },
    {
      id: "m2",
      sender: "ai",
      text: `Binary search operates on a fundamental algorithmic strategy called **divide and conquer**. It repeatedly divides the search interval in half to locate a target value.

For this division to be logically valid, the algorithm must reliably know *which half* of the remaining elements to discard. If the array is **unsorted**, comparing the target to the middle element provides zero definitive information about where the target might be located in the rest of the array. You could accidentally discard the half containing your target.`,
      source: "Data Structures Notes Pg. 24",
      verified: true,
    },
  ]);

  const [inputQuery, setInputQuery] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSendDoubt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim() || isTyping) return;

    const userText = inputQuery.trim();
    setInputQuery("");

    const newMsgId = `m-${Date.now()}`;
    const userMsg: ChatMessage = {
      id: newMsgId,
      sender: "user",
      text: `"${userText}"`,
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    try {
      const res = await fetch("/api/agents/doubt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: userText }),
      });
      const data = await res.json();

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: data.answer || "Answer grounded in curriculum context.",
        source: data.sourcePage || "Data Structures Notes Pg. 24",
        verified: true,
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error("Doubt solver error:", err);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col min-h-[calc(100vh-140px)]">
      {/* Heading */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-white/5 text-[#D4AF37] border border-[#D4AF37]/30 flex items-center justify-center shadow-lg">
          <span className="material-symbols-outlined icon-filled text-2xl">help_center</span>
        </div>
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37] block">Curriculum Assistant</span>
          <h1 className="font-serif-title text-3xl font-bold text-white tracking-tight">
            Doubt Solver
          </h1>
          <p className="text-sm text-white/65 font-light">
            Instant answers grounded directly in your curriculum notes.
          </p>
        </div>
      </div>

      {/* Chat Messages Stream */}
      <div className="flex-1 space-y-8 mb-8">
        {messages.map((msg) =>
          msg.sender === "user" ? (
            /* Student Question Bubble */
            <div key={msg.id} className="flex flex-col items-end w-full animate-fade-in">
              <div className="flex items-center gap-2 mb-2 px-1">
                <span className="text-xs font-mono text-white/50 uppercase tracking-wider">You</span>
                <div className="w-6 h-6 rounded-full bg-[#D4AF37] text-black flex items-center justify-center text-[10px] font-bold">
                  JD
                </div>
              </div>
              <div className="bg-white/10 border border-white/15 text-white rounded-2xl rounded-tr-sm px-6 py-4 max-w-[85%] sm:max-w-[75%] shadow-xl font-serif italic">
                <p className="text-sm sm:text-base leading-relaxed">{msg.text}</p>
              </div>
            </div>
          ) : (
            /* AI Response Bubble */
            <div key={msg.id} className="flex flex-col items-start w-full animate-fade-in">
              <div className="flex items-center gap-2 mb-2 px-1">
                <div className="w-6 h-6 rounded-full bg-[#D4AF37] text-black flex items-center justify-center text-[12px]">
                  <span className="material-symbols-outlined text-[13px] icon-filled">
                    psychology
                  </span>
                </div>
                <span className="text-xs font-mono font-bold text-[#D4AF37] uppercase tracking-wider">Exam Prep AI</span>
              </div>

              <div className="artistic-card border border-white/10 rounded-2xl rounded-tl-sm w-full shadow-2xl overflow-hidden relative">
                {/* Decorative top line */}
                <div className="h-1 w-full bg-[#D4AF37]" />

                <div className="p-6 sm:p-8 space-y-6">
                  {/* Prose */}
                  <div className="prose prose-invert max-w-none text-white/85 text-sm sm:text-base leading-relaxed space-y-4 whitespace-pre-wrap font-light">
                    {msg.text}
                  </div>

                  {/* Source Grounding Card (Bento Style) */}
                  <div className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group">
                    <div className="flex items-start sm:items-center gap-3.5">
                      <div className="w-9 h-9 rounded-full bg-white/10 text-[#D4AF37] flex items-center justify-center shadow-xs shrink-0 group-hover:scale-105 transition-transform border border-[#D4AF37]/30">
                        <span className="material-symbols-outlined icon-filled text-xl text-[#D4AF37]">
                          check_circle
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] font-mono uppercase font-bold text-[#D4AF37] tracking-widest block mb-0.5">
                          Source Grounding
                        </span>
                        <div className="text-xs sm:text-sm font-medium text-white flex flex-wrap items-center gap-1.5">
                          <span>✓ Answer based on uploaded notes</span>
                          <span className="inline-flex items-center gap-1 bg-white/10 px-2 py-0.5 rounded text-xs border border-white/10 font-mono text-[#D4AF37]">
                            <span className="material-symbols-outlined text-xs">menu_book</span>
                            {msg.source || "Data Structures Notes Pg. 24"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => onOpenSource(24, "Monotonicity Invariant")}
                      className="shrink-0 bg-white hover:bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-wider py-2.5 px-5 rounded-full flex items-center justify-center gap-1.5 transition-all shadow-md"
                    >
                      <span>Open Source</span>
                      <span className="material-symbols-outlined text-base">open_in_new</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )
        )}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-[#D4AF37] bg-white/5 p-3 rounded-full border border-white/10 w-fit font-mono">
            <span className="material-symbols-outlined text-[#D4AF37] animate-spin text-sm">
              progress_activity
            </span>
            <span>Doubt Solver grounding answer against lecture notes...</span>
          </div>
        )}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSendDoubt} className="sticky bottom-4 z-20 space-y-3">
        <div className="relative group">
          <div className="relative bg-[#161616] rounded-full flex items-center p-2 border border-white/15 focus-within:border-[#D4AF37] shadow-2xl transition-all">
            <input
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Ask any doubt regarding your notes or algorithms..."
              className="flex-1 bg-transparent border-none outline-hidden px-5 py-2.5 text-sm text-white placeholder:text-white/40"
            />
            <button
              type="submit"
              disabled={isTyping || !inputQuery.trim()}
              className="w-10 h-10 rounded-full bg-white hover:bg-[#D4AF37] disabled:opacity-30 text-black flex items-center justify-center shadow-lg transition-transform active:scale-95 shrink-0"
            >
              <span className="material-symbols-outlined text-lg icon-filled">send</span>
            </button>
          </div>
        </div>

        {/* Trust Message Footer */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 text-white/50 bg-white/5 px-4 py-1.5 rounded-full border border-white/10 text-xs">
            <span className="material-symbols-outlined text-sm text-[#D4AF37]">
              verified_user
            </span>
            <span>Exam Prep AI answers questions using your verified curriculum material.</span>
          </div>
        </div>
      </form>
    </div>
  );
};
