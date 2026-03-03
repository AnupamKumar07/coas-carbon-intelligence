import { motion, useInView, useSpring, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

function AnimatedNumber({ value }: { value: number }) {
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const spring = useSpring(0, { duration: 2500, bounce: 0 });
    const display = useTransform(spring, (current) => Math.round(current).toLocaleString());

    useEffect(() => {
        if (isInView) {
            spring.set(value);
        }
    }, [isInView, spring, value]);

    return <motion.span ref={ref}>{display}</motion.span>;
}

export function ImpactCounter() {
    return (
        <section className="py-[120px] w-full relative z-20 bg-black/60 border-y border-white/5">
            <div className="max-w-[1200px] mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col items-center pt-8 md:pt-0"
                    >
                        <div className="text-6xl lg:text-7xl font-bold tracking-tighter text-white mb-4">
                            <AnimatedNumber value={2450} /><span className="text-emerald-400">T</span>
                        </div>
                        <p className="text-lg text-[#A0AEC0] font-medium tracking-wide uppercase">Total CO₂ Offset</p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="flex flex-col items-center pt-8 md:pt-0"
                    >
                        <div className="text-6xl lg:text-7xl font-bold tracking-tighter text-white mb-4">
                            <AnimatedNumber value={128} /><span className="text-emerald-400">+</span>
                        </div>
                        <p className="text-lg text-[#A0AEC0] font-medium tracking-wide uppercase">Projects Supported</p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex flex-col items-center pt-8 md:pt-0"
                    >
                        <div className="text-6xl lg:text-7xl font-bold tracking-tighter text-white mb-4">
                            <AnimatedNumber value={45} /><span className="text-blue-400">+</span>
                        </div>
                        <p className="text-lg text-[#A0AEC0] font-medium tracking-wide uppercase">Corporate Partners</p>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
