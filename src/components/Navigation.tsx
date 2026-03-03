import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, BarChart2, Users, ShoppingCart, MessageSquare, User, ShoppingBag } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Auth } from './Auth';
import { supabase } from '../lib/supabase';

const navItems = [
  { icon: BarChart2, label: 'Dashboard', path: '/app/dashboard' },
  { icon: ShoppingCart, label: 'Marketplace', path: '/app/marketplace' },
  { icon: ShoppingBag, label: 'EcoMarket', path: '/app/ecomarket' },
  { icon: Users, label: 'Community', path: '/app/community' },
  { icon: MessageSquare, label: 'AI Assistant', path: '/app/assistant' }
];

export function Navigation() {
  const location = useLocation();
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        getProfile(session.user.id);
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        getProfile(session.user.id);
      } else {
        setProfile(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const getProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select()
        .eq('id', userId)
        .maybeSingle();

      if (error) {
        console.error('Error fetching profile:', error.message);
        return;
      }

      setProfile(data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setIsAccountOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
        className="fixed top-0 left-0 right-0 z-50 bg-[#020c1b]/60 backdrop-blur-xl border-b border-white/5"
      >
        <div className="container mx-auto px-8 max-w-7xl">
          <div className="flex items-center justify-between h-20">
            <Link to="/">
              <motion.div
                className="flex items-center gap-2 text-xl font-bold text-white"
                whileHover={{ scale: 1.05 }}
              >
                <Leaf className="w-6 h-6 text-green-400" />
                <span>COAS</span>
              </motion.div>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {navItems.map(({ icon: Icon, label, path }) => (
                <Link key={path} to={path}>
                  <motion.button
                    className={`nav-link flex items-center gap-2 py-1 ${location.pathname === path ? 'text-white font-medium' : 'text-gray-400 hover:text-white transition-colors'
                      }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Icon className="w-[18px] h-[18px]" />
                    <span className="text-sm font-medium tracking-wide">{label}</span>
                  </motion.button>
                </Link>
              ))}
            </div>

            <div className="relative">
              {user ? (
                <motion.button
                  className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white px-5 py-2 rounded-xl transition-all text-sm font-medium"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsAccountOpen(!isAccountOpen)}
                >
                  <User className="w-[18px] h-[18px]" />
                  <span>{profile?.full_name || 'Account'}</span>
                </motion.button>
              ) : (
                <motion.button
                  className="flex items-center gap-2 bg-emerald-500/90 hover:bg-emerald-500 text-white px-5 py-2 rounded-xl transition-all shadow-sm hover:shadow-emerald-500/20 text-sm font-medium"
                  whileHover={{ scale: 1.02, translateY: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowAuth(true)}
                >
                  <User className="w-[18px] h-[18px]" />
                  <span>Sign In</span>
                </motion.button>
              )}

              {isAccountOpen && user && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2 w-64 rounded-xl bg-white/10 backdrop-blur-lg shadow-xl"
                >
                  <div className="p-4">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-full bg-green-400/20 flex items-center justify-center">
                        <User className="w-6 h-6 text-green-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{profile?.full_name}</h3>
                        <p className="text-sm text-gray-300">{user.email}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-white/10 transition-colors">
                        Profile Settings
                      </button>
                      <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-white/10 transition-colors">
                        Carbon Credits
                      </button>
                      <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-white/10 transition-colors">
                        Achievements
                      </button>
                      <hr className="border-white/10 my-2" />
                      <button
                        onClick={handleSignOut}
                        className="w-full text-left px-4 py-2 rounded-lg hover:bg-white/10 transition-colors text-red-400"
                      >
                        Sign Out
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {showAuth && <Auth onClose={() => setShowAuth(false)} />}
      </AnimatePresence>
    </>
  );
}