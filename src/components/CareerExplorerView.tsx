import React from 'react';
import { SkillGap, AlumniStory } from '../types';
import {
  Briefcase,
  TrendingUp,
  Award,
  ExternalLink,
  Building2,
  CheckCircle2,
  Quote
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

interface CareerExplorerViewProps {
  skillGaps: SkillGap[];
  alumniStories: AlumniStory[];
}

export const CareerExplorerView: React.FC<CareerExplorerViewProps> = ({
  skillGaps,
  alumniStories
}) => {
  const chartData = skillGaps.map((sg) => ({
    name: sg.skill.split('&')[0].trim(),
    proficiency: sg.studentProficiency,
    demand: sg.marketDemand
  }));

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-purple-100 text-purple-800 rounded-xl">
              <Briefcase className="w-5 h-5" />
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900">Career & Real-Time Skill-Job Mapping</h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Scraped from 50,000+ Indian job postings (LinkedIn & Naukri) mapped against AICTE curriculum
          </p>
        </div>

        <div className="p-3 bg-purple-50 border border-purple-200 rounded-2xl flex items-center gap-3 shrink-0">
          <Building2 className="w-5 h-5 text-purple-600" />
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-purple-800">
              Active Corporate Partners
            </div>
            <div className="text-sm font-black text-purple-950">
              185 Companies Hiring
            </div>
          </div>
        </div>
      </div>

      {/* Recharts Bar Chart: Student Proficiency vs Market Demand */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-purple-600" />
              <span>Skill Gap Analysis (Student Proficiency vs Market Demand)</span>
            </h2>
            <p className="text-xs text-slate-500">
              Visualizes gaps to target micro-credentials for upcoming campus placement drives
            </p>
          </div>

          <span className="px-3 py-1 bg-purple-100 text-purple-900 text-xs font-extrabold rounded-full self-start sm:self-auto">
            50,000+ Jobs Scraped
          </span>
        </div>

        <div className="h-72 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
              <YAxis domain={[0, 100]} stroke="#64748b" fontSize={11} />
              <Tooltip />
              <Legend />
              <Bar dataKey="proficiency" name="Arjun's Proficiency (%)" fill="#9333ea" radius={[6, 6, 0, 0]} />
              <Bar dataKey="demand" name="Market Demand (%)" fill="#e2e8f0" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recommended Micro-Credential Paths to Close Skill Gaps */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-600" />
              <span>Recommended Micro-Credential Paths</span>
            </h2>
            <p className="text-xs text-slate-500">Short certifications with highest placement payout ROI</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {skillGaps.map((sg) => (
            <div
              key={sg.id}
              className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 bg-slate-900 text-white font-bold text-[10px] rounded-md">
                    {sg.category}
                  </span>
                  <span className="text-xs font-extrabold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
                    {sg.gapPercent}% Gap
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900">{sg.skill}</h3>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-slate-600 font-semibold">
                    <span>Proficiency: {sg.studentProficiency}%</span>
                    <span>Demand: {sg.marketDemand}%</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div className="bg-purple-600 h-full rounded-full" style={{ width: `${sg.studentProficiency}%` }} />
                  </div>
                </div>
              </div>

              <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
                <div className="text-[11px] font-bold text-slate-500">Recommended Course:</div>
                <div className="text-xs font-bold text-slate-900">{sg.recommendedCourse}</div>
                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                  <span>Duration: {sg.courseDuration}</span>
                  <span className="text-emerald-700 font-semibold">{sg.hiringCompaniesCount} Hiring Companies</span>
                </div>
              </div>

              <button
                onClick={() => alert(`Enrolling in micro-course: ${sg.recommendedCourse}`)}
                className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition shadow-xs"
              >
                <span>Enroll in Micro-Course</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Alumni Success Stories */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900">Alumni Placement Proof & Success Stories</h2>
          <p className="text-xs text-slate-500">Real outcomes from seniors who used ASSP to close skill gaps</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {alumniStories.map((alum) => (
            <div
              key={alum.id}
              className="p-5 bg-slate-900 text-white rounded-2xl border border-slate-800 shadow-md space-y-4"
            >
              <div className="flex items-center gap-3">
                <img
                  src={alum.avatar}
                  alt={alum.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-amber-400"
                />
                <div>
                  <h3 className="font-bold text-sm text-white">{alum.name}</h3>
                  <p className="text-xs text-slate-300">
                    {alum.role} at <strong className="text-amber-300">{alum.company}</strong> ({alum.gradYear})
                  </p>
                  <span className="inline-block mt-1 px-2 py-0.5 bg-amber-400 text-slate-950 font-extrabold text-[10px] rounded-md">
                    {alum.packageBoost}
                  </span>
                </div>
              </div>

              <div className="p-3 bg-slate-800/90 rounded-xl border border-slate-700 text-xs text-slate-200 italic leading-relaxed flex gap-2">
                <Quote className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>"{alum.quote}"</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
