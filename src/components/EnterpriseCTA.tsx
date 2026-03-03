import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function EnterpriseCTA() {
    return (
        <section className="py-[120px] w-full relative z-20 overflow-hidden">
            <div className="max-w-[1000px] mx-auto px-6 relative">
                {/* Subtle Background Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-emerald-500/10 blur-[120px] rounded-full point-events-none" />

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} /* Premium easing */
                    className="relative z-10 text-center glass-card p-12 md:p-20 border border-white/10"
                >
                    <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-white leading-tight">
                        Ready to Lead the <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400">Sustainability Revolution?</span>
                    </h2>

                    <p className="text-xl md:text-2xl text-[#A0AEC0] mb-12 max-w-2xl mx-auto font-medium">
                        Transform compliance into competitive advantage. Stop tracking, start offsetting.
                    </p>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.98 }}
                        className="group relative inline-flex items-center justify-center px-10 py-5 font-bold text-white bg-white/5 border border-white/20 rounded-full overflow-hidden transition-all duration-500 hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:shadow-[0_0_40px_rgba(16,185,129,0.3)]"
                    >
                        <span className="relative z-10 flex items-center gap-2 text-lg">
                            Schedule Enterprise Demo
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </span>
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
}
