import React, { useState } from "react";
import confetti from "canvas-confetti";
import { INITIAL_STUDY_PLAN, ADAPTED_STUDY_PLAN } from "../data/mockData";
import { StudyPlanItem } from "../types";

interface StudyPlannerViewProps {
  onNavigateToQuiz?: () => void;
}

export const StudyPlannerView: React.FC<StudyPlannerViewProps> = ({ onNavigateToQuiz }) => {
  const [isAdapted, setIsAdapted] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [planItems, setPlanItems] = useState<StudyPlanItem[]>(INITIAL_STUDY_PLAN);
  const [totalMin, setTotalMin] = useState(70);

  const handleInjectData = async () => {
    setIsSimulating(true);
    setStatusMessage("Agent processing new vectors & quiz scores...");

    try {
      const res = await fetch("/api/agents/planner-adapt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          performanceData: { Arrays: 92, Searching: 86, Sorting: 74, "Linked Lists": 58, Trees: 39 },
        }),
      });
      const data = await res.json();

      setTimeout(() => {
        setStatusMessage("Plan Updated: Priority remediation assigned to Trees & Linked Lists");
        setIsAdapted(true);
        if (data.plan && data.plan.length > 0) {
          setPlanItems(data.plan);
        } else {
          setPlanItems(ADAPTED_STUDY_PLAN);
        }
        setTotalMin(85);
        setIsSimulating(false);

        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 },
        });
      }, 1200);
    } catch (err) {
      console.error("Planner adapt error:", err);
      setTimeout(() => {
        setIsAdapted(true);
        setPlanItems(ADAPTED_STUDY_PLAN);
        setTotalMin(85);
        setIsSimulating(false);
      }, 1000);
    }
  };

  const handleReset = () => {
    setIsAdapted(false);
    setStatusMessage(null);
    setPlanItems(INITIAL_STUDY_PLAN);
    setTotalMin(70);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      {/* Header */}
      <div className="text-center sm:text-left space-y-4">
        <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 text-[#D4AF37] px-4 py-1.5 rounded-full text-xs font-mono font-bold border border-[#D4AF37]/30 uppercase tracking-widest">
          <span className="material-symbols-outlined text-sm icon-filled">auto_awesome</span>
          STUDY PLANNER AGENT
        </div>

        <h1 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
          Your Study Plan Changes With You.
        </h1>

        <p className="text-base sm:text-lg text-white/65 max-w-3xl leading-relaxed font-light">
          The study plan is continuously adapted based on learning performance, dynamically
          reallocating time to weak areas while maintaining momentum on strong ones.
        </p>
      </div>

      {/* Interactive Demo Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Simulation Trigger / Action Card */}
        <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
          <div className="artistic-card rounded-2xl p-6 sm:p-7 relative overflow-hidden shadow-2xl">
            <div className="h-1 w-full bg-[#D4AF37] absolute top-0 left-0" />

            <h3 className="font-serif-title font-bold text-xl text-white mb-2">
              Simulate Performance Data
            </h3>
            <p className="text-xs sm:text-sm text-white/65 mb-6 leading-relaxed font-light">
              Trigger an AI reassessment based on recent quiz scores (e.g. Trees at 39%).
            </p>

            {!isAdapted ? (
              <button
                onClick={handleInjectData}
                disabled={isSimulating}
                className="w-full flex items-center justify-center gap-2 bg-white hover:bg-[#D4AF37] text-black font-bold uppercase tracking-wider text-xs px-6 py-3.5 rounded-full shadow-lg transition-all active:scale-98"
              >
                <span
                  className={`material-symbols-outlined text-lg ${
                    isSimulating ? "animate-spin" : ""
                  }`}
                >
                  sync
                </span>
                <span>
                  {isSimulating ? "Recalibrating Vectors..." : "Inject New Data & Adapt Plan"}
                </span>
              </button>
            ) : (
              <div className="space-y-3">
                <div className="p-3.5 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-xl text-xs text-white flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-[#D4AF37] text-sm icon-filled mt-0.5">
                    check_circle
                  </span>
                  <span>
                    <strong className="text-[#D4AF37]">Plan Adapted:</strong> Schedule reallocated +40m to Trees and +30m to Linked Lists.
                  </span>
                </div>

                <button
                  onClick={handleReset}
                  className="w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-wider text-xs px-4 py-3 rounded-full border border-white/20 transition-all"
                >
                  <span className="material-symbols-outlined text-base">refresh</span>
                  <span>Reset Study Plan Demo</span>
                </button>
              </div>
            )}

            {statusMessage && (
              <div className="mt-4 flex items-center gap-2 text-xs text-[#D4AF37] font-mono">
                <span className="material-symbols-outlined text-sm">
                  info
                </span>
                <span>{statusMessage}</span>
              </div>
            )}
          </div>

          {/* Quick Info Chip */}
          <div className="p-4 bg-white/5 border border-white/10 rounded-xl text-xs text-white/60 flex items-center gap-3">
            <span className="material-symbols-outlined text-[#D4AF37]">tune</span>
            <span>
              Study blocks automatically adjust after every quiz and teacher review session.
            </span>
          </div>
        </div>

        {/* Right Side: The Visual Schedule */}
        <div className="lg:col-span-7 order-1 lg:order-2">
          <div className="bg-[#121212] rounded-2xl p-6 sm:p-8 border border-white/10 space-y-6 shadow-2xl">
            {/* Header */}
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <h4 className="font-serif-title font-bold text-base sm:text-lg text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-[#D4AF37] icon-filled">
                  calendar_today
                </span>
                <span>Today's Focus</span>
              </h4>
              <span className="text-xs font-mono font-bold text-[#D4AF37] bg-white/5 border border-[#D4AF37]/30 px-3 py-1 rounded-full">
                Total: {totalMin} min
              </span>
            </div>

            {/* Plan Items List */}
            <div className="space-y-3">
              {planItems.map((item, idx) => {
                const isPriority = item.tag === "Priority" || item.tagType === "critical";

                return (
                  <div
                    key={idx}
                    className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-500 ${
                      isPriority
                        ? "bg-[#D4AF37]/10 border-[#D4AF37] shadow-lg"
                        : item.downgraded
                        ? "bg-white/5 border-white/5 opacity-50"
                        : "bg-white/5 border-white/10 hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono ${
                          isPriority
                            ? "bg-[#D4AF37] text-black font-bold"
                            : item.downgraded
                            ? "bg-white/5 text-white/30"
                            : "bg-white/10 text-white"
                        }`}
                      >
                        <span className="material-symbols-outlined text-lg">
                          {item.icon || "topic"}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-serif-title font-semibold text-sm sm:text-base ${
                              item.downgraded
                                ? "line-through text-white/40"
                                : "text-white"
                            }`}
                          >
                            {item.topic}
                          </span>
                          {item.tag && (
                            <span
                              className={`text-[10px] font-mono px-2 py-0.5 rounded-full uppercase font-bold ${
                                isPriority
                                  ? "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                                  : item.tag === "Review"
                                  ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                                  : "bg-white/10 text-white/70"
                              }`}
                            >
                              {item.tag}
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-white/50">{item.subtitle}</div>
                      </div>
                    </div>

                    <div
                      className={`font-mono text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-lg text-right w-24 ${
                        isPriority
                          ? "bg-[#D4AF37] text-black font-bold"
                          : item.downgraded
                          ? "bg-white/5 text-white/40"
                          : "bg-white/10 text-white"
                      }`}
                    >
                      {item.downgraded && item.oldMin ? (
                        <div className="flex flex-col text-[11px]">
                          <span className="line-through text-white/40">{item.oldMin} min</span>
                          <span>{item.min} min</span>
                        </div>
                      ) : (
                        `${item.min} min`
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Link to Quiz */}
            {onNavigateToQuiz && (
              <div className="pt-2 text-right">
                <button
                  onClick={onNavigateToQuiz}
                  className="text-xs font-bold uppercase tracking-wider text-[#D4AF37] hover:underline inline-flex items-center gap-1"
                >
                  <span>Start Practice for Today's Focus</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
