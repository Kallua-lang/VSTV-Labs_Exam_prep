import React from "react";
import { AppView } from "../types";
import { VSTV_TEAM } from "../data/mockData";

interface LandingHeroViewProps {
  onNavigate: (view: AppView) => void;
  onOpenUpload: () => void;
}

export const LandingHeroView: React.FC<LandingHeroViewProps> = ({
  onNavigate,
  onOpenUpload,
}) => {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 space-y-24">
      {/* 1. Hero Header */}
      <section className="text-center max-w-4xl mx-auto space-y-6 pt-4 relative">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-mono font-semibold uppercase tracking-widest">
          <span className="material-symbols-outlined text-sm text-[#D4AF37] icon-filled">
            auto_awesome
          </span>
          Next-Gen AI Learning Architecture
        </div>

        <h1 className="font-serif-title text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.15]">
          From Notes to Knowledge — <br />
          <span className="gold-gradient-text italic font-serif">One AI Crew at a Time.</span>
        </h1>

        <p className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed font-light">
          Upload unstructured lecture notes and let five specialized AI agents orchestrate a
          personalized, adaptive study plan grounded entirely in your curriculum.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <button
            onClick={() => onNavigate("crew")}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white hover:bg-[#D4AF37] text-black font-bold uppercase tracking-wider text-xs shadow-xl hover:scale-102 transition-all flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-lg">play_circle</span>
            Start Product Demo
          </button>
          <button
            onClick={onOpenUpload}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-wider text-xs border border-white/20 shadow-sm transition-all flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-lg text-[#D4AF37]">upload_file</span>
            Upload Sample Notes
          </button>
        </div>
      </section>

      {/* 2. Interactive Agent Cards Bento */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#D4AF37]">The Orchestra</span>
          <h2 className="font-serif-title text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
            Five Specialized Agents. One Coordinated System.
          </h2>
          <p className="text-white/60 text-sm font-light">
            Click any agent to experience its dedicated reasoning mode.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Planner */}
          <div
            onClick={() => onNavigate("planner")}
            className="artistic-card rounded-2xl p-6 border border-white/10 hover:border-[#D4AF37]/50 transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 text-[#D4AF37] flex items-center justify-center border border-[#D4AF37]/30 group-hover:bg-[#D4AF37]/10 transition-colors">
                  <span className="material-symbols-outlined text-2xl">calendar_today</span>
                </div>
                <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-1 rounded-full border border-[#D4AF37]/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] pulse-gold-anim" />
                  Active
                </span>
              </div>
              <h3 className="font-serif-title font-bold text-xl text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                Study Planner
              </h3>
              <p className="text-xs sm:text-sm text-white/65 leading-relaxed font-light">
                Creates tailored daily schedules based on your exam date, current proficiency, and available time.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
              <span>View Dynamic Schedule</span>
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </div>
          </div>

          {/* Teacher */}
          <div
            onClick={() => onNavigate("teacher")}
            className="artistic-card rounded-2xl p-6 border border-white/10 hover:border-[#D4AF37]/50 transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 text-[#D4AF37] flex items-center justify-center border border-[#D4AF37]/30 group-hover:bg-[#D4AF37]/10 transition-colors">
                  <span className="material-symbols-outlined text-2xl">school</span>
                </div>
                <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-1 rounded-full border border-[#D4AF37]/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] pulse-gold-anim" />
                  Active
                </span>
              </div>
              <h3 className="font-serif-title font-bold text-xl text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                Teacher
              </h3>
              <p className="text-xs sm:text-sm text-white/65 leading-relaxed font-light">
                Explains difficult concepts at your level, breaking down complex topics into digestible, understandable pieces.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
              <span>Explore Concept Breakdown</span>
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </div>
          </div>

          {/* Quiz */}
          <div
            onClick={() => onNavigate("quiz")}
            className="artistic-card rounded-2xl p-6 border border-white/10 hover:border-[#D4AF37]/50 transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 text-[#D4AF37] flex items-center justify-center border border-[#D4AF37]/30 group-hover:bg-[#D4AF37]/10 transition-colors">
                  <span className="material-symbols-outlined text-2xl">quiz</span>
                </div>
                <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-1 rounded-full border border-[#D4AF37]/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] pulse-gold-anim" />
                  Active
                </span>
              </div>
              <h3 className="font-serif-title font-bold text-xl text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                Quiz
              </h3>
              <p className="text-xs sm:text-sm text-white/65 leading-relaxed font-light">
                Generates adaptive exam practice, dynamically adjusting difficulty based on your real-time performance.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
              <span>Take Adaptive Quiz</span>
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </div>
          </div>

          {/* Doubt Solver */}
          <div
            onClick={() => onNavigate("doubt")}
            className="artistic-card rounded-2xl p-6 border border-white/10 hover:border-[#D4AF37]/50 transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 text-[#D4AF37] flex items-center justify-center border border-[#D4AF37]/30 group-hover:bg-[#D4AF37]/10 transition-colors">
                  <span className="material-symbols-outlined text-2xl">help_center</span>
                </div>
                <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-1 rounded-full border border-[#D4AF37]/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] pulse-gold-anim" />
                  Active
                </span>
              </div>
              <h3 className="font-serif-title font-bold text-xl text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                Doubt Solver
              </h3>
              <p className="text-xs sm:text-sm text-white/65 leading-relaxed font-light">
                Answers doubts specifically using your uploaded student material, ensuring contextual accuracy.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
              <span>Ask Curriculum Doubt</span>
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </div>
          </div>

          {/* Progress Tracker */}
          <div
            onClick={() => onNavigate("tracker")}
            className="artistic-card rounded-2xl p-6 border border-white/10 hover:border-[#D4AF37]/50 transition-all cursor-pointer flex flex-col justify-between md:col-span-2 lg:col-span-2 group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 text-[#D4AF37] flex items-center justify-center border border-[#D4AF37]/30 group-hover:bg-[#D4AF37]/10 transition-colors">
                  <span className="material-symbols-outlined text-2xl">trending_up</span>
                </div>
                <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-1 rounded-full border border-[#D4AF37]/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] pulse-gold-anim" />
                  Active
                </span>
              </div>
              <h3 className="font-serif-title font-bold text-xl text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                Progress Tracker
              </h3>
              <p className="text-xs sm:text-sm text-white/65 leading-relaxed font-light">
                Identifies weak areas in real-time and recalibrates your overall preparation strategy automatically.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
              <span>Inspect Mastery &amp; AI Insights</span>
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VSTV Labs Team Intro */}
      <section className="bg-[#121212] rounded-3xl p-8 sm:p-12 border border-white/10 shadow-2xl space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="text-center max-w-2xl mx-auto relative z-10">
          <span className="text-[11px] font-mono text-[#D4AF37] font-bold uppercase tracking-widest bg-[#D4AF37]/10 px-3 py-1 rounded-full border border-[#D4AF37]/20">
            Engineering Excellence
          </span>
          <h2 className="font-serif-title text-2xl sm:text-3xl lg:text-4xl font-bold text-white mt-3">
            VSTV Labs — The Atelier Behind Exam Prep AI
          </h2>
          <p className="text-white/60 text-sm mt-1 font-light">
            Built for high-stakes academic preparation and continuous mastery.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 relative z-10">
          {VSTV_TEAM.map((member, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-5 border transition-all ${
                member.isLeader
                  ? "bg-gradient-to-br from-[#1C1C1C] to-[#121212] text-white border-[#D4AF37]/40 shadow-lg"
                  : "bg-white/5 text-white border-white/10 hover:border-[#D4AF37]/30 hover:bg-white/10"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${
                    member.isLeader
                      ? "bg-[#D4AF37] text-black shadow-md"
                      : "bg-white/10 text-white/80 border border-white/10"
                  }`}
                >
                  {member.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <h4 className="font-serif-title font-bold text-sm text-white">{member.name}</h4>
                  <p
                    className={`text-xs ${
                      member.isLeader ? "text-[#D4AF37] font-semibold" : "text-white/50"
                    }`}
                  >
                    {member.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 border-t border-white/10 text-xs text-white/40">
        <p>© 2026 Exam Prep AI. Designed and Developed by VSTV Labs.</p>
        <p className="mt-1 font-mono text-[11px] text-[#D4AF37]/60">Grounded Learning Engine • Google AI Studio</p>
      </footer>
    </div>
  );
};
