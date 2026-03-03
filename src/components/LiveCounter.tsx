import { motion, useAnimation, animate } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import { Leaf, Wind, Droplets, Sun } from 'lucide-react';

const metrics = [
  { icon: Leaf, label: 'CO₂ Offset Today', unit: 'kg', color: 'text-emerald-400', baseValue: 125000 },
  { icon: Wind, label: 'Clean Energy Generated', unit: 'kWh', color: 'text-blue-400', baseValue: 840000 },
  { icon: Droplets, label: 'Water Saved', unit: 'L', color: 'text-cyan-400', baseValue: 3200000 },
  { icon: Sun, label: 'Solar Power Used', unit: 'kWh', color: 'text-yellow-400', baseValue: 450000 }
];

function AnimatedNumber({ value }: { value: number }) {
  const nodeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = nodeRef.current;
    if (node) {
      const controls = animate(0, value, {
        duration: 2.5,
        ease: [0.32, 0.72, 0, 1],
        onUpdate(v) {
          node.textContent = Math.floor(v).toLocaleString();
        },
      });
      return () => controls.stop();
    }
  }, [value]);

  return <span ref={nodeRef} />;
}

export function LiveCounter() {
  const [actualValues, setActualValues] = useState(metrics.map(m => m.baseValue));
  const controls = useAnimation();

  useEffect(() => {
    // Start slight live incrementing after initial animation
    const timeout = setTimeout(() => {
      const intervals = metrics.map((_, index) => {
        return setInterval(() => {
          setActualValues(prev => {
            const next = [...prev];
            next[index] += Math.floor(Math.random() * 5) + 1;
            return next;
          });
        }, 2000 + index * 500);
      });
      return () => intervals.forEach(clearInterval);
    }, 3000);

    controls.start({
      y: [0, -10, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    });

    return () => clearTimeout(timeout);
  }, [controls]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.32, 0.72, 0, 1] }}
      className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 w-full"
    >
      {metrics.map(({ icon: Icon, label, unit, color }, index) => (
        <motion.div
          key={label}
          className="glass-card flex flex-col justify-center h-full p-8 hover:!border-emerald-500/50 hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] group"
          animate={controls}
          custom={index}
          transition={{ delay: index * 0.2 }}
        >
          <div className={`flex items-center gap-3 mb-4 ${color}`}>
            <Icon className="w-6 h-6 group-hover:scale-110 transition-transform duration-500" />
            <h3 className="text-sm font-semibold tracking-wide text-gray-300">{label}</h3>
          </div>
          <div className="flex items-baseline gap-2">
            <h2 className="text-[2.5rem] font-bold tracking-tight text-white leading-none">
              <AnimatedNumber value={actualValues[index]} />
            </h2>
            <span className="text-lg font-medium text-gray-400">{unit}</span>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}