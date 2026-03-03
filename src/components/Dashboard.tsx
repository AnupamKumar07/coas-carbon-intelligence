import { motion } from 'framer-motion';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import {
  Activity, Leaf, TrendingDown, Target, Zap, Server, Factory,
  Truck, FileText, CheckCircle2, AlertCircle
} from 'lucide-react';

const kpis = [
  {
    title: 'Total Emissions',
    value: '1,420',
    unit: 'tCO₂e',
    trend: '-12.4%',
    trendUp: false,
    icon: Factory,
    color: 'emerald'
  },
  {
    title: 'Offsets Purchased',
    value: '950',
    unit: 'tCO₂e',
    trend: '+5.2%',
    trendUp: true,
    icon: Leaf,
    color: 'blue'
  },
  {
    title: 'Net Carbon Balance',
    value: '470',
    unit: 'tCO₂e',
    trend: '-24.0%',
    trendUp: false,
    icon: Activity,
    color: 'indigo'
  },
  {
    title: 'Sustainability Score',
    value: '94',
    unit: '/100',
    trend: '+2.1',
    trendUp: true,
    icon: Target,
    color: 'emerald'
  }
];

const emissionsData = [
  { name: 'Jan', scope1: 400, scope2: 240, scope3: 2400 },
  { name: 'Feb', scope1: 300, scope2: 139, scope3: 2210 },
  { name: 'Mar', scope1: 200, scope2: 980, scope3: 2290 },
  { name: 'Apr', scope1: 278, scope2: 390, scope3: 2000 },
  { name: 'May', scope1: 189, scope2: 480, scope3: 2181 },
  { name: 'Jun', scope1: 239, scope2: 380, scope3: 2500 },
  { name: 'Jul', scope1: 349, scope2: 430, scope3: 2100 },
  { name: 'Aug', scope1: 200, scope2: 300, scope3: 1900 },
  { name: 'Sep', scope1: 278, scope2: 200, scope3: 1800 },
  { name: 'Oct', scope1: 189, scope2: 278, scope3: 1600 },
  { name: 'Nov', scope1: 239, scope2: 189, scope3: 1400 },
  { name: 'Dec', scope1: 150, scope2: 150, scope3: 1200 },
];

const scopeData = [
  { name: 'Scope 1', value: 28, color: '#34d399' }, // emerald-400
  { name: 'Scope 2', value: 41, color: '#60a5fa' }, // blue-400
  { name: 'Scope 3', value: 31, color: '#818cf8' }, // indigo-400
];

const activities = [
  {
    id: 1,
    title: 'Offset Purchased',
    desc: '500 tCO₂e from Amazon Reforestation Project',
    time: '2 hours ago',
    icon: Leaf,
    color: 'emerald'
  },
  {
    id: 2,
    title: 'Report Generated',
    desc: 'Q3 ESG Compliance Report exported by John Doe',
    time: '5 hours ago',
    icon: FileText,
    color: 'blue'
  },
  {
    id: 3,
    title: 'System Alert',
    desc: 'Unusual energy spike detected in Facility B',
    time: '1 day ago',
    icon: AlertCircle,
    color: 'rose'
  },
  {
    id: 4,
    title: 'Audit Confirmed',
    desc: 'Annual carbon audit verified by third party',
    time: '2 days ago',
    icon: CheckCircle2,
    color: 'emerald'
  }
];

export function Dashboard() {
  return (
    <div className="flex flex-col gap-6">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-2">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <span className="inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
            Carbon Intelligence OS
          </div>
          <h2 className="text-3xl tracking-tight font-bold text-white">Dashboard Overview</h2>
          <p className="text-slate-400 mt-1">Real-time telemetry and AI-driven carbon analytics.</p>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => (
          <motion.div
            key={kpi.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white/[0.02] border border-white/5 rounded-xl p-5 hover:bg-white/[0.04] transition-colors flex flex-col justify-between"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-lg bg-${kpi.color}-500/10 text-${kpi.color}-400`}>
                <kpi.icon className="w-5 h-5" />
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded ${kpi.trendUp ? (kpi.color === 'emerald' ? 'text-emerald-400 bg-emerald-500/10' : 'text-blue-400 bg-blue-500/10') : 'text-emerald-400 bg-emerald-500/10'}`}>
                {kpi.trend}
              </span>
            </div>
            <div>
              <h4 className="text-sm font-medium text-slate-400 mb-1">{kpi.title}</h4>
              <div className="text-2xl font-bold text-white tracking-tight">
                {kpi.value} <span className="text-sm font-normal text-slate-500">{kpi.unit}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Main Chart Area */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 bg-white/[0.02] border border-white/5 rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-semibold text-white">Emissions Trend</h3>
              <p className="text-sm text-slate-400">Trailing 12 months across all scopes</p>
            </div>
            <select className="bg-[#030712] border border-white/10 text-slate-300 text-sm rounded-lg px-3 py-1.5 outline-none focus:border-emerald-500/50">
              <option>Last 12 Months</option>
              <option>Year to Date</option>
              <option>All Time</option>
            </select>
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={emissionsData}>
                <defs>
                  <linearGradient id="colorScope1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#34d399" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorScope2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="name" stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val / 1000}k`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(5, 11, 20, 0.9)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                  itemStyle={{ color: '#e2e8f0' }}
                />
                <Area type="monotone" dataKey="scope3" stackId="1" stroke="#818cf8" fill="transparent" strokeWidth={2} />
                <Area type="monotone" dataKey="scope2" stackId="1" stroke="#60a5fa" fill="url(#colorScope2)" strokeWidth={2} />
                <Area type="monotone" dataKey="scope1" stackId="1" stroke="#34d399" fill="url(#colorScope1)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Right Column: AI Insights & Scope Breakdown */}
        <div className="flex flex-col gap-6">

          {/* AI Insights */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/[0.02] border border-emerald-500/20 rounded-xl p-6 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-[40px] rounded-full group-hover:bg-emerald-500/20 transition-colors" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-emerald-400" />
                <h3 className="font-semibold text-white">AI Insight</h3>
              </div>
              <p className="text-slate-300 leading-relaxed text-sm mb-4">
                <strong className="text-emerald-400 font-medium">8% reduction opportunity detected</strong> in EU logistics lane by optimizing route distribution to electric fleets.
              </p>
              <button className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1">
                View Analysis Proposal &rarr;
              </button>
            </div>
          </motion.div>

          {/* Scope Breakdown */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white/[0.02] border border-white/5 rounded-xl p-6 flex-1"
          >
            <h3 className="text-lg font-semibold text-white mb-6">Scope Breakdown</h3>
            <div className="h-[180px] w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={scopeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="none"
                  >
                    {scopeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(5, 11, 20, 0.9)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              {/* Center Donut Text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-bold text-white">100%</span>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider">Total</span>
              </div>
            </div>

            <div className="flex justify-between items-center mt-4 px-2">
              {scopeData.map(scope => (
                <div key={scope.name} className="flex flex-col items-center gap-1">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: scope.color }} />
                    <span className="text-xs text-slate-400">{scope.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-white">{scope.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

      </div>

      {/* Activity Feed */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-white/[0.02] border border-white/5 rounded-xl p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-6">Recent Activity</h3>
        <div className="flex flex-col gap-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-4 p-3 rounded-lg hover:bg-white/[0.02] transition-colors">
              <div className={`p-2 rounded-lg bg-${activity.color}-500/10 text-${activity.color}-400 mt-0.5`}>
                <activity.icon className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h4 className="text-sm font-medium text-slate-200">{activity.title}</h4>
                  <span className="text-xs text-slate-500">{activity.time}</span>
                </div>
                <p className="text-sm text-slate-400 mt-1">{activity.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

    </div>
  );
}