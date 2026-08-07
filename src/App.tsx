import React, { useState, useEffect } from 'react';
import { Navigation, ActiveTab } from './components/Navigation';
import { GroqSettingsModal } from './components/GroqSettingsModal';
import { DashboardView } from './components/DashboardView';
import { PrototypeWalkthroughView } from './components/PrototypeWalkthroughView';
import { AcademicCoachingView } from './components/AcademicCoachingView';
import { WellnessHubView } from './components/WellnessHubView';
import { CareerExplorerView } from './components/CareerExplorerView';
import { PeerNetworkView } from './components/PeerNetworkView';
import { AdminDashboardView } from './components/AdminDashboardView';
import { CapstoneResearchView } from './components/CapstoneResearchView';

import {
  initialStudent,
  initialSubjects,
  initialResources,
  initialSchedule,
  initialWellnessLogs,
  initialSkillGaps,
  initialStudyGroups,
  initialMentors,
  initialAlumniStories,
  prototypeSteps
} from './data/initialData';

import { WellnessLog } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [userRole, setUserRole] = useState<'student' | 'admin'>('student');
  const [isGroqModalOpen, setIsGroqModalOpen] = useState(false);
  const [userGroqApiKey, setUserGroqApiKey] = useState<string>(() => {
    return localStorage.getItem('assp_groq_api_key') || '';
  });

  const [student, setStudent] = useState(initialStudent);
  const [subjects] = useState(initialSubjects);
  const [resources] = useState(initialResources);
  const [schedule] = useState(initialSchedule);
  const [wellnessLogs, setWellnessLogs] = useState<WellnessLog[]>(initialWellnessLogs);
  const [skillGaps] = useState(initialSkillGaps);
  const [studyGroups, setStudyGroups] = useState(initialStudyGroups);
  const [mentors] = useState(initialMentors);
  const [alumniStories] = useState(initialAlumniStories);
  const [tutorInitialPrompt, setTutorInitialPrompt] = useState<string>('');

  const handleSaveGroqKey = (key: string) => {
    setUserGroqApiKey(key);
    localStorage.setItem('assp_groq_api_key', key);
    setIsGroqModalOpen(false);
  };

  const handleAddWellnessLog = (newLog: WellnessLog) => {
    setWellnessLogs((prev) => [newLog, ...prev]);
    setStudent((prev) => ({
      ...prev,
      stressLevel: newLog.stressScore
    }));
  };

  const handleToggleStudyGroupJoin = (groupId: string) => {
    setStudyGroups((prev) =>
      prev.map((g) =>
        g.id === groupId
          ? {
              ...g,
              isJoined: !g.isJoined,
              membersCount: !g.isJoined ? g.membersCount + 1 : g.membersCount - 1
            }
          : g
      )
    );
  };

  const handleAskAiTutorFromDashboard = (prompt: string) => {
    setTutorInitialPrompt(prompt);
    setActiveTab('coaching');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-amber-400 selection:text-slate-950 flex flex-col">
      {/* Top Header & Navigation */}
      <Navigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userRole={userRole}
        setUserRole={setUserRole}
        onOpenGroqSettings={() => setIsGroqModalOpen(true)}
        isGroqActive={!!userGroqApiKey}
      />

      {/* Main Page Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'dashboard' && (
          <DashboardView
            student={student}
            subjects={subjects}
            studyGroups={studyGroups}
            onNavigateTab={(tab) => setActiveTab(tab)}
            onAskAiTutor={handleAskAiTutorFromDashboard}
          />
        )}

        {activeTab === 'walkthrough' && (
          <PrototypeWalkthroughView
            steps={prototypeSteps}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === 'coaching' && (
          <AcademicCoachingView
            student={student}
            subjects={subjects}
            resources={resources}
            schedule={schedule}
            userApiKey={userGroqApiKey}
            initialPrompt={tutorInitialPrompt}
          />
        )}

        {activeTab === 'wellness' && (
          <WellnessHubView
            student={student}
            wellnessLogs={wellnessLogs}
            onAddLog={handleAddWellnessLog}
          />
        )}

        {activeTab === 'career' && (
          <CareerExplorerView
            skillGaps={skillGaps}
            alumniStories={alumniStories}
          />
        )}

        {activeTab === 'peer' && (
          <PeerNetworkView
            studyGroups={studyGroups}
            mentors={mentors}
            onToggleGroupJoin={handleToggleStudyGroupJoin}
          />
        )}

        {activeTab === 'admin' && <AdminDashboardView />}

        {activeTab === 'capstone' && <CapstoneResearchView />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200/80 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© 2026 AI-Powered Student Success Platform (ASSP). Capstone Research Project.</p>
          <div className="flex items-center gap-4 text-slate-600 font-semibold">
            <span>AICTE Aligned</span>
            <span>•</span>
            <span>Groq Llama-3.3 Powered</span>
            <span>•</span>
            <button
              onClick={() => setIsGroqModalOpen(true)}
              className="hover:text-amber-600 underline"
            >
              Groq Settings
            </button>
          </div>
        </div>
      </footer>

      {/* Groq Settings Modal */}
      <GroqSettingsModal
        isOpen={isGroqModalOpen}
        onClose={() => setIsGroqModalOpen(false)}
        userApiKey={userGroqApiKey}
        onSaveApiKey={handleSaveGroqKey}
        isGroqActive={!!userGroqApiKey}
      />
    </div>
  );
}
