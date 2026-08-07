import React, { useState } from 'react';
import {
  StudentProfile,
  AcademicSubject,
  StudyResource,
  StudyScheduleItem,
  ChatMessage
} from '../types';
import {
  Send,
  Sparkles,
  CheckCircle2,
  Calendar,
  Clock,
  ExternalLink,
  Bot,
  User,
  Eye,
  RefreshCw,
  TrendingUp,
  Cpu,
  BookOpen
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend
} from 'recharts';

interface AcademicCoachingViewProps {
  student: StudentProfile;
  subjects: AcademicSubject[];
  resources: StudyResource[];
  schedule: StudyScheduleItem[];
  userApiKey: string;
  initialPrompt?: string;
}

export const AcademicCoachingView: React.FC<AcademicCoachingViewProps> = ({
  student,
  subjects,
  resources,
  schedule: initialSchedule,
  userApiKey,
  initialPrompt
}) => {
  const [scheduleState, setScheduleState] = useState(initialSchedule);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-1',
      sender: 'assistant',
      text: `Hello ${student.name}! I am your **ASSP AI Tutor**. Based on your **${student.learningStyle}** learning style and current **Data Structures (CS401)** score, I have prepared step-by-step guidance for linked lists, calculus integration, and exam review. What would you like to explore?`,
      timestamp: '10:00 AM',
      provider: 'ASSP Smart AI Engine'
    }
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Trigger initial prompt if passed from dashboard
  React.useEffect(() => {
    if (initialPrompt && initialPrompt.trim()) {
      handleSendMessage(initialPrompt);
    }
  }, [initialPrompt]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputMsg;
    if (!query.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMsg('');
    setIsLoading(true);

    try {
      const formattedHistory = messages.slice(-4).map((m) => ({
        role: m.sender === 'user' ? 'user' : 'assistant',
        content: m.text
      }));

      formattedHistory.push({ role: 'user', content: query });

      const res = await fetch('/api/groq/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: formattedHistory,
          apiKey: userApiKey || undefined
        })
      });

      const data = await res.json();
      const botReply: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: data.response || 'I am processing your query. Please try again.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        provider: data.provider === 'groq-api' ? 'Groq Llama-3.3' : 'Smart Domain Engine'
      };

      setMessages((prev) => [...prev, botReply]);
    } catch (err: any) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'assistant',
          text: 'I ran into an issue reaching the server. Please check your network or Groq settings.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleScheduleItem = (id: string) => {
    setScheduleState((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const gpaTrendData = [
    { semester: 'Sem 1', studentGpa: 6.2, classAvg: 7.0 },
    { semester: 'Sem 2', studentGpa: 6.5, classAvg: 7.1 },
    { semester: 'Sem 3', studentGpa: 6.8, classAvg: 7.1 },
    { semester: 'Sem 4 (Current)', studentGpa: 7.4, classAvg: 7.2 },
    { semester: 'Sem 5 (Target)', studentGpa: 8.5, classAvg: 7.3 }
  ];

  const subjectScoresData = subjects.map((sub) => ({
    name: sub.code,
    score: sub.scorePercent,
    target: 80
  }));

  const presetChips = [
    'Explain calculus integration step-by-step',
    'How do linked lists work in DSA?',
    'What is the LIATE rule for integration?',
    'Generate a weekly visual study schedule'
  ];

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      {/* Title Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-amber-100 text-amber-800 rounded-xl">
              <BookOpen className="w-5 h-5" />
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900">AI Academic Coaching Panel</h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Adaptive tutor, GPA trend analytics, VARK learning style adaptation & schedule
          </p>
        </div>

        {/* VARK Learning Style Badge */}
        <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl flex items-center gap-3 shrink-0">
          <Eye className="w-5 h-5 text-amber-600" />
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
              Primary Learning Style
            </div>
            <div className="text-sm font-black text-amber-950">
              Visual Learner (45%)
            </div>
          </div>
        </div>
      </div>

      {/* Grid: AI Tutor Chat + VARK Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Chat with AI Tutor */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-xs flex flex-col h-[560px] overflow-hidden">
          {/* Chat Header */}
          <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-amber-400 text-slate-950 rounded-xl font-bold">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-bold text-sm">AI Tutor (Groq Powered)</h2>
                <p className="text-[11px] text-slate-300">
                  Step-by-step calculus, DSA, & syllabus breakdowns
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-amber-300 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
              <Cpu className="w-3.5 h-3.5" />
              <span>{userApiKey ? 'Groq Llama-3.3' : 'Smart Domain AI'}</span>
            </div>
          </div>

          {/* Chat Messages Body */}
          <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-50/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-[85%] ${
                  msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                    msg.sender === 'user'
                      ? 'bg-slate-900 text-white font-bold'
                      : 'bg-amber-400 text-slate-950 font-bold'
                  }`}
                >
                  {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div className="space-y-1">
                  <div
                    className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-line shadow-xs ${
                      msg.sender === 'user'
                        ? 'bg-slate-900 text-white rounded-tr-none'
                        : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-slate-400 px-1">
                    <span>{msg.timestamp}</span>
                    {msg.provider && (
                      <>
                        <span>•</span>
                        <span className="text-amber-600 font-semibold">{msg.provider}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 max-w-[80%]">
                <div className="w-8 h-8 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center">
                  <Bot className="w-4 h-4 animate-bounce" />
                </div>
                <div className="p-3 bg-white border border-slate-200 rounded-2xl text-xs text-slate-500 font-medium flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500 animate-spin" />
                  <span>AI Tutor is formulating response...</span>
                </div>
              </div>
            )}
          </div>

          {/* Quick Preset Chips */}
          <div className="px-6 py-2 bg-slate-100 border-t border-slate-200 flex gap-2 overflow-x-auto scrollbar-none">
            {presetChips.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(chip)}
                className="px-3 py-1 bg-white hover:bg-amber-50 border border-slate-300 rounded-full text-[11px] font-semibold text-slate-700 hover:text-amber-900 whitespace-nowrap transition shadow-2xs"
              >
                + {chip}
              </button>
            ))}
          </div>

          {/* Chat Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-4 bg-white border-t border-slate-200 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask AI Tutor anything (e.g. calculus integration, linked list memory)..."
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
            <button
              type="submit"
              disabled={isLoading || !inputMsg.trim()}
              className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-xs rounded-xl flex items-center gap-1.5 transition disabled:opacity-40"
            >
              <span>Send</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* Right 1 Col: VARK Learning Style Analysis & Resource Recommender */}
        <div className="space-y-6">
          {/* VARK Assessment Card */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Eye className="w-4 h-4 text-amber-600" />
              <span>VARK Learning Style Profile</span>
            </h2>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-700">Visual (Flowcharts & Diagrams)</span>
                  <span className="text-amber-600 font-extrabold">45%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full rounded-full" style={{ width: '45%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-700">Kinesthetic (Interactive Labs)</span>
                  <span className="text-blue-600 font-extrabold">30%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-blue-500 h-full rounded-full" style={{ width: '30%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-700">Auditory (Peer Study Discussions)</span>
                  <span className="text-emerald-600 font-extrabold">15%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: '15%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-700">Reading / Writing</span>
                  <span className="text-purple-600 font-extrabold">10%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-purple-500 h-full rounded-full" style={{ width: '10%' }} />
                </div>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 pt-2 border-t border-slate-100">
              ⚡ <strong>Adaptive Rule:</strong> Platform prioritized diagrammatic flowcharts over dense text for Arjun.
            </p>
          </div>

          {/* Curated Resources */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-sm font-bold text-slate-900">Curated AICTE Study Resources</h2>

            <div className="space-y-3">
              {resources.map((res) => (
                <div
                  key={res.id}
                  className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1.5 hover:bg-slate-100/80 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-bold rounded-md">
                      {res.type} • {res.learningStyle}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">{res.duration}</span>
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 line-clamp-1">{res.title}</h3>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-500">{res.subject}</span>
                    <a
                      href={res.url}
                      onClick={(e) => {
                        e.preventDefault();
                        alert(`Opening resource: "${res.title}"`);
                      }}
                      className="text-amber-600 font-semibold flex items-center gap-1 hover:underline"
                    >
                      <span>Study</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Performance Graph Section (GPA Trend & Subject Bar Chart) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recharts Line Chart: GPA Progression */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <span>Semester GPA Progression</span>
              </h2>
              <p className="text-xs text-slate-500">Arjun's GPA trajectory vs Class Average</p>
            </div>
            <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-extrabold rounded-full">
              +0.6 Improvement
            </span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={gpaTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="semester" stroke="#64748b" fontSize={11} />
                <YAxis domain={[5, 10]} stroke="#64748b" fontSize={11} />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="studentGpa"
                  name="Arjun's GPA"
                  stroke="#d97706"
                  strokeWidth={3}
                  dot={{ r: 5, fill: '#d97706' }}
                />
                <Line
                  type="monotone"
                  dataKey="classAvg"
                  name="Class Average"
                  stroke="#64748b"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recharts Bar Chart: Subject Scores */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Subject-Wise Performance</h2>
              <p className="text-xs text-slate-500">Current quiz scores vs 80% Benchmark</p>
            </div>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectScoresData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                <YAxis domain={[0, 100]} stroke="#64748b" fontSize={11} />
                <Tooltip />
                <Legend />
                <Bar dataKey="score" name="Arjun's Score (%)" fill="#0284c7" radius={[6, 6, 0, 0]} />
                <Bar dataKey="target" name="Target Benchmark" fill="#cbd5e1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AI-Generated Weekly Study Schedule */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-amber-600" />
              <span>AI-Generated Weekly Study Schedule</span>
            </h2>
            <p className="text-xs text-slate-500">
              Drag or click items to toggle completion. Dynamic schedule refreshes weekly.
            </p>
          </div>

          <button
            onClick={() => alert('Refreshing AI Study Schedule based on recent quiz results...')}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl flex items-center gap-1.5 transition self-start sm:self-auto"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh Plan</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {scheduleState.map((item) => (
            <div
              key={item.id}
              onClick={() => toggleScheduleItem(item.id)}
              className={`p-4 rounded-2xl border cursor-pointer transition flex flex-col justify-between space-y-3 ${
                item.completed
                  ? 'bg-emerald-50/80 border-emerald-300 opacity-90'
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 bg-slate-900 text-white font-bold text-[10px] rounded-md">
                  {item.day}
                </span>
                <span className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-400" />
                  {item.time}
                </span>
              </div>

              <div>
                <div className="text-xs font-bold text-amber-700">{item.subject}</div>
                <div className="text-sm font-black text-slate-900 mt-0.5">{item.topic}</div>
                <p className="text-xs text-slate-600 mt-1">{item.activity}</p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="px-2 py-0.5 bg-slate-100 text-slate-700 text-[10px] font-bold rounded-md">
                  {item.learningStyle} Mode
                </span>
                <span
                  className={`flex items-center gap-1 text-xs font-bold ${
                    item.completed ? 'text-emerald-700' : 'text-slate-400'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{item.completed ? 'Completed' : 'Pending'}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
