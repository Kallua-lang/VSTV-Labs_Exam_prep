import React, { useState } from "react";
import { TOPIC_MASTERY_LIST } from "../data/mockData";
import { TopicMastery } from "../types";

interface ProgressTrackerViewProps {
  onPracticeTopic: (topic: string) => void;
  onNavigateToPlanner?: () => void;
}

export const ProgressTrackerView: React.FC<ProgressTrackerViewProps> = ({
  onPracticeTopic,
  onNavigateToPlanner,
}) => {
  const [masteryList, setMasteryList] = useState<TopicMastery[]>(TOPIC_MASTERY_LIST);
  const [overallMastery, setOverallMastery] = useState(72);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleSimulateImprovement = () => {
    setIsUpdating(true);
    setTimeout(() => {
      setMasteryList((prev) =>
        prev.map((item) =>
          item.name === "Trees"
            ? { ...item, percentage: 65, status: "REVIEW", isCritical: false }
            : item
        )
      );
      setOverallMastery(77);
      setIsUpdating(false);
    }, 800);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      {/* Heading */}
      <div>
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37] block mb-1">Performance Analytics</span>
        <h1 className="font-serif-title text-3xl sm:text-4xl font-bold text-white mb-2 tracking-tight flex items-center gap-3">
          <span className="material-symbols-outlined text-[#D4AF37] icon-filled text-3xl sm:text-4xl">
            trending_up
          </span>
          <span>Progress Tracker</span>
        </h1>
        <p className="text-sm sm:text-base text-white/65 max-w-3xl leading-relaxed font-light">
          Monitor your mastery across all computer science topics. We identify your weak points so
          you can focus your efforts where they matter most.
        </p>
      </div>

      {/* Bento Grid: Overall Mastery + AI Insight */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Overall Mastery Bento Box */}
        <div className="md:col-span-4 artistic-card rounded-2xl border border-white/10 p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden shadow-2xl">
          <div className="h-1 w-full bg-[#D4AF37] absolute top-0 left-0" />
          <div>
            <h2 className="font-serif-title font-bold text-lg text-white mb-1">
              Overall Mastery
            </h2>
            <p className="text-xs text-white/50 mb-6 font-light">
              Based on quiz performance and completed modules.
            </p>
          </div>

          <div className="flex items-end gap-3 mt-auto">
            <span className="font-serif-title text-5xl sm:text-6xl font-bold text-white tracking-tight">
              {overallMastery}
              <span className="text-2xl text-[#D4AF37] font-mono font-light ml-1">%</span>
            </span>
            <div className="flex-1 pb-3">
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#D4AF37] rounded-full transition-all duration-700"
                  style={{ width: `${overallMastery}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* AI Insight Box */}
        <div className="md:col-span-8 artistic-card rounded-2xl border border-white/10 p-6 sm:p-7 relative overflow-hidden shadow-2xl flex flex-col justify-between">
          <div className="h-1 w-full bg-rose-500 absolute top-0 left-0" />

          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-2xl bg-white/5 text-[#D4AF37] flex items-center justify-center shrink-0 border border-[#D4AF37]/30">
              <span className="material-symbols-outlined icon-filled text-2xl">
                psychology_alt
              </span>
            </div>

            <div className="space-y-3 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40 px-2.5 py-0.5 rounded-full uppercase tracking-widest">
                  Priority Action
                </span>
                <h3 className="font-serif-title font-bold text-base text-white">
                  AI Insight
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-light">
                <strong className="text-rose-400 font-semibold">
                  Trees is currently your weakest topic.
                </strong>{" "}
                Your recent quiz performance indicates that additional practice is recommended to
                improve your fundamental understanding before moving to advanced algorithms.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => onPracticeTopic("Trees")}
                  className="px-6 py-2.5 bg-white hover:bg-[#D4AF37] text-black rounded-full text-xs font-bold uppercase tracking-wider shadow-lg transition-transform active:scale-95 flex items-center gap-2"
                >
                  <span>Practice Trees</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>

                {onNavigateToPlanner && (
                  <button
                    onClick={onNavigateToPlanner}
                    className="px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-full text-xs font-bold uppercase tracking-wider border border-white/20 transition-colors flex items-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-sm text-[#D4AF37]">
                      auto_schedule
                    </span>
                    <span>Rebalance Study Plan</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Topic Breakdown List */}
      <div className="artistic-card rounded-2xl border border-white/10 p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-serif-title font-bold text-xl text-white">Topic Breakdown</h3>
          <button
            onClick={handleSimulateImprovement}
            disabled={isUpdating}
            className="text-xs font-bold uppercase tracking-wider text-[#D4AF37] hover:underline flex items-center gap-1"
          >
            {isUpdating ? (
              <span className="material-symbols-outlined text-sm animate-spin">sync</span>
            ) : (
              <span className="material-symbols-outlined text-sm">refresh</span>
            )}
            Simulate Quiz Update
          </button>
        </div>

        <div className="space-y-5">
          {masteryList.map((topic, idx) => (
            <div
              key={idx}
              className={`transition-all ${
                topic.isCritical
                  ? "bg-rose-500/10 -mx-4 px-4 py-4 rounded-xl border border-rose-500/30"
                  : ""
              }`}
            >
              <div className="flex justify-between items-center mb-2 text-xs sm:text-sm font-medium">
                <span
                  className={`flex items-center gap-2 font-semibold ${
                    topic.isCritical ? "text-rose-300" : "text-white"
                  }`}
                >
                  {topic.name}
                  {topic.status === "MASTERED" && (
                    <span className="text-[10px] font-mono bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30 px-2 py-0.5 rounded-full uppercase tracking-wider">
                      Mastered
                    </span>
                  )}
                  {topic.status === "REVIEW" && (
                    <span className="text-[10px] font-mono bg-white/10 text-white/70 px-2 py-0.5 rounded-full uppercase tracking-wider">
                      Review
                    </span>
                  )}
                  {topic.status === "CRITICAL" && (
                    <span className="text-[10px] font-mono bg-rose-500/20 text-rose-300 border border-rose-500/40 px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">
                      Critical
                    </span>
                  )}
                </span>
                <span
                  className={`font-mono font-semibold ${
                    topic.isCritical ? "text-rose-400" : "text-[#D4AF37]"
                  }`}
                >
                  {topic.percentage}%
                </span>
              </div>

              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    topic.isCritical
                      ? "bg-rose-500 relative overflow-hidden"
                      : topic.percentage >= 80
                      ? "bg-[#D4AF37]"
                      : "bg-[#D4AF37]/60"
                  }`}
                  style={{ width: `${topic.percentage}%` }}
                >
                  {topic.isCritical && (
                    <div className="absolute inset-0 bg-white/30 animate-pulse" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
