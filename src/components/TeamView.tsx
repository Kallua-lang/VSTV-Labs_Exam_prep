import React from "react";
import { VSTV_TEAM } from "../data/mockData";
import { AppView } from "../types";

interface TeamViewProps {
  onNavigate: (view: AppView) => void;
}

export const TeamView: React.FC<TeamViewProps> = ({ onNavigate }) => {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-mono text-[#D4AF37] font-bold uppercase tracking-widest bg-white/5 px-4 py-1 rounded-full border border-[#D4AF37]/30">
          Engineering &amp; Research
        </span>
        <h1 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
          VSTV Labs
        </h1>
        <p className="text-base sm:text-lg text-white/65 font-light">
          The team behind Exam Prep AI. Building agentic architectures for high-performance student mastery.
        </p>
      </div>

      {/* Team Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {VSTV_TEAM.map((member, idx) => (
          <div
            key={idx}
            className={`artistic-card rounded-2xl p-6 sm:p-7 border transition-all flex flex-col justify-between hover:-translate-y-1 shadow-2xl ${
              member.isLeader
                ? "border-[#D4AF37] border-t-2 bg-white/[0.08]"
                : "border-white/10 hover:border-[#D4AF37]/40"
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-base ${
                    member.isLeader
                      ? "bg-[#D4AF37] text-black shadow-lg"
                      : "bg-white/10 text-white border border-white/15"
                  }`}
                >
                  {member.name.split(" ").map((n) => n[0]).join("")}
                </div>
                {member.isLeader && (
                  <span className="text-[10px] font-mono uppercase bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40 px-2.5 py-1 rounded-full font-bold tracking-wider">
                    Lead
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-serif-title font-bold text-lg text-white">{member.name}</h3>
                <p
                  className={`text-xs font-mono mt-0.5 ${
                    member.isLeader ? "text-[#D4AF37] font-semibold" : "text-white/50"
                  }`}
                >
                  {member.role}
                </p>
              </div>

              <p
                className={`text-xs leading-relaxed font-light ${
                  member.isLeader ? "text-white/80" : "text-white/65"
                }`}
              >
                {member.isLeader
                  ? "Architecting the five-agent coordinated learning loop and grounded RAG reasoning system."
                  : "Contributing to specialized agent reasoning, curriculum ingestion, and adaptive testing."}
              </p>
            </div>

            <div
              className={`mt-6 pt-4 border-t text-xs flex items-center justify-between font-medium ${
                member.isLeader ? "border-white/15 text-[#D4AF37]" : "border-white/10 text-white/40"
              }`}
            >
              <span className="font-mono uppercase tracking-wider text-[10px]">VSTV Labs Contributor</span>
              <span className="material-symbols-outlined text-sm">school</span>
            </div>
          </div>
        ))}
      </div>

      {/* Call to action back to demo */}
      <div className="text-center pt-6">
        <button
          onClick={() => onNavigate("crew")}
          className="px-8 py-3.5 rounded-full bg-white hover:bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-wider shadow-xl inline-flex items-center gap-2 hover:scale-98 transition-all"
        >
          <span className="material-symbols-outlined text-lg">play_circle</span>
          <span>Explore Exam Prep AI System</span>
        </button>
      </div>
    </div>
  );
};
