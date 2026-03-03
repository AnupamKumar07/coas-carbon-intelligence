import { motion } from 'framer-motion';
import { Database, Cpu, Leaf, BarChart3 } from 'lucide-react';

const steps = [
    {
        icon: Database,
        title: 'Connect Your Data',
        description: 'Automatically integrate energy usage, supply chain, and operational data.',
    },
    {
        icon: Cpu,
        title: 'AI Emission Analysis',
        description: 'Our AI engine calculates carbon footprint in real-time.',
    },
    {
        icon: Leaf,
        title: 'Offset Smartly',
        description: 'Choose verified carbon credit projects from our marketplace.',
    },
    {
        icon: BarChart3,
        title: 'Track & Report',
        description: 'Download ESG-compliant sustainability reports instantly.',
    },
];

export function HowItWorks() {
    return (
        <section className="py-[120px] w-full relative z-20">
            <div className="max-w-[1200px] mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                        How Carbon Offset as a Service Works
                    </h2>
                    <p className="text-xl text-[#A0AEC0] max-w-2xl mx-auto">
                        A seamless 4-step process to achieve measurable climate impact.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="glass-card p-8 flex flex-col h-full group"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 group-hover:bg-emerald-500/20 transition-colors">
                                    <step.icon className="w-6 h-6 text-emerald-400" />
                                </div>
                                <span className="text-5xl font-bold text-white/5 group-hover:text-white/10 transition-colors">
                                    0{index + 1}
                                </span>
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-white">{step.title}</h3>
                            <p className="text-[#A0A0A0] leading-relaxed flex-grow">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
