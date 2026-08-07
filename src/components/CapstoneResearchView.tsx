import React, { useState } from 'react';
import { capstoneResearchSummary } from '../data/initialData';
import {
  FileCode,
  DollarSign,
  TrendingUp,
  Cpu,
  Target,
  Users,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Calculator,
  Server,
  Layers,
  Database
} from 'lucide-react';

export const CapstoneResearchView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'summary' | 'architecture' | 'competitors' | 'financials'>('summary');

  // ROI Calculator State for Colleges
  const [numStudentsInput, setNumStudentsInput] = useState(1000);
  const [tuitionPerStudent, setTuitionPerStudent] = useState(120000); // ₹1.2L/year
  const [baselineDropoutRate, setBaselineDropoutRate] = useState(8); // 8%

  // Calculation: ASSP reduces dropout by 25%
  const currentDropouts = Math.round(numStudentsInput * (baselineDropoutRate / 100));
  const savedStudents = Math.round(currentDropouts * 0.25);
  const tuitionSavedAnnual = savedStudents * tuitionPerStudent;
  const asspCostAnnual = 500000; // ₹5 Lakh institutional license
  const netCollegeRoi = tuitionSavedAnnual - asspCostAnnual;

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      {/* Title Banner */}
      <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-md space-y-4">
        <div className="flex items-center gap-2 text-amber-400">
          <FileCode className="w-6 h-6" />
          <h1 className="text-2xl sm:text-3xl font-black">Capstone Research Specs & Pitch Deck</h1>
        </div>
        <p className="text-slate-300 text-sm leading-relaxed max-w-3xl">
          Comprehensive documentation of NotebookLM research, Mermaid microservice architecture, competitor matrix, efficacy studies (Tinto & Zimmerman), and financial projections.
        </p>

        {/* Sub-Tabs */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800">
          <button
            onClick={() => setActiveSubTab('summary')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeSubTab === 'summary' ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Research & Problem
          </button>
          <button
            onClick={() => setActiveSubTab('architecture')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeSubTab === 'architecture' ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            System Architecture
          </button>
          <button
            onClick={() => setActiveSubTab('competitors')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeSubTab === 'competitors' ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Competitor Matrix
          </button>
          <button
            onClick={() => setActiveSubTab('financials')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeSubTab === 'financials' ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Financials & ROI Calculator
          </button>
        </div>
      </div>

      {/* Sub-Tab 1: Research Summary */}
      {activeSubTab === 'summary' && (
        <div className="space-y-6">
          {/* Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {capstoneResearchSummary.problemStatement.stats.map((st, idx) => (
              <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs text-center">
                <div className="text-2xl font-black text-amber-600">{st.value}</div>
                <div className="text-xs text-slate-500 font-medium mt-1">{st.label}</div>
              </div>
            ))}
          </div>

          {/* Problem & Market Gap */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Problem Statement & Market Gap</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              {capstoneResearchSummary.problemStatement.marketGap}
            </p>
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-xs text-amber-950 space-y-1">
              <strong>Target Market:</strong> 40 Million Indian UG/PG students across 20,000+ higher education institutions, particularly Tier-2 and Tier-3 colleges underserved by premium $15-50/mo platforms.
            </div>
          </div>

          {/* Solution Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {capstoneResearchSummary.solutionHighlights.map((sol, idx) => (
              <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
                <div className="flex items-center gap-2">
                  <span className="p-2 bg-slate-900 text-amber-400 font-bold text-xs rounded-xl">{idx + 1}</span>
                  <h3 className="font-bold text-slate-900 text-sm">{sol.title}</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{sol.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sub-Tab 2: Architecture Diagram */}
      {activeSubTab === 'architecture' && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Layers className="w-5 h-5 text-amber-600" />
              <span>Full-Stack Microservice Architecture</span>
            </h2>
            <p className="text-xs text-slate-500">FastAPI backend + Express proxy + Groq Llama-3.3 LLM + XGBoost Early Risk Engine</p>
          </div>

          {/* Visual Interactive Flowchart */}
          <div className="p-6 bg-slate-900 text-white rounded-2xl border border-slate-800 space-y-6 overflow-x-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center text-xs">
              {/* Box 1: Client */}
              <div className="p-4 bg-slate-800 rounded-xl border border-slate-700 w-full md:w-44 shrink-0">
                <Users className="w-6 h-6 text-amber-400 mx-auto mb-1" />
                <div className="font-bold">React + Vite Web App</div>
                <div className="text-[10px] text-slate-400">Tailwind CSS + Recharts</div>
              </div>

              <div className="text-amber-400 font-bold hidden md:block">➔ REST / HTTP ➔</div>

              {/* Box 2: Node.js Express Proxy */}
              <div className="p-4 bg-slate-800 rounded-xl border border-slate-700 w-full md:w-48 shrink-0">
                <Server className="w-6 h-6 text-blue-400 mx-auto mb-1" />
                <div className="font-bold">Express Application API</div>
                <div className="text-[10px] text-slate-400">/api/groq/chat proxy</div>
              </div>

              <div className="text-amber-400 font-bold hidden md:block">➔ Groq API ➔</div>

              {/* Box 3: Groq LLM & XGBoost Engine */}
              <div className="p-4 bg-slate-800 rounded-xl border border-amber-500/50 w-full md:w-52 shrink-0">
                <Cpu className="w-6 h-6 text-emerald-400 mx-auto mb-1" />
                <div className="font-bold">Groq Llama-3.3-70b</div>
                <div className="text-[10px] text-emerald-300">+ XGBoost Risk Predictor</div>
              </div>

              <div className="text-amber-400 font-bold hidden md:block">➔ Database ➔</div>

              {/* Box 4: Database */}
              <div className="p-4 bg-slate-800 rounded-xl border border-slate-700 w-full md:w-44 shrink-0">
                <Database className="w-6 h-6 text-purple-400 mx-auto mb-1" />
                <div className="font-bold">PostgreSQL & Redis</div>
                <div className="text-[10px] text-slate-400">Student Logs & Cache</div>
              </div>
            </div>

            <div className="p-4 bg-slate-800/80 rounded-xl text-xs font-mono text-slate-300">
              <code>
                {`[Student App] --> (Express /api/groq) --> [Groq Llama-3.3 Model]
                       |--> [XGBoost ML Pipeline] --> 6-Week Dropout Risk
                       |--> [Naukri/LinkedIn Scraper] --> Real-Time Job Skills`}
              </code>
            </div>
          </div>
        </div>
      )}

      {/* Sub-Tab 3: Competitor Matrix */}
      {activeSubTab === 'competitors' && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Competitor Analysis & Differentiation</h2>
            <p className="text-xs text-slate-500">ASSP compared against Chegg, Coursera, Headspace, and Internshala</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white font-bold">
                  <th className="p-3 rounded-tl-xl">Platform</th>
                  <th className="p-3">Predictive Dropout Risk</th>
                  <th className="p-3">Emotion Wellness</th>
                  <th className="p-3">Job-Skill Mapping</th>
                  <th className="p-3">Peer Matching</th>
                  <th className="p-3 rounded-tr-xl">Pricing</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {capstoneResearchSummary.competitorMatrix.map((c, idx) => (
                  <tr key={idx} className={c.name.includes('ASSP') ? 'bg-amber-50 font-bold' : 'hover:bg-slate-50'}>
                    <td className="p-3 text-slate-900">{c.name}</td>
                    <td className="p-3 text-slate-700">{c.riskAI}</td>
                    <td className="p-3 text-slate-700">{c.wellness}</td>
                    <td className="p-3 text-slate-700">{c.jobMap}</td>
                    <td className="p-3 text-slate-700">{c.peerMatch}</td>
                    <td className="p-3 text-slate-900 font-extrabold">{c.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Sub-Tab 4: Financials & ROI Calculator */}
      {activeSubTab === 'financials' && (
        <div className="space-y-6">
          {/* Unit Economics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs text-center">
              <div className="text-xs font-bold text-slate-500">B2C CAC</div>
              <div className="text-2xl font-black text-slate-900">{capstoneResearchSummary.financials.b2cCac}</div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs text-center">
              <div className="text-xs font-bold text-slate-500">B2C LTV</div>
              <div className="text-2xl font-black text-slate-900">{capstoneResearchSummary.financials.b2cLtv}</div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs text-center">
              <div className="text-xs font-bold text-slate-500">LTV : CAC Ratio</div>
              <div className="text-2xl font-black text-emerald-600">{capstoneResearchSummary.financials.ltvCacRatio}</div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs text-center">
              <div className="text-xs font-bold text-slate-500">Break-Even</div>
              <div className="text-2xl font-black text-blue-600">{capstoneResearchSummary.financials.breakEven}</div>
            </div>
          </div>

          {/* Interactive College ROI Calculator */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Calculator className="w-5 h-5 text-amber-600" />
                <span>Interactive College B2B ROI Calculator</span>
              </h2>
              <p className="text-xs text-slate-500">Calculate annual tuition fees saved by preventing student dropouts with ASSP</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 p-5 bg-slate-50 rounded-2xl border border-slate-200">
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700">Enrolled Students</label>
                <input
                  type="number"
                  value={numStudentsInput}
                  onChange={(e) => setNumStudentsInput(Number(e.target.value))}
                  className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-900"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700">Annual Tuition per Student (₹)</label>
                <input
                  type="number"
                  value={tuitionPerStudent}
                  onChange={(e) => setTuitionPerStudent(Number(e.target.value))}
                  className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-900"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700">Baseline Dropout Rate (%)</label>
                <input
                  type="number"
                  value={baselineDropoutRate}
                  onChange={(e) => setBaselineDropoutRate(Number(e.target.value))}
                  className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-900"
                />
              </div>
            </div>

            {/* ROI Results Box */}
            <div className="p-6 bg-slate-900 text-white rounded-2xl border border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-xs text-slate-400">Students Retained (25% reduction)</div>
                <div className="text-2xl font-black text-amber-400 mt-1">{savedStudents} Students</div>
              </div>

              <div>
                <div className="text-xs text-slate-400">Gross Tuition Saved</div>
                <div className="text-2xl font-black text-emerald-400 mt-1">₹{(tuitionSavedAnnual / 100000).toFixed(2)} Lakhs</div>
              </div>

              <div>
                <div className="text-xs text-slate-400">Net Annual Institutional ROI</div>
                <div className="text-2xl font-black text-amber-300 mt-1">₹{(netCollegeRoi / 100000).toFixed(2)} Lakhs</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
