import React from 'react';
import {
  GraduationCap,
  LayoutDashboard,
  BookOpen,
  HeartHandshake,
  Briefcase,
  Users,
  Building2,
  FileCode,
  Settings,
  Cpu,
  PlayCircle
} from 'lucide-react';

export type ActiveTab =
  | 'dashboard'
  | 'walkthrough'
  | 'coaching'
  | 'wellness'
  | 'career'
  | 'peer'
  | 'admin'
  | 'capstone';

interface NavigationProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  userRole: 'student' | 'admin';
  setUserRole: (role: 'student' | 'admin') => void;
  onOpenGroqSettings: () => void;
  isGroqActive: boolean;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  setActiveTab,
  userRole,
  setUserRole,
  onOpenGroqSettings,
  isGroqActive
}) => {
  const navItems = [
    { id: 'dashboard' as ActiveTab, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'walkthrough' as ActiveTab, label: '30-Day Walkthrough', icon: PlayCircle, badge: 'Prototype' },
    { id: 'coaching' as ActiveTab, label: 'AI Academic Coaching', icon: BookOpen },
    { id: 'wellness' as ActiveTab, label: 'Wellness Hub', icon: HeartHandshake },
    { id: 'career' as ActiveTab, label: 'Career Explorer', icon: Briefcase },
    { id: 'peer' as ActiveTab, label: 'Peer Network', icon: Users },
    { id: 'admin' as ActiveTab, label: 'Institutional Admin', icon: Building2 },
    { id: 'capstone' as ActiveTab, label: 'Capstone Specs & Pitch', icon: FileCode, badge: 'Research' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      {/* Top Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Brand & Badge */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-900 text-amber-400 font-bold shadow-xs">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
                ASSP <span className="text-amber-600 font-normal">Platform</span>
              </h1>
              <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wide uppercase bg-emerald-100 text-emerald-800 rounded-full border border-emerald-200">
                AICTE Aligned
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              AI-Powered Student Success & Academic Co-Pilot
            </p>
          </div>
        </div>

        {/* Controls & Role Toggle */}
        <div className="flex items-center gap-3">
          {/* Groq Engine Indicator */}
          <button
            onClick={onOpenGroqSettings}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 transition text-slate-700"
            title="Configure Groq AI Key"
          >
            <Cpu className={`w-3.5 h-3.5 ${isGroqActive ? 'text-amber-500 animate-pulse' : 'text-slate-400'}`} />
            <span>{isGroqActive ? 'Groq Llama-3.3 Active' : 'Smart Groq Engine'}</span>
            <Settings className="w-3 h-3 text-slate-400 ml-0.5" />
          </button>

          {/* Student vs Admin View Switcher */}
          <div className="bg-slate-100 p-1 rounded-xl flex items-center border border-slate-200 text-xs font-semibold">
            <button
              onClick={() => setUserRole('student')}
              className={`px-3 py-1 rounded-lg transition ${
                userRole === 'student'
                  ? 'bg-white text-slate-900 shadow-xs font-bold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Student View
            </button>
            <button
              onClick={() => {
                setUserRole('admin');
                setActiveTab('admin');
              }}
              className={`px-3 py-1 rounded-lg transition ${
                userRole === 'admin'
                  ? 'bg-slate-900 text-white shadow-xs font-bold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Dean / T&P
            </button>
          </div>
        </div>
      </div>

      {/* Main Tabs Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-100 overflow-x-auto scrollbar-none">
        <nav className="flex space-x-1 sm:space-x-2 py-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`px-1.5 py-0.2 text-[9px] font-extrabold uppercase tracking-wide rounded-md ${
                      isActive ? 'bg-amber-400 text-slate-950' : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
