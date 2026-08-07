import React, { useState } from 'react';
import {
  StudentProfile,
  AcademicSubject,
  StudyGroup
} from '../types';
import {
  Sparkles,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Brain,
  Briefcase,
  Users,
  CheckCircle2,
  Clock,
  ChevronRight,
  Send,
  Zap,
  BookOpen
} from 'lucide-react';

interface DashboardViewProps {
  student: StudentProfile;
  subjects: AcademicSubject[];
  studyGroups: StudyGroup[];
  onNavigateTab: (tab: any) => void;
  onAskAiTutor: (prompt: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  student,
  subjects,
  studyGroups,
  onNavigateTab,
  onAskAiTutor
}) => {
  const [quickQuery, setQuickQuery] = useState('');

  const highRiskSubject = subjects.find((s) => s.riskLevel === 'High Risk') || subjects[0];
  const joinedGroup = studyGroups.find((g) => g.isJoined) || studyGroups[0];

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickQuery.trim()) return;
    onAskAiTutor(quickQuery);
    onNavigateTab('coaching');
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Hero Banner Section */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 text-white p-6 sm:p-8 border border-slate-800 shadow-lg">
        {/* Abstract Glow Effect */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Your Academic Co-Pilot</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome back, {student.name}!
            </h1>
            <p className="text-slate-300 text-sm leading-relaxed">
              Based on your latest quiz performance & VARK assessment (
              <span className="text-amber-400 font-semibold">{student.learningStyle} Learner</span>
              ), we recommend focusing on{' '}
              <strong className="text-white underline decoration-amber-400/60 decoration-2">
                {highRiskSubject.name} ({highRiskSubject.code})
              </strong>{' '}
              this week.
            </p>
          </div>

          {/* Quick Stats Pill */}
          <div className="flex items-center gap-4 bg-slate-800/80 backdrop-blur-md p-4 rounded-2xl border border-slate-700 shrink-0 w-full lg:w-auto justify-around">
            <div className="text-center px-2">
              <div className="text-2xl font-black text-amber-400">{student.gpa}</div>
              <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Current GPA</div>
            </div>
            <div className="w-px h-8 bg-slate-700" />
            <div className="text-center px-2">
              <div className="text-2xl font-black text-emerald-400">{student.targetGpa}</div>
              <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Target GPA</div>
            </div>
            <div className="w-px h-8 bg-slate-700" />
            <div className="text-center px-2">
              <div className="text-2xl font-black text-blue-400">{student.attendancePercent}%</div>
              <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Attendance</div>
            </div>
          </div>
        </div>

        {/* Quick AI Tutor Prompt Bar */}
        <form onSubmit={handleQuickSubmit} className="mt-6 pt-6 border-t border-slate-800">
          <div className="relative flex items-center">
            <Zap className="w-5 h-5 text-amber-400 absolute left-4" />
            <input
              type="text"
              placeholder="Ask AI Tutor: 'Explain integration by substitution step-by-step' or 'DSA linked lists'..."
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              className="w-full pl-12 pr-28 py-3 bg-slate-800/90 border border-slate-700/80 rounded-2xl text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
            <button
              type="submit"
              className="absolute right-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5 transition shadow-xs"
            >
              <span>Ask AI</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>
      </div>

      {/* Early Risk Warning Alert Box */}
      <div className="bg-amber-50 border-2 border-amber-300/80 rounded-2xl p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex gap-3.5 items-start">
          <div className="p-2.5 bg-amber-500 text-slate-950 rounded-xl shrink-0 mt-0.5">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-amber-950 text-base">
                Proactive Early Risk Detection (6-Week Warning)
              </h3>
              <span className="px-2 py-0.5 bg-amber-200 text-amber-900 text-[10px] font-extrabold rounded-md uppercase">
                92% Model Precision
              </span>
            </div>
            <p className="text-xs text-amber-900 mt-1 leading-relaxed">
              Our ensemble XGBoost neural model flagged a risk in <strong>{highRiskSubject.name}</strong> (Quiz Score: {highRiskSubject.scorePercent}%). Without intervention, projected semester grade is C/D.
            </p>
            <p className="text-xs font-semibold text-amber-950 mt-1.5 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Recommended: Join Friday 6 PM Study Group or review Visual Linked List diagrams.
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigateTab('coaching')}
          className="px-4 py-2.5 bg-amber-950 hover:bg-slate-900 text-amber-300 font-bold text-xs rounded-xl flex items-center gap-1.5 shrink-0 transition shadow-xs"
        >
          <span>Open AI Study Plan</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* 4 Main Core Feature Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: Academic Health */}
        <div
          onClick={() => onNavigateTab('coaching')}
          className="group cursor-pointer bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md hover:border-slate-300 transition duration-200 flex flex-col justify-between space-y-4"
        >
          <div className="flex items-center justify-between">
            <span className="p-2.5 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition">
              <TrendingUp className="w-5 h-5" />
            </span>
            <span className="text-xs font-semibold text-slate-500">GPA Trend</span>
          </div>
          <div>
            <div className="text-xs font-medium text-slate-500">Academic Health</div>
            <div className="text-xl font-bold text-slate-900 mt-0.5">{student.gpa} / 10.0 GPA</div>
            <p className="text-xs text-slate-600 mt-1">
              {subjects.length} Subjects • {subjects.filter((s) => s.riskLevel === 'Low').length} Strong Mastery
            </p>
          </div>
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600">
            <span>View Performance Graph</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
          </div>
        </div>

        {/* Card 2: Mental Wellness */}
        <div
          onClick={() => onNavigateTab('wellness')}
          className="group cursor-pointer bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md hover:border-slate-300 transition duration-200 flex flex-col justify-between space-y-4"
        >
          <div className="flex items-center justify-between">
            <span className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl group-hover:bg-emerald-600 group-hover:text-white transition">
              <Brain className="w-5 h-5" />
            </span>
            <span className="px-2 py-0.5 bg-amber-100 text-amber-800 font-bold text-[10px] rounded-md">
              Moderate Stress
            </span>
          </div>
          <div>
            <div className="text-xs font-medium text-slate-500">Mental Wellness</div>
            <div className="text-xl font-bold text-slate-900 mt-0.5">Stress Level: {student.stressLevel}/10</div>
            <p className="text-xs text-slate-600 mt-1">
              Deadlines spiking anxiety. Try Box Breathing (4-4-4).
            </p>
          </div>
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-600">
            <span>Log Mood & Resources</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
          </div>
        </div>

        {/* Card 3: Career Readiness */}
        <div
          onClick={() => onNavigateTab('career')}
          className="group cursor-pointer bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md hover:border-slate-300 transition duration-200 flex flex-col justify-between space-y-4"
        >
          <div className="flex items-center justify-between">
            <span className="p-2.5 bg-purple-50 text-purple-600 rounded-xl group-hover:bg-purple-600 group-hover:text-white transition">
              <Briefcase className="w-5 h-5" />
            </span>
            <span className="text-xs font-bold text-purple-600">68% Job Match</span>
          </div>
          <div>
            <div className="text-xs font-medium text-slate-500">Career Readiness</div>
            <div className="text-xl font-bold text-slate-900 mt-0.5">System Design Gap</div>
            <p className="text-xs text-slate-600 mt-1">
              Scraped from 50K+ LinkedIn/Naukri engineering roles.
            </p>
          </div>
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-purple-600">
            <span>Explore Micro-Credentials</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
          </div>
        </div>

        {/* Card 4: Study Groups */}
        <div
          onClick={() => onNavigateTab('peer')}
          className="group cursor-pointer bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md hover:border-slate-300 transition duration-200 flex flex-col justify-between space-y-4"
        >
          <div className="flex items-center justify-between">
            <span className="p-2.5 bg-amber-50 text-amber-600 rounded-xl group-hover:bg-amber-600 group-hover:text-white transition">
              <Users className="w-5 h-5" />
            </span>
            <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold text-[10px] rounded-md">
              94% Match
            </span>
          </div>
          <div>
            <div className="text-xs font-medium text-slate-500">Peer Study Group</div>
            <div className="text-xl font-bold text-slate-900 mt-0.5">{joinedGroup.name}</div>
            <p className="text-xs text-slate-600 mt-1 flex items-center gap-1">
              <Clock className="w-3 h-3 text-slate-400" /> {joinedGroup.meetingTime}
            </p>
          </div>
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-amber-600">
            <span>Connect with Peers</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
          </div>
        </div>
      </div>

      {/* Grid Section: Subject Performance Breakdown & Action Plan */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Subject Status */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Current Semester Course Standings</h2>
              <p className="text-xs text-slate-500">AICTE Curriculum Alignment & Real-Time Risk Metrics</p>
            </div>
            <button
              onClick={() => onNavigateTab('coaching')}
              className="text-xs font-semibold text-slate-700 hover:text-slate-900 underline"
            >
              View Full Schedule
            </button>
          </div>

          <div className="space-y-3">
            {subjects.map((sub) => (
              <div
                key={sub.id}
                className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-slate-200 text-slate-800 font-mono text-[10px] font-bold rounded-md">
                      {sub.code}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900">{sub.name}</h3>
                    <span
                      className={`px-2 py-0.5 text-[10px] font-extrabold rounded-full ${
                        sub.riskLevel === 'High Risk'
                          ? 'bg-rose-100 text-rose-800 border border-rose-200'
                          : sub.riskLevel === 'Medium'
                          ? 'bg-amber-100 text-amber-800 border border-amber-200'
                          : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                      }`}
                    >
                      {sub.riskLevel}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-1">{sub.aiRecommendation}</p>
                </div>

                <div className="flex items-center gap-4 text-right shrink-0">
                  <div>
                    <div className="text-xs text-slate-500 font-medium">Score</div>
                    <div className="text-sm font-bold text-slate-900">{sub.scorePercent}% ({sub.currentGrade})</div>
                  </div>
                  <div className="w-16 bg-slate-200 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        sub.scorePercent >= 75 ? 'bg-emerald-500' : sub.scorePercent >= 65 ? 'bg-amber-500' : 'bg-rose-500'
                      }`}
                      style={{ width: `${sub.scorePercent}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 1 Col: Quick Prototype & Action Navigator */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-md flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="p-2 bg-amber-400 text-slate-950 rounded-xl">
                <BookOpen className="w-5 h-5" />
              </span>
              <div>
                <h2 className="font-bold text-base text-white">30-Day Walkthrough Simulator</h2>
                <p className="text-xs text-slate-400">Interactive Arjun's Capstone Story</p>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Experience how ASSP transformed Arjun's GPA from 6.8 to 7.4, reduced exam stress, and secured a ₹15K/mo SDE internship in 30 days.
            </p>
          </div>

          <div className="space-y-2 bg-slate-800/80 p-4 rounded-xl border border-slate-700 text-xs">
            <div className="flex justify-between text-slate-300">
              <span>Day 1 Onboarding</span>
              <span className="text-amber-400 font-bold">Done</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Day 7 Early Risk Warning</span>
              <span className="text-amber-400 font-bold">92% Precision</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Day 14 Adaptive Practice</span>
              <span className="text-emerald-400 font-bold">+16% Quiz Score</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Day 30 Career Placement</span>
              <span className="text-blue-400 font-bold">Offer Secured</span>
            </div>
          </div>

          <button
            onClick={() => onNavigateTab('walkthrough')}
            className="w-full py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 transition shadow-sm"
          >
            <span>Start 30-Day Prototype Walkthrough</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
