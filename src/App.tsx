import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Earth } from './components/Earth';
import { LiveCounter } from './components/LiveCounter';
import { Navigation } from './components/Navigation';
import { HeroContent } from './components/HeroContent';
import { Dashboard } from './components/Dashboard';
import { Marketplace } from './components/Marketplace';
import { Community } from './components/Community';
import { Assistant } from './components/Assistant';
import { EcoMarket } from './components/EcoMarket';
import { Account } from './components/Account';
import { AccountProfile } from './components/AccountProfile';
import { AccountGreenPoints } from './components/AccountGreenPoints';
import { AccountAchievements } from './components/AccountAchievements';

// New Homepage Sections
import { HowItWorks } from './components/HowItWorks';
import { WhyCOAS } from './components/WhyCOAS';
import { AIEngineSpotlight } from './components/AIEngineSpotlight';
import { ImpactCounter } from './components/ImpactCounter';
import { EnterpriseCTA } from './components/EnterpriseCTA';
import { Footer } from './components/Footer';

// SaaS Shell
import { AppLayout } from './components/SaaS/AppLayout';

import { motion } from 'framer-motion';

function Home() {
  return (
    <div className="relative min-h-screen flex flex-col pt-24 pb-12 bg-[#020c1b] text-white">
      <Navigation />
      {/* Animated Background Elements */}
      <motion.div
        className="absolute inset-0 opacity-30 pointer-events-none"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%239C92AC" fill-opacity="0.4"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
        }}
      />

      {/* Hero Section Container */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 items-center min-h-[80vh] px-8 lg:px-24 mx-auto w-full max-w-[1600px] gap-12 lg:gap-0">

        {/* Left Column: Text Content */}
        <div className="flex flex-col justify-center max-w-[600px] mx-auto lg:mx-0 lg:pl-10 relative z-20">
          <HeroContent />
        </div>

        {/* Right Column: 3D Earth */}
        <div className="relative w-full max-w-[650px] aspect-square mx-auto lg:ml-auto flex justify-center items-center pointer-events-none lg:pointer-events-auto">
          {/* Subtle radial glow behind earth */}
          <div className="absolute inset-0 bg-emerald-500/10 blur-[100px] rounded-full mix-blend-screen" />
          <Canvas camera={{ position: [0, 0, 5], fov: 45 }} className="w-full h-full">
            <Suspense fallback={null}>
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} intensity={1.5} />
              <Earth />
            </Suspense>
          </Canvas>
        </div>

      </div>

      {/* Stats Cards Section */}
      <div className="relative z-20 w-full max-w-[1200px] mx-auto px-6 pt-[60px] pb-12">
        <LiveCounter />
      </div>

      {/* Extended Homepage Sections */}
      <div className="relative z-20 flex flex-col items-center w-full">
        <HowItWorks />
        <WhyCOAS />
        <AIEngineSpotlight />
        <ImpactCounter />
        <EnterpriseCTA />
      </div>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black/95 text-white overflow-hidden selection:bg-green-500/30">
        <Routes>
          {/* Landing Page Route */}
          <Route path="/" element={<Home />} />

          {/* Authenticated SaaS Routes */}
          <Route path="/app" element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="emissions" element={<Dashboard />} />
            <Route path="offsets" element={<Dashboard />} />
            <Route path="marketplace" element={<Marketplace />} />
            <Route path="ecomarket" element={<EcoMarket />} />
            <Route path="community" element={<Community />} />
            <Route path="assistant" element={<Assistant />} />
            <Route path="reports" element={<Dashboard />} />
            <Route path="settings" element={<Account />} />
          </Route>

          {/* Legacy Fallbacks (Redirects could be placed here if needed, keeping simple for now) */}
          <Route path="/account/profile" element={<AccountProfile />} />
          <Route path="/account/green-points" element={<AccountGreenPoints />} />
          <Route path="/account/achievements" element={<AccountAchievements />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;