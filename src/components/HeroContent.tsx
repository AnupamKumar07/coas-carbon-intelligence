import { motion } from 'framer-motion';
import { ArrowRight, Leaf, Sparkles } from 'lucide-react';

export function HeroContent() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="flex flex-col justify-center text-left"
    >
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative"
      >
        <motion.div
          className="absolute -top-12 left-0"
          animate={{
            y: [0, -10, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Sparkles className="w-10 h-10 text-emerald-400 mb-4" />
        </motion.div>

        <h1
          className="font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400"
          style={{
            fontSize: 'clamp(42px, 5vw, 72px)',
            lineHeight: 1.1,
            letterSpacing: '-1px',
            maxWidth: '100%',
            overflowWrap: 'break-word',
          }}
        >
          Carbon Offset as a Service
        </h1>
        <p
          className="text-[#A0AEC0] mt-6"
          style={{
            maxWidth: '520px',
            lineHeight: 1.6,
            fontSize: '18px'
          }}
        >
          Join the sustainability revolution. Track, offset, and reduce your carbon footprint with AI-powered insights.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="flex flex-col sm:flex-row gap-6 mt-10"
      >
        <motion.button
          className="btn-primary"
          whileTap={{ scale: 0.98 }}
        >
          <span className="text-lg font-semibold">Get Started</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </motion.button>

        <motion.button
          className="btn-secondary group"
          whileTap={{ scale: 0.98 }}
        >
          <span className="text-lg font-semibold">Learn More</span>
          <Leaf className="w-5 h-5 group-hover:rotate-12 transition-transform" />
        </motion.button>
      </motion.div>

    </motion.div>
  );
}