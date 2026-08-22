import React, { useState } from "react";

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const UploadModal: React.FC<UploadModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  if (!isOpen) return null;

  const steps = [
    { label: "Parsing lecture notes (Data Structures.pdf)...", agent: "Study Planner" },
    { label: "Vectorizing core concepts & hierarchies...", agent: "Teacher Agent" },
    { label: "Generating adaptive question bank...", agent: "Quiz Agent" },
    { label: "Grounding semantic citations...", agent: "Doubt Solver" },
    { label: "Calibrating baseline mastery profile...", agent: "Progress Tracker" },
  ];

  const handleSimulate = () => {
    setIsProcessing(true);
    setCurrentStep(0);

    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= steps.length - 1) {
          clearInterval(stepInterval);
          setTimeout(() => {
            setIsProcessing(false);
            onSuccess();
          }, 600);
          return prev;
        }
        return prev + 1;
      });
    }, 450);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
      onClick={() => !isProcessing && onClose()}
    >
      <div
        className="artistic-card rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-white/15 relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 text-[#D4AF37] flex items-center justify-center border border-[#D4AF37]/30">
              <span className="material-symbols-outlined text-2xl">upload_file</span>
            </div>
            <div>
              <h3 className="font-serif-title font-bold text-lg text-white">
                Initialize AI Crew
              </h3>
              <p className="text-xs text-white/50 font-light">Upload your syllabus or study material</p>
            </div>
          </div>
          {!isProcessing && (
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          )}
        </div>

        {!isProcessing ? (
          <div>
            <div
              onClick={handleSimulate}
              className="border-2 border-dashed border-white/20 hover:border-[#D4AF37] rounded-xl p-8 text-center cursor-pointer transition-all bg-white/5 hover:bg-white/[0.08] group"
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-white/10 text-[#D4AF37] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform border border-[#D4AF37]/30">
                <span className="material-symbols-outlined text-3xl">cloud_upload</span>
              </div>
              <p className="font-serif-title font-medium text-sm text-white mb-1">
                Drag and drop your lecture notes here
              </p>
              <p className="text-xs text-white/50 mb-4 font-light">
                Supports PDF, DOCX, TXT files (up to 50MB)
              </p>
              <span className="inline-block px-5 py-2 rounded-full bg-white hover:bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-wider shadow-md">
                Browse Files
              </span>
            </div>

            <div className="relative my-5 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10" />
              </div>
              <span className="relative bg-[#121212] px-3 text-[10px] text-white/40 font-mono uppercase tracking-widest">
                Or Use Preloaded Dataset
              </span>
            </div>

            <button
              onClick={handleSimulate}
              className="w-full py-3 px-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95"
            >
              <span className="material-symbols-outlined text-lg text-[#D4AF37]">dataset</span>
              Load Demo Dataset (Data Structures &amp; Algorithms)
            </button>
          </div>
        ) : (
          <div className="py-6 space-y-5">
            <div className="flex items-center justify-between text-xs text-white/60 font-mono">
              <span className="uppercase tracking-wider">AI Crew Orchestration</span>
              <span className="text-[#D4AF37] font-bold">{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
            </div>

            <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-[#D4AF37] h-full transition-all duration-300 rounded-full"
                style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              />
            </div>

            <div className="space-y-2.5 pt-2">
              {steps.map((s, idx) => (
                <div
                  key={idx}
                  className={`flex items-center justify-between p-2.5 rounded-lg text-xs transition-all ${
                    idx === currentStep
                      ? "bg-white/10 border border-[#D4AF37]/50 text-white font-semibold"
                      : idx < currentStep
                      ? "bg-white/5 text-white/40 line-through opacity-70 border border-transparent"
                      : "text-white/30 border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {idx < currentStep ? (
                      <span className="material-symbols-outlined text-[#D4AF37] text-sm">check_circle</span>
                    ) : idx === currentStep ? (
                      <span className="material-symbols-outlined text-[#D4AF37] text-sm animate-spin">progress_activity</span>
                    ) : (
                      <span className="w-4 h-4 rounded-full border border-white/20 inline-block" />
                    )}
                    <span className="font-light">{s.label}</span>
                  </div>
                  <span className="text-[9px] uppercase font-mono px-2 py-0.5 rounded bg-white/10 text-[#D4AF37] border border-white/10">
                    {s.agent}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
