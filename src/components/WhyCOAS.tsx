import { motion } from 'framer-motion';
import { Brain, ShieldCheck, Cable } from 'lucide-react';

const features = [
    {
        icon: Brain,
        title: 'AI-Powered Insights',
        description: 'Advanced predictive carbon modeling.',
    },
    {
        icon: ShieldCheck,
        title: 'Verified Offset Marketplace',
        description: 'Transparent, blockchain-verified projects.',
    },
    {
        icon: Cable,
        title: 'Enterprise API Integration',
        description: 'Plug into existing systems seamlessly.',
    },
];

export function WhyCOAS() {
    return (
        <section className="py-[120px] w-full relative z-20">
            <div className="max-w-[1200px] mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                        Built for Modern Climate Leaders
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                            className="flex flex-col items-center text-center"
                        >
                            <div className="mb-6">
                                <feature.icon className="w-10 h-10 text-[#A0AEC0] opacity-80" strokeWidth={1.5} />
                            </div>
                            <h3 className="text-xl md:text-2xl font-semibold mb-4 text-white">
                                {feature.title}
                            </h3>
                            <p className="text-lg text-[#A0A0A0] leading-relaxed max-w-sm">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
