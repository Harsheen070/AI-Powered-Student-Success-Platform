import React, { useState } from 'react';
import { PrototypeStep } from '../types';
import {
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Brain,
  AlertTriangle,
  Briefcase,
  Award,
  ChevronRight
} from 'lucide-react';

interface PrototypeWalkthroughViewProps {
  steps: PrototypeStep[];
  onNavigateTab: (tab: any) => void;
}

export const PrototypeWalkthroughView: React.FC<PrototypeWalkthroughViewProps> = ({
  steps,
  onNavigateTab
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const step = steps[currentStepIndex];

  React.useEffect(() => {
    let timer: any = null;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentStepIndex((prev) => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 4000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, steps.length]);

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Walkthrough Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Sparkles className="w-48 h-48 text-amber-400" />
        </div>

        <div className="relative z-10 space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Capstone Prototype Walkthrough</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Meet Arjun: 30-Day Student Success Journey
          </h1>
          <p className="text-slate-300 text-sm leading-relaxed">
            Arjun is a 2nd-year CSE student at AICTE-affiliated college struggling with time management, a declining 6.8 GPA, and DSA anxiety. Step through ASSP's proactive interventions below.
          </p>

          {/* Player Controls */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-2 transition shadow-md"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-slate-950" />}
              <span>{isPlaying ? 'Pause Simulation' : 'Auto-Play 30-Day Walkthrough'}</span>
            </button>

            <button
              onClick={() => {
                setIsPlaying(false);
                setCurrentStepIndex(0);
              }}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs rounded-xl flex items-center gap-1.5 border border-slate-700 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Steps Timeline Navigation */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {steps.map((s, idx) => {
          const isActive = idx === currentStepIndex;
          const isPassed = idx < currentStepIndex;
          return (
            <button
              key={s.stepIndex}
              onClick={() => {
                setIsPlaying(false);
                setCurrentStepIndex(idx);
              }}
              className={`p-3 rounded-2xl border text-left transition flex flex-col justify-between ${
                isActive
                  ? 'bg-amber-50 border-amber-400 ring-2 ring-amber-400/30 text-slate-900 shadow-xs'
                  : isPassed
                  ? 'bg-slate-50 border-emerald-300 text-slate-700'
                  : 'bg-white border-slate-200 text-slate-400 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-bold">
                <span className={isActive ? 'text-amber-700' : isPassed ? 'text-emerald-700' : 'text-slate-400'}>
                  Step {s.stepIndex}
                </span>
                {isPassed && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
              </div>
              <div className="text-xs font-bold mt-1 line-clamp-1">{s.dayLabel.split(':')[0]}</div>
            </button>
          );
        })}
      </div>

      {/* Step Detail Active Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <span className="px-3 py-1 bg-amber-100 text-amber-900 font-extrabold text-xs rounded-full">
              {step.dayLabel}
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-2">{step.title}</h2>
            <p className="text-sm font-medium text-slate-500">{step.subtitle}</p>
          </div>

          <button
            onClick={() => onNavigateTab(step.highlightTab)}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition shadow-xs shrink-0"
          >
            <span>Explore in {step.highlightTab.toUpperCase()} Module</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Narrative Description */}
        <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200/80 text-sm text-slate-800 leading-relaxed font-medium">
          {step.storyDescription}
        </div>

        {/* Key Metrics Changed Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 bg-blue-50/70 border border-blue-200/80 rounded-2xl">
            <div className="flex items-center gap-1.5 text-xs font-bold text-blue-800">
              <TrendingUp className="w-4 h-4" />
              <span>GPA Level</span>
            </div>
            <div className="text-lg font-black text-blue-950 mt-1">{step.keyMetricsChanged.gpa}</div>
          </div>

          <div className="p-4 bg-emerald-50/70 border border-emerald-200/80 rounded-2xl">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
              <Brain className="w-4 h-4" />
              <span>Stress Level</span>
            </div>
            <div className="text-lg font-black text-emerald-950 mt-1">{step.keyMetricsChanged.stress}</div>
          </div>

          <div className="p-4 bg-amber-50/70 border border-amber-200/80 rounded-2xl">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
              <AlertTriangle className="w-4 h-4" />
              <span>Risk Metric</span>
            </div>
            <div className="text-lg font-black text-amber-950 mt-1">{step.keyMetricsChanged.risk}</div>
          </div>

          <div className="p-4 bg-purple-50/70 border border-purple-200/80 rounded-2xl">
            <div className="flex items-center gap-1.5 text-xs font-bold text-purple-800">
              <Briefcase className="w-4 h-4" />
              <span>Skill Profile</span>
            </div>
            <div className="text-xs font-bold text-purple-950 mt-1 line-clamp-2">
              {step.keyMetricsChanged.skills}
            </div>
          </div>
        </div>

        {/* Actions Executed List */}
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
            Automated Platform Actions Triggered
          </h3>
          <div className="space-y-2">
            {step.actionsDone.map((act, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs font-semibold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{act}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Walkthrough Controls */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <button
            disabled={currentStepIndex === 0}
            onClick={() => setCurrentStepIndex((p) => p - 1)}
            className="px-4 py-2 text-xs font-bold text-slate-700 bg-slate-100 rounded-xl hover:bg-slate-200 disabled:opacity-40 transition"
          >
            Previous Step
          </button>

          {currentStepIndex < steps.length - 1 ? (
            <button
              onClick={() => setCurrentStepIndex((p) => p + 1)}
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs rounded-xl flex items-center gap-1.5 transition shadow-xs"
            >
              <span>Next Step ({steps[currentStepIndex + 1].dayLabel.split(':')[0]})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <div className="flex items-center gap-2 text-emerald-700 font-extrabold text-xs">
              <Award className="w-5 h-5 text-emerald-600" />
              <span>30-Day Walkthrough Completed!</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
