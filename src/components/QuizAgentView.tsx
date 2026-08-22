import React, { useState } from "react";
import confetti from "canvas-confetti";
import { INITIAL_QUIZ_QUESTIONS } from "../data/mockData";
import { QuizQuestion } from "../types";

interface QuizAgentViewProps {
  onOpenSource: (page: number, topic: string) => void;
  onNavigateToTracker?: () => void;
}

export const QuizAgentView: React.FC<QuizAgentViewProps> = ({
  onOpenSource,
  onNavigateToTracker,
}) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>(INITIAL_QUIZ_QUESTIONS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(1); // Default to Option 2 (O(log n)) for exact initial state
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(true); // Default to submitted state matching design
  const [score, setScore] = useState<number>(1);
  const [showSummary, setShowSummary] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const currentQ = questions[currentIndex] || questions[0];
  const isCorrect = selectedOption === currentQ.correctIndex;
  const progressPercent = Math.round(((currentIndex + 1) / questions.length) * 100);

  const handleSelectOption = (idx: number) => {
    if (hasSubmitted) return;
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null) return;
    setHasSubmitted(true);
    if (selectedOption === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.6 },
      });
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setHasSubmitted(false);
    } else {
      setShowSummary(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.5 },
      });
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(1);
    setHasSubmitted(true);
    setScore(1);
    setShowSummary(false);
  };

  const handleGenerateAdaptive = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch("/api/agents/quiz-generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: "Trees and Binary Search (Weak Topic Drill)",
          difficulty: "adaptive",
        }),
      });
      const data = await res.json();
      if (data.questions && data.questions.length > 0) {
        setQuestions(data.questions);
        setCurrentIndex(0);
        setSelectedOption(null);
        setHasSubmitted(false);
        setScore(0);
        setShowSummary(false);
      }
    } catch (err) {
      console.error("Generate quiz error:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      {/* Page Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/5 text-[#D4AF37] border border-[#D4AF37]/30 shadow-lg">
          <span className="material-symbols-outlined icon-filled text-3xl">quiz</span>
        </div>
        <h1 className="font-serif-title text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Quiz Agent
        </h1>
        <p className="text-sm sm:text-base text-white/65 max-w-lg mx-auto font-light">
          Personalized practice generated directly from your uploaded material.
        </p>
      </div>

      {!showSummary ? (
        /* Quiz Card Workspace */
        <div className="artistic-card rounded-2xl border border-white/10 shadow-2xl border-t-2 border-t-[#D4AF37] overflow-hidden relative">
          {/* Progress Header */}
          <div className="px-6 py-4 border-b border-white/10 bg-white/5 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono font-bold text-[#D4AF37] uppercase tracking-widest block">
                {currentQ.topic}
              </span>
              <span className="text-xs font-semibold text-white/75">
                Question {currentIndex + 1} of {questions.length}
              </span>
            </div>

            <div className="w-32 sm:w-44">
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#D4AF37] rounded-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Question Area */}
          <div className="p-6 sm:p-8 space-y-6">
            <h2 className="font-serif-title font-bold text-xl sm:text-2xl text-white leading-snug">
              "{currentQ.question}"
            </h2>

            {/* Options List */}
            <div className="flex flex-col gap-3">
              {currentQ.options.map((opt, idx) => {
                const isThisSelected = selectedOption === idx;
                const isThisCorrect = idx === currentQ.correctIndex;

                let borderStyle = "border-white/10 hover:border-[#D4AF37]/50 bg-white/5";
                let textStyle = "text-white/85";

                if (hasSubmitted) {
                  if (isThisCorrect) {
                    borderStyle = "border-2 border-[#D4AF37] bg-[#D4AF37]/15 shadow-md";
                    textStyle = "text-white font-bold";
                  } else if (isThisSelected && !isThisCorrect) {
                    borderStyle = "border-2 border-rose-500/80 bg-rose-500/10 opacity-70";
                    textStyle = "text-rose-300";
                  } else {
                    borderStyle = "border-white/5 opacity-40 bg-white/5";
                  }
                } else if (isThisSelected) {
                  borderStyle = "border-2 border-[#D4AF37] bg-[#D4AF37]/10";
                  textStyle = "text-white font-semibold";
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left p-4 rounded-xl border flex items-center transition-all cursor-pointer ${borderStyle}`}
                  >
                    <div className="mr-3.5 flex items-center justify-center shrink-0">
                      {hasSubmitted && isThisCorrect ? (
                        <div className="w-6 h-6 rounded-full bg-[#D4AF37] text-black flex items-center justify-center shadow-xs">
                          <span className="material-symbols-outlined text-sm font-bold icon-filled">
                            check
                          </span>
                        </div>
                      ) : (
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            isThisSelected
                              ? "border-[#D4AF37]"
                              : "border-white/30"
                          }`}
                        >
                          {isThisSelected && (
                            <div className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]" />
                          )}
                        </div>
                      )}
                    </div>
                    <span className={`text-sm sm:text-base ${textStyle}`}>{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* AI Explanation (Submitted State) */}
            {hasSubmitted && (
              <div className="p-5 sm:p-6 bg-white/5 border border-white/10 rounded-xl space-y-3 animate-fade-in relative overflow-hidden">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5 border border-[#D4AF37]/30">
                    <span className="material-symbols-outlined text-base icon-filled">
                      auto_awesome
                    </span>
                  </div>
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                      <span className="material-symbols-outlined text-base icon-filled text-[#D4AF37]">
                        check_circle
                      </span>
                      <span>{isCorrect ? "Correct" : "Concept Review"}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-light">
                      {currentQ.explanation}
                    </p>

                    <button
                      onClick={() => onOpenSource(24, currentQ.topic)}
                      className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-lg border border-white/15 text-xs font-mono text-[#D4AF37] hover:bg-white/20 transition-colors"
                    >
                      <span className="material-symbols-outlined text-sm">menu_book</span>
                      {currentQ.sourceNote}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Card Footer Actions */}
          <div className="px-6 py-4 bg-white/5 border-t border-white/10 flex items-center justify-between">
            <button
              onClick={() => alert("Flagged for instructor and AI review.")}
              className="text-xs font-semibold text-white/40 hover:text-white/80 transition-colors"
            >
              Report Issue
            </button>

            {!hasSubmitted ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={selectedOption === null}
                className="px-6 py-2.5 rounded-full bg-white hover:bg-[#D4AF37] disabled:opacity-40 text-black text-xs font-bold uppercase tracking-wider shadow-lg transition-transform active:scale-95"
              >
                Submit Answer
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="px-6 py-2.5 rounded-full bg-white hover:bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-wider shadow-lg transition-transform active:scale-95 flex items-center gap-2"
              >
                <span>
                  {currentIndex < questions.length - 1 ? "Next Question" : "Complete Quiz"}
                </span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Quiz Results Summary */
        <div className="artistic-card rounded-2xl border border-white/10 p-8 text-center space-y-6 shadow-2xl">
          <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40 mx-auto flex items-center justify-center shadow-lg">
            <span className="material-symbols-outlined text-3xl icon-filled">emoji_events</span>
          </div>

          <div className="space-y-1">
            <h2 className="font-serif-title font-bold text-2xl text-white">
              Quiz Session Completed!
            </h2>
            <p className="text-sm text-white/70">
              You scored <strong className="text-[#D4AF37]">{score}</strong> out of <strong className="text-white">{questions.length}</strong> (
              {Math.round((score / questions.length) * 100)}% accuracy)
            </p>
          </div>

          <div className="p-4 bg-white/5 border border-white/10 rounded-xl text-left text-xs text-white/80 flex items-start gap-3">
            <span className="material-symbols-outlined text-[#D4AF37] text-lg icon-filled">
              lightbulb
            </span>
            <div>
              <strong className="text-[#D4AF37]">Progress Tracker sync:</strong> Binary search mastery verified (86%). Trees
              identified as critical area needing dynamic reinforcement.
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={handleRestart}
              className="w-full sm:w-auto px-6 py-3 rounded-full border border-white/20 text-white font-bold uppercase tracking-wider text-xs hover:bg-white/10 transition-colors"
            >
              Review Initial Question
            </button>
            <button
              onClick={handleGenerateAdaptive}
              disabled={isGenerating}
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-white hover:bg-[#D4AF37] text-black font-bold uppercase tracking-wider text-xs shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2"
            >
              {isGenerating ? (
                <>
                  <span className="material-symbols-outlined text-sm animate-spin">sync</span>
                  Generating Drill...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-sm">psychology</span>
                  Generate Adaptive AI Drill
                </>
              )}
            </button>
            {onNavigateToTracker && (
              <button
                onClick={onNavigateToTracker}
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold uppercase tracking-wider text-xs border border-white/20"
              >
                View Mastery in Tracker →
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
