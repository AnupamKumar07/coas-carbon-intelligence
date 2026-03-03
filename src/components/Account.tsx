import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { User, Settings, Award, Leaf, TrendingUp, Gift, Share2, ChevronRight, Camera, Sun, Moon, Globe, ShoppingBag, AlignCenterVertical as Certificate, Heart, Trophy, Target } from 'lucide-react';
import {
  LineChart, Line, AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

interface Profile {
  id: string;
  username: string;
  full_name: string;
  avatar_url: string;
  location?: string;
  preferences?: {
    theme: 'light' | 'dark';
    language: string;
  };
}

interface Achievement {
  id: number;
  title: string;
  description: string;
  icon: any;
  progress: number;
  completed: boolean;
  date?: string;
}

interface Challenge {
  id: number;
  title: string;
  description: string;
  points: number;
  duration: string;
  progress: number;
  endDate: string;
}

const mockImpactData = [
  { date: '2025-01', points: 120, emissions: 450 },
  { date: '2025-02', points: 180, emissions: 380 },
  { date: '2025-03', points: 250, emissions: 320 },
  { date: '2025-04', points: 310, emissions: 280 },
  { date: '2025-05', points: 390, emissions: 220 },
  { date: '2025-06', points: 450, emissions: 180 },
];

const achievements: Achievement[] = [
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
  }
];

const activeChallenges: Challenge[] = [
  {
    id: 1,
    title: 'Zero Waste Week',
    description: 'Eliminate single-use plastics for 7 days',
    points: 50,
    duration: '7 days',
    progress: 60,
    endDate: '2025-03-25'
  },
  {
    id: 2,
    title: 'Public Transport Champion',
    description: 'Use public transportation for all commutes',
    points: 75,
    duration: '14 days',
    progress: 40,
    endDate: '2025-04-01'
  }
];

export function Account() {
  const [activeTab, setActiveTab] = useState('overview');
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [greenPoints, setGreenPoints] = useState(450);
  const [carbonOffset, setCarbonOffset] = useState(1250);
  const [treesPlanted, setTreesPlanted] = useState(25);

  useEffect(() => {
    getProfile();
  }, []);

  async function getProfile() {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        const { data, error } = await supabase
          .from('profiles')
          .select()
          .eq('id', user.id)
          .maybeSingle();

        if (error) {
          throw error;
        }

        setProfile(data);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  }

  const updateProfile = async (updates: Partial<Profile>) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) throw new Error('No user logged in');

      const { error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', user.id);

      if (error) throw error;

      setProfile(prev => prev ? { ...prev, ...updates } : null);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    updateProfile({ preferences: { ...profile?.preferences, theme: newTheme } });
  };

  if (loading) {
    return (
      <div className="pt-20 px-4 md:px-8 max-w-7xl mx-auto flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
      </div>
    );
  }

  return (
    <div className="pt-20 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold mb-2">My Sustainability Journey</h1>
        <p className="text-gray-300">Track your impact, earn rewards, and celebrate your achievements</p>
      </motion.div>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 bg-white/5 rounded-lg p-1 mb-8">
        {[
          { id: 'overview', label: 'Overview', icon: User },
          { id: 'achievements', label: 'Achievements', icon: Award },
          { id: 'challenges', label: 'Challenges', icon: Target },
          { id: 'rewards', label: 'Rewards', icon: Gift },
          { id: 'settings', label: 'Settings', icon: Settings }
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              activeTab === id ? 'bg-white/10 text-white' : 'text-gray-300 hover:text-white'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* Content Sections */}
      <AnimatePresence mode="wait">
        {activeTab === 'overview' && (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {/* Impact Stats */}
            <div className="glass-card p-6">
              <h2 className="text-xl font-semibold mb-4">Your Impact</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-green-500/20">
                    <Leaf className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-300">Green Points</p>
                    <p className="text-2xl font-bold">{greenPoints} GP</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-blue-500/20">
                    <TrendingUp className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-300">Carbon Offset</p>
                    <p className="text-2xl font-bold">{carbonOffset} kg</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-purple-500/20">
                    <Award className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-300">Trees Planted</p>
                    <p className="text-2xl font-bold">{treesPlanted}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Impact Graph */}
            <div className="glass-card p-6 md:col-span-2">
              <h2 className="text-xl font-semibold mb-4">Impact Over Time</h2>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={mockImpactData}>
                    <defs>
                      <linearGradient id="greenPoints" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                    <XAxis dataKey="date" stroke="#ffffff80" />
                    <YAxis stroke="#ffffff80" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        backdropFilter: 'blur(10px)',
                        border: 'none',
                        borderRadius: '0.5rem',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="points"
                      stroke="#22c55e"
                      fillOpacity={1}
                      fill="url(#greenPoints)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recent Achievements */}
            <div className="glass-card p-6 md:col-span-2">
              <h2 className="text-xl font-semibold mb-4">Recent Achievements</h2>
              <div className="space-y-4">
                {achievements.slice(0, 3).map((achievement) => {
                  const Icon = achievement.icon;
                  return (
                    <div
                      key={achievement.id}
                      className="flex items-center gap-4 bg-white/5 rounded-lg p-4"
                    >
                      <div className="p-3 rounded-lg bg-green-500/20">
                        <Icon className="w-6 h-6 text-green-400" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{achievement.title}</h3>
                        <p className="text-sm text-gray-300">{achievement.description}</p>
                      </div>
                      {achievement.completed ? (
                        <div className="text-green-400 text-sm">Completed</div>
                      ) : (
                        <div className="text-gray-300 text-sm">{achievement.progress}%</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Active Challenges */}
            <div className="glass-card p-6">
              <h2 className="text-xl font-semibold mb-4">Active Challenges</h2>
              <div className="space-y-4">
                {activeChallenges.map((challenge) => (
                  <div
                    key={challenge.id}
                    className="bg-white/5 rounded-lg p-4"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">{challenge.title}</h3>
                      <span className="text-green-400">{challenge.points} GP</span>
                    </div>
                    <p className="text-sm text-gray-300 mb-3">{challenge.description}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{challenge.progress}%</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-green-500"
                          style={{ width: `${challenge.progress}%` }}
                        />
                      </div>
                      <div className="text-sm text-gray-300">
                        Ends {new Date(challenge.endDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'achievements' && (
          <motion.div
            key="achievements"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {achievements.map((achievement) => {
              const Icon = achievement.icon;
              return (
                <motion.div
                  key={achievement.id}
                  className="glass-card p-6"
                  whileHover={{ scale: 1.02 }}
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
                      <div
                        className="h-full bg-green-500"
                        style={{ width: `${achievement.progress}%` }}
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
          </motion.div>
        )}

        {activeTab === 'challenges' && (
          <motion.div
            key="challenges"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {activeChallenges.map((challenge) => (
              <motion.div
                key={challenge.id}
                className="glass-card p-6"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold">{challenge.title}</h3>
                  <div className="px-3 py-1 rounded-full bg-green-500/20 text-green-400">
                    {challenge.points} GP
                  </div>
                </div>
                <p className="text-gray-300 mb-6">{challenge.description}</p>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Progress</span>
                      <span>{challenge.progress}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-500"
                        style={{ width: `${challenge.progress}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-300">Duration: {challenge.duration}</span>
                    <span className="text-gray-300">
                      Ends {new Date(challenge.endDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {activeTab === 'rewards' && (
          <motion.div
            key="rewards"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="glass-card p-6">
              <h2 className="text-xl font-semibold mb-4">Available Points</h2>
              <div className="text-4xl font-bold text-green-400 mb-2">
                {greenPoints} GP
              </div>
              <p className="text-gray-300">
                Use your Green Points to redeem rewards and make a difference
              </p>
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center gap-4 mb-4">
                <ShoppingBag className="w-6 h-6 text-green-400" />
                <h3 className="text-xl font-semibold">EcoMarket Products</h3>
              </div>
              <p className="text-gray-300 mb-4">
                Redeem points for sustainable products
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full flex items-center justify-between px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
              >
                <span>Browse Products</span>
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center gap-4 mb-4">
                <Certificate className="w-6 h-6 text-blue-400" />
                <h3 className="text-xl font-semibold">Carbon Certificates</h3>
              </div>
              <p className="text-gray-300 mb-4">
                Convert points to carbon offset certificates
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full flex items-center justify-between px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
              >
                <span>Get Certificates</span>
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center gap-4 mb-4">
                <Heart className="w-6 h-6 text-red-400" />
                <h3 className="text-xl font-semibold">Donate to NGOs</h3>
              </div>
              <p className="text-gray-300 mb-4">
                Support environmental organizations
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full flex items-center justify-between px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
              >
                <span>Donate Points</span>
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        )}

        {activeTab === 'settings' && (
          <motion.div
            key="settings"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div className="glass-card p-6">
              <h2 className="text-xl font-semibold mb-6">Profile Settings</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Profile Picture
                  </label>
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center">
                      {profile?.avatar_url ? (
                        <img
                          src={profile.avatar_url}
                          alt="Profile"
                          className="w-full h-full rounded-full object-cover"
                        />
                      ) : (
                        <User className="w-8 h-8 text-gray-400" />
                      )}
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                    >
                      <Camera className="w-5 h-5" />
                      <span>Change Photo</span>
                    </motion.button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={profile?.full_name || ''}
                    onChange={(e) => updateProfile({ full_name: e.target.value })}
                    className="w-full bg-white/10 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    value={profile?.username || ''}
                    onChange={(e) => updateProfile({ username: e.target.value })}
                    className="w-full bg-white/10 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    value={profile?.location || ''}
                    onChange={(e) => updateProfile({ location: e.target.value })}
                    className="w-full bg-white/10 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>
            </div>

            <div className="glass-card p-6">
              <h2 className="text-xl font-semibold mb-6">Preferences</h2>
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {theme === 'dark' ? (
                        <Moon className="w-5 h-5" />
                      ) : (
                        <Sun className="w-5 h-5" />
                      )}
                      <span>Theme</span>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={toggleTheme}
                      className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                    >
                      {theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
                    </motion.button>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Globe className="w-5 h-5" />
                      <span>Language</span>
                    </div>
                    <select
                      className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500"
                      value={profile?.preferences?.language || 'en'}
                      onChange={(e) => updateProfile({
                        preferences: { ...profile?.preferences, language: e.target.value }
                      })}
                    >
                      <option value="en">English</option>
                      <option value="es">Español</option>
                      <option value="fr">Français</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}