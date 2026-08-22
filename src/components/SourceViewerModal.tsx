import React from "react";
import { SAMPLE_NOTE_SOURCE } from "../data/mockData";

interface SourceViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  page?: number;
  highlightTopic?: string;
}

export const SourceViewerModal: React.FC<SourceViewerModalProps> = ({
  isOpen,
  onClose,
  page = 24,
  highlightTopic = "Binary Search",
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="artistic-card rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-white/15 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-white/5 border-b border-white/10 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/10 text-[#D4AF37] border border-[#D4AF37]/30 flex items-center justify-center">
              <span className="material-symbols-outlined text-lg">menu_book</span>
            </div>
            <div>
              <h3 className="font-serif-title font-bold text-base leading-tight text-white">
                {SAMPLE_NOTE_SOURCE.title}
              </h3>
              <p className="text-xs font-mono text-white/50">
                Uploaded Document • Page {page}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>

        {/* Document Body */}
        <div className="p-6 overflow-y-auto font-mono text-xs md:text-sm text-white/80 bg-black/40 flex-1 space-y-4">
          <div className="p-3 bg-white/5 border border-[#D4AF37]/40 rounded-lg text-white font-sans text-xs flex items-center gap-2">
            <span className="material-symbols-outlined text-[#D4AF37] text-base">verified</span>
            <span>
              <strong className="text-[#D4AF37]">Grounded Source Match:</strong> Passages matching <em>"{highlightTopic}"</em> on Page {page}.
            </span>
          </div>

          <pre className="whitespace-pre-wrap font-mono text-white/75 bg-white/5 p-5 rounded-xl border border-white/10 shadow-lg leading-relaxed text-xs sm:text-sm">
            {SAMPLE_NOTE_SOURCE.fullContent}
          </pre>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-white/5 border-t border-white/10 flex items-center justify-between text-xs text-white/60">
          <span className="flex items-center gap-1 font-light">
            <span className="material-symbols-outlined text-sm text-[#D4AF37]">lock</span>
            Verified context from your study curriculum
          </span>
          <button
            onClick={onClose}
            className="px-5 py-1.5 bg-white hover:bg-[#D4AF37] text-black rounded-full font-bold uppercase tracking-wider text-[11px] transition-colors"
          >
            Close Viewer
          </button>
        </div>
      </div>
    </div>
  );
};
