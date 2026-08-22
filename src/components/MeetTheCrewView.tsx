import React, { useState } from "react";
import { AppView } from "../types";
import { AI_AGENTS } from "../data/mockData";

interface MeetTheCrewViewProps {
  onNavigate: (view: AppView) => void;
  onOpenUpload: () => void;
}

export const MeetTheCrewView: React.FC<MeetTheCrewViewProps> = ({
  onNavigate,
  onOpenUpload,
}) => {
  const [activeSimulation, setActiveSimulation] = useState<string | null>(null);

  const triggerLiveSim = () => {
    setActiveSimulation("Orchestrating agents across Data Structures curriculum...");
    setTimeout(() => {
      setActiveSimulation("Teacher and Doubt Solver synced on Page 24 citations.");
    }, 1200);
    setTimeout(() => {
      setActiveSimulation("Planner scheduled 40 min remedial drill for Trees.");
    }, 2400);
    setTimeout(() => {
      setActiveSimulation(null);
      onNavigate("planner");
    }, 3600);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-mono uppercase tracking-widest text-[#D4AF37]">The Constellation</span>
        <h1 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
          Meet the AI Crew
        </h1>
        <p className="text-base sm:text-lg text-white/65 leading-relaxed font-light">
          Five specialized agents. One coordinated learning system designed to optimize your exam performance.
        </p>
      </div>

      {/* Central Network Visualization */}
      <div className="relative w-full max-w-3xl mx-auto aspect-[16/10] sm:aspect-[21/9] bg-[#0E0E0E] rounded-3xl border border-white/10 shadow-2xl flex items-center justify-center overflow-hidden p-6">
        {/* Subtle grid background */}
        <div className="absolute inset-0 geometric-grid opacity-50 pointer-events-none" />

        {/* SVG Connecting Lines */}
        <svg className="absolute inset-0 w-full h-full text-[#D4AF37]/50 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          {/* Planner Line */}
          <line x1="50%" y1="50%" x2="25%" y2="22%" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4" className="animate-pulse" />
          {/* Teacher Line */}
          <line x1="50%" y1="50%" x2="75%" y2="22%" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4" className="animate-pulse" />
          {/* Quiz Line */}
          <line x1="50%" y1="50%" x2="16%" y2="78%" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4" className="animate-pulse" />
          {/* Doubt Line */}
          <line x1="50%" y1="50%" x2="50%" y2="82%" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4" className="animate-pulse" />
          {/* Tracker Line */}
          <line x1="50%" y1="50%" x2="84%" y2="78%" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4" className="animate-pulse" />
        </svg>

        {/* Core Node */}
        <div
          onClick={() => onNavigate("crew")}
          className="relative z-10 bg-[#161616] rounded-3xl p-6 sm:p-7 shadow-2xl border border-[#D4AF37]/40 flex flex-col items-center justify-center cursor-pointer group hover:scale-105 transition-transform"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#8C6D1F] text-black flex items-center justify-center mb-2 shadow-lg group-hover:rotate-6 transition-transform">
            <span className="material-symbols-outlined icon-filled text-2xl">hub</span>
          </div>
          <span className="font-serif-title font-bold text-base sm:text-lg text-white text-center leading-tight">
            Exam Prep AI
          </span>
          <span className="text-[10px] text-[#D4AF37] font-mono uppercase tracking-widest mt-0.5">Core Hub</span>
        </div>

        {/* Floating Agent Nodes */}
        {/* Planner Node */}
        <button
          onClick={() => onNavigate("planner")}
          title="Study Planner"
          className="absolute top-[12%] left-[22%] -translate-x-1/2 w-12 h-12 sm:w-14 sm:h-14 bg-[#1A1A1A] rounded-2xl shadow-lg border border-white/10 flex items-center justify-center z-20 text-[#D4AF37] hover:scale-110 hover:border-[#D4AF37] transition-all group"
        >
          <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">calendar_today</span>
        </button>

        {/* Teacher Node */}
        <button
          onClick={() => onNavigate("teacher")}
          title="Teacher Agent"
          className="absolute top-[12%] right-[22%] translate-x-1/2 w-12 h-12 sm:w-14 sm:h-14 bg-[#1A1A1A] rounded-2xl shadow-lg border border-white/10 flex items-center justify-center z-20 text-[#D4AF37] hover:scale-110 hover:border-[#D4AF37] transition-all group"
        >
          <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">school</span>
        </button>

        {/* Quiz Node */}
        <button
          onClick={() => onNavigate("quiz")}
          title="Quiz Agent"
          className="absolute bottom-[10%] left-[12%] w-12 h-12 sm:w-14 sm:h-14 bg-[#1A1A1A] rounded-2xl shadow-lg border border-white/10 flex items-center justify-center z-20 text-[#D4AF37] hover:scale-110 hover:border-[#D4AF37] transition-all group"
        >
          <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">quiz</span>
        </button>

        {/* Doubt Solver Node */}
        <button
          onClick={() => onNavigate("doubt")}
          title="Doubt Solver"
          className="absolute bottom-[6%] left-[50%] -translate-x-1/2 w-12 h-12 sm:w-14 sm:h-14 bg-[#1A1A1A] rounded-2xl shadow-lg border border-white/10 flex items-center justify-center z-20 text-[#D4AF37] hover:scale-110 hover:border-[#D4AF37] transition-all group"
        >
          <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">help_center</span>
        </button>

        {/* Tracker Node */}
        <button
          onClick={() => onNavigate("tracker")}
          title="Progress Tracker"
          className="absolute bottom-[10%] right-[12%] w-12 h-12 sm:w-14 sm:h-14 bg-[#1A1A1A] rounded-2xl shadow-lg border border-white/10 flex items-center justify-center z-20 text-[#D4AF37] hover:scale-110 hover:border-[#D4AF37] transition-all group"
        >
          <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">trending_up</span>
        </button>
      </div>

      {/* Live Simulation Banner */}
      {activeSimulation && (
        <div className="p-4 bg-[#1A1A1A] text-white rounded-2xl flex items-center justify-between border border-[#D4AF37]/30 shadow-2xl">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[#D4AF37] animate-spin">sync</span>
            <span className="text-sm font-medium font-serif">{activeSimulation}</span>
          </div>
          <span className="text-xs text-[#D4AF37] font-mono uppercase tracking-wider">Live Recalibration</span>
        </div>
      )}

      {/* Bento Grid for Agents */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {AI_AGENTS.map((agent) => (
          <div
            key={agent.id}
            onClick={() => onNavigate(agent.id as AppView)}
            className={`artistic-card rounded-2xl p-6 border border-white/10 hover:border-[#D4AF37]/50 shadow-md transition-all hover:-translate-y-1 cursor-pointer flex flex-col justify-between group ${
              agent.id === "tracker" ? "md:col-span-2 lg:col-span-2" : ""
            }`}
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/5 border border-white/10 group-hover:border-[#D4AF37]/40 transition-colors"
                >
                  <span className="material-symbols-outlined text-2xl text-[#D4AF37]">{agent.icon}</span>
                </div>
                <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-1 rounded-full border border-[#D4AF37]/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] pulse-gold-anim" />
                  Active
                </span>
              </div>
              <h3 className="font-serif-title font-bold text-xl text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                {agent.name}
              </h3>
              <p className="text-white/65 text-sm leading-relaxed font-light">{agent.description}</p>
            </div>

            <div
              className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#D4AF37]"
            >
              <span>Launch {agent.name}</span>
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 pb-8">
        <button
          onClick={triggerLiveSim}
          className="w-full sm:w-auto bg-white hover:bg-[#D4AF37] text-black px-8 py-4 rounded-full font-bold uppercase tracking-wider text-xs hover:scale-102 transition-all shadow-xl flex items-center justify-center gap-3"
        >
          <span className="material-symbols-outlined icon-filled text-xl">play_circle</span>
          Watch AI Crew Work
        </button>
        <button
          onClick={onOpenUpload}
          className="w-full sm:w-auto bg-white/5 hover:bg-white/10 text-white border border-white/20 px-8 py-4 rounded-full font-bold uppercase tracking-wider text-xs transition-all flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined text-[#D4AF37]">upload_file</span>
          Upload Custom Notes
        </button>
      </div>
    </div>
  );
};
