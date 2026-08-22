/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { AppView } from "./types";
import { Navigation } from "./components/Navigation";
import { LandingHeroView } from "./components/LandingHeroView";
import { MeetTheCrewView } from "./components/MeetTheCrewView";
import { StudyPlannerView } from "./components/StudyPlannerView";
import { TeacherAgentView } from "./components/TeacherAgentView";
import { QuizAgentView } from "./components/QuizAgentView";
import { DoubtSolverView } from "./components/DoubtSolverView";
import { ProgressTrackerView } from "./components/ProgressTrackerView";
import { TeamView } from "./components/TeamView";
import { SourceViewerModal } from "./components/SourceViewerModal";
import { UploadModal } from "./components/UploadModal";

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>("landing");
  const [isSourceModalOpen, setIsSourceModalOpen] = useState(false);
  const [sourceModalPage, setSourceModalPage] = useState(24);
  const [sourceModalTopic, setSourceModalTopic] = useState("Binary Search");
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  const handleOpenSource = (page: number, topic: string) => {
    setSourceModalPage(page);
    setSourceModalTopic(topic);
    setIsSourceModalOpen(true);
  };

  const handleUploadSuccess = () => {
    setIsUploadModalOpen(false);
    setCurrentView("crew");
  };

  const handlePracticeTopic = (topic: string) => {
    setCurrentView("quiz");
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#FDFDFD] flex flex-col selection:bg-[#D4AF37] selection:text-black">
      {/* Navigation Shell */}
      <Navigation
        currentView={currentView}
        onNavigate={(view) => {
          setCurrentView(view);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onOpenUpload={() => setIsUploadModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 lg:ml-[280px] pb-24 lg:pb-12 transition-all">
        {currentView === "landing" && (
          <LandingHeroView
            onNavigate={setCurrentView}
            onOpenUpload={() => setIsUploadModalOpen(true)}
          />
        )}

        {currentView === "crew" && (
          <MeetTheCrewView
            onNavigate={setCurrentView}
            onOpenUpload={() => setIsUploadModalOpen(true)}
          />
        )}

        {currentView === "planner" && (
          <StudyPlannerView
            onNavigateToQuiz={() => setCurrentView("quiz")}
          />
        )}

        {currentView === "teacher" && (
          <TeacherAgentView
            onOpenSource={handleOpenSource}
          />
        )}

        {currentView === "quiz" && (
          <QuizAgentView
            onOpenSource={handleOpenSource}
            onNavigateToTracker={() => setCurrentView("tracker")}
          />
        )}

        {currentView === "doubt" && (
          <DoubtSolverView
            onOpenSource={handleOpenSource}
          />
        )}

        {currentView === "tracker" && (
          <ProgressTrackerView
            onPracticeTopic={handlePracticeTopic}
            onNavigateToPlanner={() => setCurrentView("planner")}
          />
        )}

        {currentView === "team" && (
          <TeamView
            onNavigate={setCurrentView}
          />
        )}
      </main>

      {/* Modals */}
      <SourceViewerModal
        isOpen={isSourceModalOpen}
        onClose={() => setIsSourceModalOpen(false)}
        page={sourceModalPage}
        highlightTopic={sourceModalTopic}
      />

      <UploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onSuccess={handleUploadSuccess}
      />
    </div>
  );
}
