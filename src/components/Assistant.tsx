import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bot, Send, User, RotateCcw, Zap, Target,
  BarChart, FileText, Settings, Plus, MessageSquare
} from 'lucide-react';

const history = [
  { id: 1, title: "Scope 3 Logistics Analysis", time: "2h ago" },
  { id: 2, title: "Q3 Emissions Report Draft", time: "Yesterday" },
  { id: 3, title: "EU CSRD Compliance Gap", time: "Oct 12" },
  { id: 4, title: "Offset Procurement Strategy", time: "Oct 05" },
];

const quickPrompts = [
  { icon: Target, text: "Reduce my Scope 2 emissions", color: "blue" },
  { icon: FileText, text: "Generate quarterly ESG report", color: "emerald" },
  { icon: Zap, text: "Suggest renewable transition strategy", color: "amber" },
  { icon: BarChart, text: "Explain my carbon footprint spike", color: "indigo" }
];

export function Assistant() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hello. I am the COAS Carbon Intelligence Assistant. I am analyzing your organization\'s current telemetry streams. How can I help you optimize your emissions today?'
    }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim()) return;

    // Add user message
    setMessages(prev => [...prev, { role: 'user', content: input }]);
    const currentInput = input;
    setInput('');

    // Mock AI response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `I've analyzed your telemetry regarding "${currentInput}". \n\nCurrently, your Scope 2 emissions are tracking 14% higher than last quarter. I recommend initiating a Renewable Energy Certificate (REC) purchase via our EcoMarket to offset this gap and remain compliant with your SBTi targets.`
      }]);
    }, 1200);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">

      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
          <span className="inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
          Copilot Active
        </div>
      </div>

      <div className="flex-1 bg-[#050B14] border border-white/5 rounded-2xl overflow-hidden flex flex-col md:flex-row shadow-2xl relative z-10">

        {/* Left Sidebar (History & Settings) */}
        <div className="w-full md:w-64 lg:w-72 border-r border-white/5 bg-[#030712] flex flex-col flex-shrink-0">
          <div className="p-4 border-b border-white/5">
            <button className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-semibold transition-colors text-sm">
              <Plus className="w-4 h-4" />
              New Analysis
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-2 py-4 custom-scrollbar">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 mb-3">Recent Chats</h3>
            <div className="flex flex-col gap-1">
              {history.map(chat => (
                <button key={chat.id} className="text-left w-full px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors group flex items-start gap-2.5">
                  <MessageSquare className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 mt-0.5 shrink-0 transition-colors" />
                  <div className="flex flex-col overflow-hidden">
                    <span className="text-sm text-slate-300 truncate group-hover:text-white transition-colors">{chat.title}</span>
                    <span className="text-[10px] text-slate-500">{chat.time}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 border-t border-white/5">
            <button className="flex items-center gap-3 w-full px-3 py-2 rounded-lg hover:bg-white/5 transition-colors text-sm text-slate-400 hover:text-white">
              <Settings className="w-4 h-4" />
              Assistant Settings
            </button>
          </div>
        </div>

        {/* Right Content (Chat window) */}
        <div className="flex-1 flex flex-col bg-[#050B14]">
          <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar scroll-smooth">
            {messages.length === 1 && (
              <div className="h-full flex flex-col items-center justify-center max-w-2xl mx-auto opacity-80">
                <div className="w-20 h-20 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6 shadow-[0_0_50px_rgba(16,185,129,0.1)]">
                  <Bot className="w-10 h-10 text-emerald-400" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2 text-center">Carbon Intelligence AI</h2>
                <p className="text-slate-400 text-center mb-10">Ask me anything about your emissions telemetry, compliance gaps, or offset strategy.</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                  {quickPrompts.map((prompt, i) => (
                    <button
                      key={i}
                      onClick={() => setInput(prompt.text)}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 hover:bg-white/[0.04] transition-all text-left group"
                    >
                      <div className={`p-2 rounded-lg bg-${prompt.color}-500/10 text-${prompt.color}-400 group-hover:scale-110 transition-transform`}>
                        <prompt.icon className="w-4 h-4" />
                      </div>
                      <span className="text-sm text-slate-300 group-hover:text-white">{prompt.text}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="max-w-3xl mx-auto flex flex-col gap-6 pb-4">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-start gap-4 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${message.role === 'assistant'
                    ? 'bg-emerald-500/10 border border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.1)]'
                    : 'bg-blue-500/20 border border-blue-500/30'
                    }`}>
                    {message.role === 'assistant' ? (
                      <Bot className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <User className="w-5 h-5 text-blue-400" />
                    )}
                  </div>

                  <div className={`flex flex-col max-w-[80%] ${message.role === 'user' ? 'items-end' : 'items-start'}`}>
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 mb-1 px-1">
                      {message.role === 'assistant' ? 'Carbon Intelligence Model' : 'John Doe'}
                    </span>
                    <div className={`px-5 py-3.5 rounded-2xl text-sm leading-relaxed ${message.role === 'user'
                      ? 'bg-blue-600/20 text-blue-50 border border-blue-500/30 rounded-tr-sm'
                      : 'bg-white/5 text-slate-200 border border-white/10 rounded-tl-sm shadow-xl'
                      }`}>
                      {message.content}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="p-4 md:p-6 bg-[#030712] border-t border-white/5 shrink-0">
            <form onSubmit={handleSend} className="max-w-4xl mx-auto relative">
              <button type="button" className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors">
                <RotateCcw className="w-5 h-5 hidden sm:block" />
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Carbon Intelligence to analyze your dashboard..."
                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-4 sm:pl-12 pr-14 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 shadow-inner"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:bg-white/5 disabled:text-slate-600 text-black flex items-center justify-center transition-colors"
                title="Send Message"
              >
                <Send className="w-4 h-4 ml-0.5" />
              </button>
            </form>
            <p className="text-center text-[10px] text-slate-500 mt-3 font-medium">
              COAS AI may produce inaccurate data regarding precise telemetry. Please verify compliance outputs with certified ESG auditors.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}