import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users, MessageSquare, TrendingUp, Award,
  BookOpen, ChevronRight, MessageCircle, Heart, Share2, Globe
} from 'lucide-react';

const threads = [
  {
    id: 1,
    author: "Sarah Jenkins, ESG Director @ TechCorp",
    avatar: "SJ",
    title: "Navigating EU CSRD Compliance for 2025",
    preview: "What tools are you all using to aggregate Scope 3 logistics data for the new reporting standards?",
    tags: ["Compliance", "Scope 3", "EU CSRD"],
    replies: 24,
    likes: 89,
    time: "2h ago",
  },
  {
    id: 2,
    author: "David Chen, Head of Sustainability @ RetailCo",
    avatar: "DC",
    title: "Success with migrating to highly-rated Verra offsets?",
    preview: "We recently shifted 40% of our portfolio to Verra-certified Blue Carbon projects. Huge difference in verification speed.",
    tags: ["Offsets", "Verra", "Strategy"],
    replies: 12,
    likes: 45,
    time: "5h ago",
  },
  {
    id: 3,
    author: "Elena Rodriguez, Operations @ LogisticsHub",
    avatar: "ER",
    title: "Electric Fleet Transition - ROI timelines?",
    preview: "Has anyone built a reliable matrix for ROI on short-haul EV fleet transition? Our current model shows 4 years...",
    tags: ["EV Fleet", "ROI", "Transport"],
    replies: 56,
    likes: 132,
    time: "1d ago",
  }
];

const bestPractices = [
  {
    id: 1,
    title: "Automating Scope 2 Data Collection",
    category: "Data & Systems",
    reads: "1.2k",
    icon: Globe,
    color: "blue"
  },
  {
    id: 2,
    title: "Drafting an SBTi Commitment Letter",
    category: "Policy & Strategy",
    reads: "840",
    icon: BookOpen,
    color: "emerald"
  },
  {
    id: 3,
    title: "Evaluating Carbon Removal Credit Quality",
    category: "Offset Procurement",
    reads: "2.1k",
    icon: Award,
    color: "amber"
  }
];

const leaderboard = [
  { rank: 1, name: "DataFlow Systems", score: 98, trend: "up", reduced: "45,000t" },
  { rank: 2, name: "EcoRetail Partners", score: 95, trend: "up", reduced: "32,000t" },
  { rank: 3, name: "Global Logistics Ltd", score: 91, trend: "same", reduced: "28,500t" },
  { rank: 4, name: "TechNova Solutions", score: 88, trend: "up", reduced: "15,200t" },
  { rank: 5, name: "Horizon Manufacturing", score: 85, trend: "down", reduced: "12,000t" },
];

export function Community() {
  const [activeTab, setActiveTab] = useState("Discussions");

  return (
    <div className="flex flex-col gap-8">

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-2">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Users className="w-3.5 h-3.5 text-indigo-400" />
            Corporate Collaboration
          </div>
          <h2 className="text-3xl tracking-tight font-bold text-white">Sustainability Community</h2>
          <p className="text-slate-400 mt-1 max-w-xl">Share ESG best practices, debate compliance strategies, and network with climate leaders.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Main Content Area (Left/Center) */}
        <div className="lg:col-span-2 flex flex-col gap-6">

          {/* Custom Tabs */}
          <div className="flex gap-4 border-b border-white/10 pb-4">
            {["Discussions", "Case Studies", "Webinars"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-sm font-semibold transition-colors pb-4 -mb-4 border-b-2 ${activeTab === tab
                    ? 'border-emerald-400 text-emerald-400'
                    : 'border-transparent text-slate-400 hover:text-white'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Discussion Feed */}
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-lg font-semibold text-white">Trending Discussions</h3>
              <button className="text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20">
                + New Topic
              </button>
            </div>

            {threads.map((thread, i) => (
              <motion.div
                key={thread.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/[0.02] border border-white/5 rounded-xl p-5 hover:bg-white/[0.04] transition-colors group cursor-pointer"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center text-xs font-bold">
                      {thread.avatar}
                    </div>
                    <span className="text-xs text-slate-400">{thread.author}</span>
                  </div>
                  <span className="text-xs text-slate-500">{thread.time}</span>
                </div>

                <h4 className="text-lg font-bold text-white mb-2 leading-tight group-hover:text-emerald-400 transition-colors">
                  {thread.title}
                </h4>
                <p className="text-sm text-slate-400 mb-4 line-clamp-2">
                  {thread.preview}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex items-center gap-2">
                    {thread.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 rounded bg-white/5 text-[10px] text-slate-300 uppercase tracking-wider font-semibold">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 text-xs text-slate-400 font-medium">
                    <div className="flex items-center gap-1.5 hover:text-white transition-colors">
                      <MessageCircle className="w-4 h-4" />
                      {thread.replies}
                    </div>
                    <div className="flex items-center gap-1.5 hover:text-rose-400 transition-colors">
                      <Heart className="w-4 h-4" />
                      {thread.likes}
                    </div>
                    <div className="flex items-center gap-1.5 hover:text-blue-400 transition-colors">
                      <Share2 className="w-4 h-4" />
                      Share
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="flex flex-col gap-6">

          {/* Leaderboard Card */}
          <div className="bg-white/[0.02] border border-white/5 rounded-xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-[40px] rounded-full point-events-none" />
            <div className="flex items-center gap-2 mb-6 relative z-10">
              <Award className="w-5 h-5 text-amber-400" />
              <h3 className="font-semibold text-white">Impact Leaderboard</h3>
            </div>
            <div className="flex flex-col gap-4 relative z-10">
              {leaderboard.map((company, idx) => (
                <div key={company.name} className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold ${idx === 0 ? 'bg-amber-500/20 text-amber-400' :
                      idx === 1 ? 'bg-slate-300/20 text-slate-300' :
                        idx === 2 ? 'bg-amber-700/20 text-amber-700' :
                          'bg-white/5 text-slate-500'
                    }`}>
                    {company.rank}
                  </div>
                  <div className="flex-1 flex flex-col overflow-hidden">
                    <span className="text-sm font-medium text-white truncate">{company.name}</span>
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider">{company.reduced} CO₂ reduced</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-sm font-bold text-emerald-400">{company.score}</span>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300 transition-colors border border-white/5">
              View Full Rankings
            </button>
          </div>

          {/* Best Practices */}
          <div className="bg-white/[0.02] border border-white/5 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-6">
              <BookOpen className="w-5 h-5 text-emerald-400" />
              <h3 className="font-semibold text-white">Curated Best Practices</h3>
            </div>
            <div className="flex flex-col gap-4">
              {bestPractices.map((bp) => (
                <div key={bp.id} className="group cursor-pointer">
                  <span className={`text-[10px] uppercase tracking-wider font-semibold mb-1 block text-${bp.color}-400`}>
                    {bp.category}
                  </span>
                  <div className="flex items-start justify-between gap-4">
                    <h4 className="text-sm font-medium text-slate-300 leading-tight group-hover:text-white transition-colors">
                      {bp.title}
                    </h4>
                    <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-emerald-400 transition-colors shrink-0" />
                  </div>
                  <div className="w-full h-px bg-white/5 mt-4 group-last-of-type:hidden" />
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}