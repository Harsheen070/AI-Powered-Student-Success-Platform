import React, { useState } from 'react';
import {
  Building2,
  AlertTriangle,
  Send,
  CheckCircle2,
  RefreshCw,
  Users,
  Award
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

export const AdminDashboardView: React.FC = () => {
  const [selectedCohort, setSelectedCohort] = useState('CSE 2nd Year (Semester 4)');
  const [bulkAlertSent, setBulkAlertSent] = useState(false);

  const deptRiskData = [
    { department: 'Computer Science (CSE)', totalStudents: 850, atRiskCount: 102, lowRisk: 748 },
    { department: 'Electronics (ECE)', totalStudents: 720, atRiskCount: 115, lowRisk: 605 },
    { department: 'Mechanical (ME)', totalStudents: 600, atRiskCount: 84, lowRisk: 516 },
    { department: 'Civil Engineering', totalStudents: 480, atRiskCount: 91, lowRisk: 389 }
  ];

  const handleSendBulkIntervention = () => {
    setBulkAlertSent(true);
    setTimeout(() => setBulkAlertSent(false), 4000);
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      {/* Title Header */}
      <div className="bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-amber-400">
            <Building2 className="w-6 h-6" />
            <h1 className="text-xl sm:text-2xl font-black">Institutional Admin & T&P Analytics</h1>
          </div>
          <p className="text-xs text-slate-300 mt-1">
            B2B Dashboard for Deans, T&P Officers & Academic Affairs • National Institute of Technology
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3 py-1.5 bg-slate-800 text-amber-300 border border-slate-700 text-xs font-bold rounded-xl">
            B2B License: Active (₹5L/Yr)
          </span>
        </div>
      </div>

      {/* 4 Top KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex justify-between items-center text-xs font-semibold text-slate-500">
            <span>Total Enrolled</span>
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-black text-slate-900">2,650 Students</div>
          <p className="text-xs text-slate-500">Across 4 Engineering Depts</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex justify-between items-center text-xs font-semibold text-slate-500">
            <span>At-Risk Cohort (6-Wk Warning)</span>
            <AlertTriangle className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-2xl font-black text-rose-600">392 Students (14.7%)</div>
          <p className="text-xs text-slate-500">Predicted dropout/failure risk</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex justify-between items-center text-xs font-semibold text-slate-500">
            <span>Average Campus GPA</span>
            <Award className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-slate-900">7.22 / 10.0</div>
          <p className="text-xs text-emerald-700 font-semibold">+0.32 vs Last Semester</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex justify-between items-center text-xs font-semibold text-slate-500">
            <span>Placement Rate</span>
            <Building2 className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-black text-purple-950">78.4% Placed</div>
          <p className="text-xs text-slate-500">Targeting 85% with ASSP</p>
        </div>
      </div>

      {/* Department Risk Distribution Chart */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900">Departmental Early Risk Index Breakdown</h2>
          <p className="text-xs text-slate-500">Comparison of safe vs at-risk cohorts identified 6 weeks early</p>
        </div>

        <div className="h-72 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={deptRiskData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="department" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip />
              <Legend />
              <Bar dataKey="lowRisk" name="Good Standing / Low Risk" fill="#10b981" radius={[6, 6, 0, 0]} />
              <Bar dataKey="atRiskCount" name="Flagged At-Risk (6-Wk Warning)" fill="#e11d48" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bulk Intervention Tool & LMS Connectors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bulk Intervention Tool */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Send className="w-5 h-5 text-amber-600" />
            <span>Proactive Bulk Intervention Panel</span>
          </h2>

          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-700">Target Cohort</label>
            <select
              value={selectedCohort}
              onChange={(e) => setSelectedCohort(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800"
            >
              <option value="CSE 2nd Year (Semester 4)">CSE 2nd Year - CS401 At-Risk Cohort (102 Students)</option>
              <option value="ECE 3rd Year (Semester 6)">ECE 3rd Year - Microprocessors At-Risk (115 Students)</option>
            </select>

            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-900 space-y-2">
              <div className="font-bold">Automated Actions to Trigger:</div>
              <ul className="list-disc pl-4 space-y-1 text-amber-800">
                <li>Send WhatsApp / SMS notifications to 102 students with study group invites</li>
                <li>Schedule 1-on-1 tutoring sessions with top senior mentors</li>
                <li>Notify faculty advisor & campus wellness counselor</li>
              </ul>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={handleSendBulkIntervention}
                className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-amber-400 font-extrabold text-xs rounded-xl flex items-center gap-2 transition shadow-xs"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Trigger Bulk Intervention</span>
              </button>

              {bulkAlertSent && (
                <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Intervention Triggered for {selectedCohort}!</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Integration Settings & Connectors */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-blue-600" />
            <span>LMS & Institutional Connectors</span>
          </h2>

          <div className="space-y-3">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
              <div>
                <div className="font-bold text-slate-900">Moodle / Canvas LMS Sync</div>
                <div className="text-slate-500">Daily grade & submission ingestion</div>
              </div>
              <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 font-extrabold rounded-md text-[10px]">
                Connected (Live)
              </span>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
              <div>
                <div className="font-bold text-slate-900">AICTE Academic Portal</div>
                <div className="text-slate-500">Syllabus & accreditation standards mapping</div>
              </div>
              <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 font-extrabold rounded-md text-[10px]">
                Synced
              </span>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
              <div>
                <div className="font-bold text-slate-900">College ERP & Attendance API</div>
                <div className="text-slate-500">Real-time attendance tracking</div>
              </div>
              <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 font-extrabold rounded-md text-[10px]">
                Active
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
