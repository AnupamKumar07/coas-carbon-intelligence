import { motion } from 'framer-motion';

export function AIEngineSpotlight() {
    return (
        <section className="py-[120px] w-full relative z-20 overflow-hidden">
            <div className="max-w-[1200px] mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">

                    {/* Left Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col justify-center"
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-6 w-fit">
                            <span className="inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            Engine Active
                        </div>

                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-[1.15]">
                            Powered by Intelligent <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400">Carbon Intelligence</span>
                        </h2>

                        <p className="text-lg text-[#A0AEC0] leading-relaxed max-w-lg">
                            Our machine learning models analyze emissions patterns, predict reduction opportunities, and optimize offset allocation for maximum environmental impact.
                        </p>
                    </motion.div>

                    {/* Right Visual / Dashboard Placeholder */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.8 }}
                        className="relative w-full aspect-[4/3] lg:aspect-square max-w-[500px] mx-auto lg:ml-auto"
                    >
                        {/* Soft Glowing Backing */}
                        <div className="absolute inset-0 bg-emerald-500/5 blur-[100px] rounded-full mix-blend-screen" />

                        {/* Dashboard Mock Window */}
                        <div className="relative w-full h-full rounded-2xl border border-emerald-500/20 bg-black/40 backdrop-blur-xl shadow-[0_0_50px_rgba(16,185,129,0.05)] overflow-hidden flex flex-col">
                            {/* Top Navbar / Badge Header */}
                            <div className="h-10 border-b border-white/5 bg-white/5 flex items-center justify-between px-4">
                                <div className="flex gap-2">
                                    <div className="w-2.5 h-2.5 rounded-full bg-red-400/20" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400/20" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-green-400/20" />
                                </div>
                                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 font-bold" />
                                    <span className="text-[10px] font-medium text-emerald-400 uppercase tracking-wider">AI Confidence Score: 94.2%</span>
                                </div>
                            </div>

                            {/* Window Body (Realistic Data) */}
                            <div className="flex-1 p-5 flex flex-col gap-4 overflow-hidden">

                                {/* Top Panel (Main Metric) */}
                                <div className="w-full bg-white/[0.02] border border-white/5 rounded-xl p-4 flex justify-between items-end relative overflow-hidden group hover:bg-white/[0.04] transition-colors">
                                    <div className="relative z-10">
                                        <h4 className="text-xs font-medium text-[#A0AEC0] mb-1">Total Emissions (Last 30 Days)</h4>
                                        <div className="text-2xl font-bold text-white tracking-tight mb-1">1,284 <span className="text-sm font-normal text-white/50">tCO₂e</span></div>
                                        <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-medium">
                                            <span>↓ 12.4% vs previous month</span>
                                        </div>
                                    </div>
                                    {/* Mock Trend Chart (CSS only) */}
                                    <div className="relative z-10 w-24 h-10 flex items-end justify-between gap-1 opacity-80">
                                        {[40, 50, 45, 60, 55, 30, 25, 20].map((h, i) => (
                                            <div key={i} className="w-2 bg-emerald-500/20 rounded-t-sm transition-all duration-1000" style={{ height: `${h}%` }}>
                                                <div className="w-full bg-emerald-400 rounded-t-sm" style={{ height: '2px' }} />
                                            </div>
                                        ))}
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-500/[0.03] to-emerald-500/[0.08]" />
                                </div>

                                {/* Middle Row (Split Cards) */}
                                <div className="flex gap-4 h-[120px]">

                                    {/* Left Card: Breakdown */}
                                    <div className="flex-1 bg-white/[0.02] border border-white/5 rounded-xl p-4 hover:bg-white/[0.04] transition-colors flex flex-col justify-between">
                                        <h4 className="text-[11px] font-medium text-[#A0AEC0] uppercase tracking-wider mb-2">Emission Breakdown</h4>
                                        <div className="space-y-2.5">
                                            <div className="flex items-center justify-between text-xs">
                                                <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> <span className="text-white/80">Scope 1</span></div>
                                                <span className="font-semibold text-white">28%</span>
                                            </div>
                                            <div className="flex items-center justify-between text-xs">
                                                <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-blue-400" /> <span className="text-white/80">Scope 2</span></div>
                                                <span className="font-semibold text-white">41%</span>
                                            </div>
                                            <div className="flex items-center justify-between text-xs">
                                                <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-emerald-400/40" /> <span className="text-white/80">Scope 3</span></div>
                                                <span className="font-semibold text-white">31%</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right Card: Reduction Opportunities */}
                                    <div className="flex-1 bg-white/[0.02] border border-white/5 rounded-xl p-4 hover:bg-white/[0.04] transition-colors flex flex-col justify-between relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-[40px] rounded-full" />
                                        <h4 className="text-[11px] font-medium text-[#A0AEC0] uppercase tracking-wider mb-2 relative z-10">Reduction Pipeline</h4>
                                        <div className="space-y-2 relative z-10">
                                            <div className="flex items-center justify-between text-xs bg-white/[0.02] rounded px-2 py-1">
                                                <span className="text-white/70">Energy Opt.</span>
                                                <span className="text-emerald-400 font-medium">-8%</span>
                                            </div>
                                            <div className="flex items-center justify-between text-xs bg-white/[0.02] rounded px-2 py-1">
                                                <span className="text-white/70">Logistics Efficiency</span>
                                                <span className="text-emerald-400 font-medium">-5%</span>
                                            </div>
                                            <div className="flex items-center justify-between text-xs bg-white/[0.02] rounded px-2 py-1">
                                                <span className="text-white/70">Renewable Shift</span>
                                                <span className="text-emerald-400 font-medium">-14%</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Bottom Panel: Offset Allocation */}
                                <div className="w-full flex-1 bg-white/[0.02] border border-white/5 rounded-xl p-4 flex flex-col justify-center">
                                    <div className="flex justify-between items-end mb-3">
                                        <h4 className="text-[11px] font-medium text-[#A0AEC0] uppercase tracking-wider">Offset Allocation Summary</h4>
                                        <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">74% Neutralized</span>
                                    </div>

                                    {/* Progress Bar */}
                                    <div className="w-full h-1.5 bg-white/5 rounded-full mb-4 overflow-hidden">
                                        <div className="h-full bg-gradient-to-r from-emerald-500 to-blue-400 w-[74%] rounded-full relative">
                                            <div className="absolute inset-0 bg-white/20 w-full animate-[shimmer_2s_infinite]" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)' }} />
                                        </div>
                                    </div>

                                    {/* Metrics Footer */}
                                    <div className="flex justify-between items-center text-[11px]">
                                        <div className="flex flex-col">
                                            <span className="text-[#A0AEC0] mb-0.5">Purchased</span>
                                            <span className="text-white font-medium">950 <span className="text-white/40">tCO₂e</span></span>
                                        </div>
                                        <div className="w-px h-6 bg-white/10" />
                                        <div className="flex flex-col">
                                            <span className="text-[#A0AEC0] mb-0.5">Remaining Balance</span>
                                            <span className="text-white font-medium">334 <span className="text-white/40">tCO₂e</span></span>
                                        </div>
                                        <div className="w-px h-6 bg-white/10" />
                                        <div className="flex flex-col text-right">
                                            <span className="text-[#A0AEC0] mb-0.5">Projects Supported</span>
                                            <span className="text-white font-medium">12 <span className="text-white/40">Verified</span></span>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
