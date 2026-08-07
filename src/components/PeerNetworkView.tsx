import React, { useState } from 'react';
import { StudyGroup, Mentor } from '../types';
import {
  Users,
  UserCheck,
  Calendar,
  Clock,
  Sparkles,
  MessageSquare,
  Send,
  PlusCircle,
  CheckCircle2
} from 'lucide-react';

interface PeerNetworkViewProps {
  studyGroups: StudyGroup[];
  mentors: Mentor[];
  onToggleGroupJoin: (groupId: string) => void;
}

export const PeerNetworkView: React.FC<PeerNetworkViewProps> = ({
  studyGroups,
  mentors,
  onToggleGroupJoin
}) => {
  const [forumSubject, setForumSubject] = useState('Data Structures');
  const [forumPosts, setForumPosts] = useState([
    {
      id: 'p-1',
      author: 'Priya Patel (3rd Yr, 9.2 GPA)',
      text: 'Anyone facing issues tracing recursive stack frames in binary tree traversals? I generated a visual diagram on ASSP!',
      time: '10 mins ago',
      likes: 5
    },
    {
      id: 'p-2',
      author: 'Rohan Sharma (2nd Yr)',
      text: 'The Friday 6 PM study group is focusing on Linked List cycle detection using Floyd Algorithm. 1 spot left!',
      time: '25 mins ago',
      likes: 8
    }
  ]);
  const [newPostText, setNewPostText] = useState('');

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostText.trim()) return;
    setForumPosts((prev) => [
      {
        id: `p-${Date.now()}`,
        author: 'Arjun Kumar (You)',
        text: newPostText,
        time: 'Just now',
        likes: 0
      },
      ...prev
    ]);
    setNewPostText('');
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-amber-100 text-amber-800 rounded-xl">
              <Users className="w-5 h-5" />
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900">Intelligent Peer Support & Mentorship Network</h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Predictive partner matching using collaborative filtering based on learning styles and academic needs
          </p>
        </div>

        <button
          onClick={() => alert('Creating a new Peer Study Group...')}
          className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-xs rounded-xl flex items-center gap-1.5 transition shadow-xs shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Create Study Group</span>
        </button>
      </div>

      {/* Grid: Recommended Study Groups */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900">Recommended Peer Study Groups</h2>
          <p className="text-xs text-slate-500">
            Matched based on your Visual learning style & high-risk subjects
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {studyGroups.map((grp) => (
            <div
              key={grp.id}
              className={`p-5 rounded-2xl border transition flex flex-col justify-between space-y-4 ${
                grp.isJoined
                  ? 'bg-amber-50/80 border-amber-300 ring-2 ring-amber-300/30'
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 bg-slate-900 text-white font-bold text-[10px] rounded-md">
                    {grp.subject}
                  </span>
                  <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 font-extrabold text-[10px] rounded-full">
                    {grp.compatibilityScore}% AI Match
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900">{grp.name}</h3>
                <p className="text-xs text-slate-600 line-clamp-2">{grp.topic}</p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1.5 text-xs text-slate-700">
                <div className="flex items-center gap-1.5 font-semibold">
                  <Clock className="w-3.5 h-3.5 text-amber-600" />
                  <span>{grp.meetingTime}</span>
                </div>
                <div className="flex justify-between text-[11px] text-slate-500">
                  <span>Host: {grp.hostName} ({grp.hostGpa} GPA)</span>
                  <span>{grp.membersCount}/{grp.maxMembers} Members</span>
                </div>
              </div>

              <button
                onClick={() => onToggleGroupJoin(grp.id)}
                className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition ${
                  grp.isJoined
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                {grp.isJoined ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                    <span>Joined • View Group Chat</span>
                  </>
                ) : (
                  <>
                    <Users className="w-4 h-4" />
                    <span>Join Study Group</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Grid: 1-on-1 Mentor Connection */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-amber-600" />
            <span>1-on-1 Senior Mentor Connection</span>
          </h2>
          <p className="text-xs text-slate-500">Get guidance from high-performing 3rd & 4th year seniors</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {mentors.map((men) => (
            <div
              key={men.id}
              className="p-5 bg-slate-900 text-white rounded-2xl border border-slate-800 shadow-md space-y-4"
            >
              <div className="flex items-center gap-3">
                <img
                  src={men.avatar}
                  alt={men.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-amber-400 shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm text-white">{men.name}</h3>
                    <span className="px-2 py-0.5 bg-amber-400 text-slate-950 font-extrabold text-[10px] rounded-md">
                      {men.compatibilityScore}% Compatibility
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">
                    {men.year} {men.branch} • <strong className="text-amber-300">{men.gpa} GPA</strong>
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed italic">"{men.bio}"</p>

              <div className="flex flex-wrap gap-1.5">
                {men.topSkills.map((sk, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 bg-slate-800 text-slate-200 text-[10px] font-semibold rounded-md border border-slate-700"
                  >
                    {sk}
                  </span>
                ))}
              </div>

              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">Slot: {men.availableSlot}</span>
                <button
                  onClick={() => alert(`Booking 1-on-1 mentoring slot with ${men.name}...`)}
                  className="px-3.5 py-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl transition"
                >
                  Book 1-on-1 Session
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Discussion Forum */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-amber-600" />
              <span>Subject Discussion Forum & Q&A</span>
            </h2>
            <p className="text-xs text-slate-500">Ask peers or mentors about tough coursework problems</p>
          </div>

          <select
            value={forumSubject}
            onChange={(e) => setForumSubject(e.target.value)}
            className="px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800"
          >
            <option value="Data Structures">Data Structures & Algorithms</option>
            <option value="Calculus">Engineering Mathematics</option>
            <option value="Operating Systems">Operating Systems</option>
          </select>
        </div>

        <form onSubmit={handlePostSubmit} className="flex gap-2">
          <input
            type="text"
            placeholder="Post a query to the peer network..."
            value={newPostText}
            onChange={(e) => setNewPostText(e.target.value)}
            className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
          />
          <button
            type="submit"
            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition"
          >
            <span>Post</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>

        <div className="space-y-3">
          {forumPosts.map((post) => (
            <div key={post.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">{post.author}</span>
                <span className="text-[10px] text-slate-400">{post.time}</span>
              </div>
              <p className="text-xs text-slate-700">{post.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
