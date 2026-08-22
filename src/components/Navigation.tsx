import React from "react";
import { AppView } from "../types";

interface NavigationProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenUpload: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentView,
  onNavigate,
  onOpenUpload,
}) => {
  return (
    <>
      {/* Desktop Sidebar (Navigation Drawer) - 280px */}
      <nav className="hidden lg:flex flex-col h-screen p-4 bg-[#0F0F0F] border-r border-white/10 fixed left-0 top-0 w-[280px] z-40 shadow-2xl">
        {/* App Logo */}
        <div
          onClick={() => onNavigate("landing")}
          className="px-3 py-4 mb-2 flex items-center gap-3 cursor-pointer group rounded-xl hover:bg-white/5 transition-all"
        >
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#D4AF37] to-[#8C6D1F] flex items-center justify-center text-black shadow-lg group-hover:scale-105 transition-transform">
            <span className="material-symbols-outlined icon-filled text-2xl">clinical_notes</span>
          </div>
          <div>
            <h1 className="font-serif-title font-bold text-lg text-white tracking-wide leading-tight">
              Exam Prep AI
            </h1>
            <p className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold">VSTV Labs Atelier</p>
          </div>
        </div>

        {/* Section Label */}
        <div className="px-3 mt-3 mb-2 flex items-center justify-between text-white/40 text-[11px] font-mono uppercase tracking-widest">
          <span>AI Agents Fleet</span>
          <span className="w-2 h-2 rounded-full bg-[#D4AF37] pulse-gold-anim" />
        </div>

        {/* Nav links */}
        <ul className="flex flex-col gap-1.5 flex-1 overflow-y-auto pr-1">
          {/* Planner */}
          <li>
            <button
              onClick={() => onNavigate("planner")}
              className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-xl transition-all text-left text-sm font-medium ${
                currentView === "planner"
                  ? "bg-white/10 text-[#FDFDFD] border-l-2 border-[#D4AF37] shadow-inner font-semibold"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span
                className={`material-symbols-outlined text-xl ${
                  currentView === "planner" ? "text-[#D4AF37] icon-filled" : "text-white/40"
                }`}
              >
                calendar_today
              </span>
              <span className="font-serif-title tracking-wide">Planner</span>
            </button>
          </li>

          {/* Teacher */}
          <li>
            <button
              onClick={() => onNavigate("teacher")}
              className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-xl transition-all text-left text-sm font-medium ${
                currentView === "teacher"
                  ? "bg-white/10 text-[#FDFDFD] border-l-2 border-[#D4AF37] shadow-inner font-semibold"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span
                className={`material-symbols-outlined text-xl ${
                  currentView === "teacher" ? "text-[#D4AF37] icon-filled" : "text-white/40"
                }`}
              >
                psychology
              </span>
              <span className="font-serif-title tracking-wide">Teacher</span>
            </button>
          </li>

          {/* Quiz */}
          <li>
            <button
              onClick={() => onNavigate("quiz")}
              className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-xl transition-all text-left text-sm font-medium ${
                currentView === "quiz"
                  ? "bg-white/10 text-[#FDFDFD] border-l-2 border-[#D4AF37] shadow-inner font-semibold"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span
                className={`material-symbols-outlined text-xl ${
                  currentView === "quiz" ? "text-[#D4AF37] icon-filled" : "text-white/40"
                }`}
              >
                quiz
              </span>
              <span className="font-serif-title tracking-wide">Quiz</span>
            </button>
          </li>

          {/* Doubt Solver */}
          <li>
            <button
              onClick={() => onNavigate("doubt")}
              className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-xl transition-all text-left text-sm font-medium ${
                currentView === "doubt"
                  ? "bg-white/10 text-[#FDFDFD] border-l-2 border-[#D4AF37] shadow-inner font-semibold"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span
                className={`material-symbols-outlined text-xl ${
                  currentView === "doubt" ? "text-[#D4AF37] icon-filled" : "text-white/40"
                }`}
              >
                help_center
              </span>
              <span className="font-serif-title tracking-wide">Doubt Solver</span>
            </button>
          </li>

          {/* Tracker */}
          <li>
            <button
              onClick={() => onNavigate("tracker")}
              className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-xl transition-all text-left text-sm font-medium ${
                currentView === "tracker"
                  ? "bg-white/10 text-[#FDFDFD] border-l-2 border-[#D4AF37] shadow-inner font-semibold"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span
                className={`material-symbols-outlined text-xl ${
                  currentView === "tracker" ? "text-[#D4AF37] icon-filled" : "text-white/40"
                }`}
              >
                trending_up
              </span>
              <span className="font-serif-title tracking-wide">Tracker</span>
            </button>
          </li>

          <div className="my-2 border-t border-white/10" />

          {/* Command Center / Hub */}
          <li>
            <button
              onClick={() => onNavigate("crew")}
              className={`w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl transition-all text-left text-xs font-medium ${
                currentView === "crew"
                  ? "bg-white/15 text-white font-semibold"
                  : "text-white/50 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className="material-symbols-outlined text-lg text-[#D4AF37]">hub</span>
              <span>Command Center</span>
            </button>
          </li>

          {/* Team Intro */}
          <li>
            <button
              onClick={() => onNavigate("team")}
              className={`w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl transition-all text-left text-xs font-medium ${
                currentView === "team"
                  ? "bg-white/15 text-white font-semibold"
                  : "text-white/50 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className="material-symbols-outlined text-lg text-[#D4AF37]">group</span>
              <span>VSTV Labs Team</span>
            </button>
          </li>
        </ul>

        {/* Footer Profile & Upload Action */}
        <div className="mt-auto pt-3 border-t border-white/10 flex flex-col gap-3">
          <button
            onClick={onOpenUpload}
            className="w-full py-2.5 px-4 bg-[#D4AF37] hover:bg-[#E5C158] text-black rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-98"
          >
            <span className="material-symbols-outlined text-base">upload_file</span>
            Upload New Notes
          </button>

          <div className="flex items-center gap-3 p-2.5 bg-white/5 rounded-xl border border-white/10">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-white/20 to-white/5 text-[#D4AF37] flex items-center justify-center font-bold text-xs border border-white/10">
              JD
            </div>
            <div className="overflow-hidden text-left">
              <p className="text-xs font-semibold text-white truncate">Computer Science</p>
              <p className="text-[10px] text-white/50 truncate">Data Structures & Algo</p>
            </div>
          </div>
        </div>
      </nav>

      {/* TopAppBar (Desktop) */}
      <header className="hidden lg:flex justify-between items-center w-full px-8 h-18 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/10 sticky top-0 z-30 ml-[280px] max-w-[calc(100%-280px)]">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-medium text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-1 rounded-full border border-[#D4AF37]/20">
            AI-STUDIO EXAM ENGINE
          </span>
          <span className="text-white/20">•</span>
          <span className="text-xs font-serif text-white/80 italic">
            {currentView === "landing"
              ? "From Notes to Knowledge"
              : currentView === "crew"
              ? "Meet the AI Crew"
              : currentView === "planner"
              ? "Study Planner Agent"
              : currentView === "teacher"
              ? "Teacher Agent"
              : currentView === "quiz"
              ? "Quiz Agent"
              : currentView === "doubt"
              ? "Doubt Solver Agent"
              : currentView === "tracker"
              ? "Progress Tracker Agent"
              : "VSTV Labs Team"}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <nav className="flex items-center gap-6">
            <button
              onClick={() => onNavigate("landing")}
              className={`text-xs font-medium uppercase tracking-wider transition-colors ${
                currentView === "landing"
                  ? "text-[#D4AF37] font-semibold border-b border-[#D4AF37] pb-0.5"
                  : "text-white/60 hover:text-white"
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => onNavigate("crew")}
              className={`text-xs font-medium uppercase tracking-wider transition-colors ${
                currentView === "crew"
                  ? "text-[#D4AF37] font-semibold border-b border-[#D4AF37] pb-0.5"
                  : "text-white/60 hover:text-white"
              }`}
            >
              AI Crew
            </button>
            <button
              onClick={() => onNavigate("team")}
              className={`text-xs font-medium uppercase tracking-wider transition-colors ${
                currentView === "team"
                  ? "text-[#D4AF37] font-semibold border-b border-[#D4AF37] pb-0.5"
                  : "text-white/60 hover:text-white"
              }`}
            >
              Team
            </button>
          </nav>

          <button
            onClick={() => onNavigate("crew")}
            className="bg-white text-black px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#D4AF37] hover:scale-98 transition-all flex items-center gap-1.5 shadow-md"
          >
            <span>Live Demo</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      </header>

      {/* Mobile Top Header */}
      <header className="lg:hidden flex justify-between items-center w-full px-4 h-16 bg-[#0F0F0F]/95 backdrop-blur-md border-b border-white/10 sticky top-0 z-30">
        <div
          onClick={() => onNavigate("landing")}
          className="flex items-center gap-2 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[#D4AF37] icon-filled text-2xl">
            clinical_notes
          </span>
          <span className="font-serif-title font-bold text-base text-white">
            Exam Prep AI
          </span>
        </div>

        <button
          onClick={onOpenUpload}
          className="px-3 py-1.5 bg-[#D4AF37] text-black rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-sm">upload_file</span>
          <span>Upload</span>
        </button>
      </header>

      {/* Mobile Bottom Navigation Bar matching designs */}
      <nav className="lg:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-3 py-2 pb-safe bg-[#0F0F0F]/95 backdrop-blur-lg border-t border-white/10 shadow-2xl">
        {/* Upload */}
        <button
          onClick={onOpenUpload}
          className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-all ${
            currentView === "landing"
              ? "text-[#D4AF37] font-semibold"
              : "text-white/50 hover:text-white"
          }`}
        >
          <span className="material-symbols-outlined text-xl">upload_file</span>
          <span className="text-[10px] mt-0.5 font-medium tracking-tight">Upload</span>
        </button>

        {/* Process (Planner / Hub) */}
        <button
          onClick={() => onNavigate("planner")}
          className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-all ${
            currentView === "planner" || currentView === "crew"
              ? "text-[#D4AF37] font-semibold bg-white/10 px-3"
              : "text-white/50 hover:text-white"
          }`}
        >
          <span
            className={`material-symbols-outlined text-xl ${
              currentView === "planner" || currentView === "crew" ? "icon-filled" : ""
            }`}
          >
            memory
          </span>
          <span className="text-[10px] mt-0.5 font-medium tracking-tight">Process</span>
        </button>

        {/* Learn (Teacher / Quiz / Doubt) */}
        <button
          onClick={() => onNavigate("teacher")}
          className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-all ${
            currentView === "teacher" || currentView === "quiz" || currentView === "doubt"
              ? "text-[#D4AF37] font-semibold bg-white/10 px-3"
              : "text-white/50 hover:text-white"
          }`}
        >
          <span
            className={`material-symbols-outlined text-xl ${
              currentView === "teacher" || currentView === "quiz" || currentView === "doubt"
                ? "icon-filled"
                : ""
            }`}
          >
            school
          </span>
          <span className="text-[10px] mt-0.5 font-medium tracking-tight">Learn</span>
        </button>

        {/* Adapt (Progress Tracker) */}
        <button
          onClick={() => onNavigate("tracker")}
          className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-all ${
            currentView === "tracker"
              ? "text-[#D4AF37] font-semibold bg-white/10 px-3"
              : "text-white/50 hover:text-white"
          }`}
        >
          <span
            className={`material-symbols-outlined text-xl ${
              currentView === "tracker" ? "icon-filled" : ""
            }`}
          >
            query_stats
          </span>
          <span className="text-[10px] mt-0.5 font-medium tracking-tight">Adapt</span>
        </button>
      </nav>
    </>
  );
};
