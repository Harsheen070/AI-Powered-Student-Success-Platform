import React, { useState } from 'react';
import { StudentProfile, WellnessLog } from '../types';
import {
  HeartHandshake,
  Smile,
  Meh,
  Frown,
  Brain,
  Sparkles,
  PhoneCall,
  Calendar,
  CheckCircle2,
  Activity
} from 'lucide-react';

interface WellnessHubViewProps {
  student: StudentProfile;
  wellnessLogs: WellnessLog[];
  onAddLog: (log: WellnessLog) => void;
}

export const WellnessHubView: React.FC<WellnessHubViewProps> = ({
  student,
  wellnessLogs,
  onAddLog
}) => {
  const [moodRating, setMoodRating] = useState(6);
  const [stressRating, setStressRating] = useState(7);
  const [selectedStressor, setSelectedStressor] = useState<string>('Midterm Exams');
  const [journalNote, setJournalNote] = useState('');
  const [logSubmitted, setLogSubmitted] = useState(false);

  const stressorsList = [
    'Midterm Exams',
    'Assignment Deadlines',
    'Placement Pressure',
    'Sleep Deprivation',
    'Financial Stress'
  ];

  const handleLogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newLog: WellnessLog = {
      id: `w-${Date.now()}`,
      date: 'Today',
      moodScore: moodRating,
      stressScore: stressRating,
      stressors: [selectedStressor],
      note: journalNote || 'Logged via ASSP Wellness Tracker',
      aiInsight:
        stressRating >= 7
          ? 'Emotion Analysis: Elevated exam stress detected. Triggering 5-min Box Breathing meditation and peer counselor connection.'
          : 'Emotion Analysis: Stress levels well-regulated. Continue 25-min Pomodoro cycles.'
    };
    onAddLog(newLog);
    setLogSubmitted(true);
    setTimeout(() => setLogSubmitted(false), 3000);
    setJournalNote('');
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      {/* Title Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-emerald-100 text-emerald-800 rounded-xl">
              <HeartHandshake className="w-5 h-5" />
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900">Emotion-Aware Wellness Hub</h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Real-time stress tracking, NLP sentiment correlation, and non-stigmatized counselor matching
          </p>
        </div>

        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 shrink-0">
          <Activity className="w-5 h-5 text-emerald-600" />
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
              Wellness Index
            </div>
            <div className="text-sm font-black text-emerald-950">
              Stress Score: {student.stressLevel} / 10
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Mood Logger + AI Emotion Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Interactive Mood & Stress Logger */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-base font-bold text-slate-900">Log Daily Mood & Exam Stress</h2>
            <p className="text-xs text-slate-500">
              Correlated with assignment deadlines to automatically trigger study breaks
            </p>
          </div>

          <form onSubmit={handleLogSubmit} className="space-y-6">
            {/* Mood Scale Slider */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-700">
                1. How are you feeling today? (Mood Scale 1 - 10)
              </label>
              <div className="flex items-center gap-4">
                <Frown className={`w-6 h-6 ${moodRating <= 4 ? 'text-rose-500' : 'text-slate-300'}`} />
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={moodRating}
                  onChange={(e) => setMoodRating(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
                <Smile className={`w-6 h-6 ${moodRating >= 7 ? 'text-emerald-500' : 'text-slate-300'}`} />
                <span className="text-lg font-black text-slate-900 w-8 text-center">{moodRating}</span>
              </div>
            </div>

            {/* Stress Scale Slider */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-700">
                2. Perceived Academic Stress Level (1 - 10)
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={stressRating}
                  onChange={(e) => setStressRating(Number(e.target.value))}
                  className="w-full accent-rose-500 cursor-pointer"
                />
                <span
                  className={`text-xs font-extrabold px-3 py-1 rounded-full ${
                    stressRating >= 7
                      ? 'bg-rose-100 text-rose-800'
                      : stressRating >= 5
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {stressRating >= 7 ? 'High Stress' : stressRating >= 5 ? 'Moderate' : 'Low Stress'} ({stressRating})
                </span>
              </div>
            </div>

            {/* Primary Stressor Pills */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700">
                3. Primary Stress Factor
              </label>
              <div className="flex flex-wrap gap-2">
                {stressorsList.map((st) => (
                  <button
                    type="button"
                    key={st}
                    onClick={() => setSelectedStressor(st)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                      selectedStressor === st
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Note */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700">
                4. Confidential Reflection Note (Optional)
              </label>
              <textarea
                rows={2}
                placeholder="E.g., Feeling overwhelmed by DSA linked list recursion assignment due tomorrow..."
                value={journalNote}
                onChange={(e) => setJournalNote(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-300 rounded-2xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>

            <div className="flex items-center justify-between">
              <button
                type="submit"
                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs rounded-2xl transition shadow-xs flex items-center gap-2"
              >
                <HeartHandshake className="w-4 h-4" />
                <span>Log Wellness Check-In</span>
              </button>

              {logSubmitted && (
                <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Logged successfully!</span>
                </span>
              )}
            </div>
          </form>
        </div>

        {/* Right 1 Col: AI Stress Detector & Correlation Engine */}
        <div className="space-y-6">
          {/* AI Emotion Analysis Card */}
          <div className="bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-md space-y-4">
            <div className="flex items-center gap-2 text-amber-400">
              <Brain className="w-5 h-5" />
              <h2 className="font-bold text-sm">Emotion-Aware Stress Detector</h2>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              "Your stress levels spike before midterms. Our sentiment NLP model correlates your academic struggles with exam deadlines."
            </p>

            <div className="p-4 bg-slate-800 rounded-2xl border border-slate-700 space-y-2">
              <div className="text-[11px] font-bold text-amber-300 uppercase tracking-wider">
                Proactive Intervention
              </div>
              <p className="text-xs text-slate-200">
                Recommended: <strong>4-4-4-4 Box Breathing Exercise</strong> before your DSA study block.
              </p>
            </div>

            <button
              onClick={() => alert('Starting 5-minute Box Breathing audio meditation guide...')}
              className="w-full py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 transition"
            >
              <Sparkles className="w-4 h-4" />
              <span>Start 5-Min Guided Breathing</span>
            </button>
          </div>

          {/* College Counselor & Helpline */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-emerald-600" />
              <span>College Counseling & Helpline</span>
            </h2>

            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-1">
              <div className="font-bold text-slate-900">Campus Wellness Center</div>
              <div className="text-slate-600">Building 4, Room 202 (Mon-Fri 10am-4pm)</div>
              <div className="text-emerald-700 font-semibold pt-1">Free 1-on-1 Confidential Appointment</div>
            </div>

            <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-xs space-y-1">
              <div className="font-bold text-amber-950">24/7 Student Crisis Helpline</div>
              <div className="text-amber-900 font-mono font-bold">Toll Free: 1800-599-0019 (KIRAN)</div>
              <div className="text-amber-800 text-[11px]">Free, anonymous, 13 languages supported</div>
            </div>
          </div>
        </div>
      </div>

      {/* Wellness Logs History */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-slate-600" />
          <span>Recent Wellness Logs & AI Insights</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {wellnessLogs.map((log) => (
            <div key={log.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">{log.date}</span>
                <span className="px-2.5 py-0.5 bg-amber-100 text-amber-900 text-[10px] font-extrabold rounded-full">
                  Mood: {log.moodScore}/10 • Stress: {log.stressScore}/10
                </span>
              </div>
              <p className="text-xs text-slate-700 italic">"{log.note}"</p>
              <div className="p-2.5 bg-white rounded-xl border border-slate-200 text-[11px] text-emerald-800 font-medium">
                💡 {log.aiInsight}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
