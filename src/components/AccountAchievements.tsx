import { motion } from 'framer-motion';
import { Leaf, Award, Trophy, Target, Share2 } from 'lucide-react';

const achievements = [
  {
    id: 1,
    title: 'Green Pioneer',
    description: 'Earned first 100 Green Points',
    icon: Leaf,
    progress: 100,
    completed: true,
    date: '2025-02-15'
  },
  {
    id: 2,
    title: 'Carbon Neutral Hero',
    description: 'Achieved carbon neutrality for one month',
    icon: Award,
    progress: 75,
    completed: false
  },
  {
    id: 3,
    title: 'Community Leader',
    description: 'Top 10% of sustainable users',
    icon: Trophy,
    progress: 90,
    completed: true,
    date: '2025-03-01'
  },
  {
    id: 4,
    title: 'Zero Waste Champion',
    description: 'Completed 30 days of zero waste challenge',
    icon: Target,
    progress: 60,
    completed: false
  }
];

export function AccountAchievements() {
  return (
    <div className="pt-20 px-4 md:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold mb-2">Achievements</h1>
        <p className="text-gray-300">Track your sustainability milestones and badges</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((achievement, index) => {
          const Icon = achievement.icon;
          return (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded-lg bg-green-500/20">
                  <Icon className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <h3 className="font-semibold">{achievement.title}</h3>
                  <p className="text-sm text-gray-300">{achievement.description}</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress</span>
                  <span>{achievement.progress}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                
                    animate={{ width: `${achievement.progress}%` }}
                    className="h-full bg-green-500"
                  />
                </div>
                {achievement.completed && achievement.date && (
                  <div className="text-sm text-green-400">
                    Completed on {new Date(achievement.date).toLocaleDateString()}
                  </div>
                )}
              </div>

              {achievement.completed && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share Achievement</span>
                </motion.button>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}