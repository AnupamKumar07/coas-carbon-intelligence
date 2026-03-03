import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Trees, Wind, Droplets, Sun, MapPin, ShieldCheck,
  ArrowRight, Search, SlidersHorizontal, X
} from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "Amazon Rainforest Conservation",
    location: "Amazonas, Brazil",
    type: "Forestry",
    price: 24.50,
    available: 14500,
    impact: "Protects 10,000 hectares of old-growth rainforest.",
    certification: "Verra VCS",
    icon: Trees,
    color: "emerald",
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    title: "Oaxaca Wind Farm Project",
    location: "Oaxaca, Mexico",
    type: "Renewable Energy",
    price: 18.75,
    available: 8200,
    impact: "Displaces 500,000 MWh of fossil-fuel grid electricity.",
    certification: "Gold Standard",
    icon: Wind,
    color: "blue",
    image: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    title: "Great Barrier Reef Blue Carbon",
    location: "Queensland, Australia",
    type: "Blue Carbon",
    price: 32.00,
    available: 3100,
    impact: "Restores degraded coastal mangrove ecosystems.",
    certification: "Verra CCB",
    icon: Droplets,
    color: "indigo",
    image: "https://images.unsplash.com/photo-1484291470158-b8f8d608850d?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 4,
    title: "Bhadla Solar Park Extension",
    location: "Rajasthan, India",
    type: "Renewable Energy",
    price: 15.20,
    available: 22000,
    impact: "Expands solar capacity by 200MW in high-sun regions.",
    certification: "Gold Standard",
    icon: Sun,
    color: "amber",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 5,
    title: "Kenya Clean Cookstoves",
    location: "Nairobi, Kenya",
    type: "Community",
    price: 12.50,
    available: 45000,
    impact: "Provides 50,000 efficient stoves, reducing biomass burning.",
    certification: "Verra VCS",
    icon: Trees,
    color: "rose",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 6,
    title: "Direct Air Capture Facility Alpha",
    location: "Texas, USA",
    type: "Carbon Removal",
    price: 350.00,
    available: 120,
    impact: "Directly removes CO₂ from ambient air for geological storage.",
    certification: "Puro.earth",
    icon: Wind,
    color: "slate",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
  }
];

export function Marketplace() {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  return (
    <div className="flex flex-col gap-6">

      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-2">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            Verified Carbon Marketplace
          </div>
          <h2 className="text-3xl tracking-tight font-bold text-white">Offset Portfolio</h2>
          <p className="text-slate-400 mt-1 max-w-xl">Curated, blockchain-verified carbon credits audited by global standard bodies.</p>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col md:flex-row gap-4 bg-white/[0.02] border border-white/5 p-4 rounded-xl">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search projects..."
            className="w-full bg-[#030712] border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-500/50 transition-colors"
          />
        </div>
        <div className="flex gap-3 overflow-x-auto pb-1 md:pb-0 hide-scrollbar">
          <select className="bg-[#030712] border border-white/10 rounded-lg px-3 py-2 text-sm text-slate-300 outline-none focus:border-emerald-500/50 whitespace-nowrap">
            <option>All Regions</option>
            <option>North America</option>
            <option>South America</option>
            <option>Europe</option>
            <option>Asia Pacific</option>
            <option>Africa</option>
          </select>
          <select className="bg-[#030712] border border-white/10 rounded-lg px-3 py-2 text-sm text-slate-300 outline-none focus:border-emerald-500/50 whitespace-nowrap">
            <option>All Types</option>
            <option>Forestry</option>
            <option>Renewable Energy</option>
            <option>Blue Carbon</option>
            <option>Carbon Removal</option>
          </select>
          <select className="bg-[#030712] border border-white/10 rounded-lg px-3 py-2 text-sm text-slate-300 outline-none focus:border-emerald-500/50 whitespace-nowrap">
            <option>Any Certification</option>
            <option>Verra VCS</option>
            <option>Gold Standard</option>
            <option>Puro.earth</option>
          </select>
          <button className="flex items-center gap-2 bg-[#030712] border border-white/10 rounded-lg px-4 py-2 text-sm text-slate-300 hover:bg-white/5 transition-colors whitespace-nowrap">
            <SlidersHorizontal className="w-4 h-4" />
            More Filters
          </button>
        </div>
      </div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => setSelectedProject(project)}
            className="bg-white/[0.02] border border-white/5 rounded-xl overflow-hidden hover:border-emerald-500/30 hover:bg-white/[0.04] transition-all cursor-pointer group flex flex-col h-full"
          >
            {/* Card Image Header */}
            <div className="h-48 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent z-10" />
              <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-white/10 text-xs font-medium text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                {project.certification}
              </div>
              <div className="absolute bottom-4 left-4 z-20">
                <div className="flex items-center gap-1.5 text-xs text-white/80 font-medium bg-black/40 backdrop-blur-md px-2 py-1 rounded border border-white/10 w-fit">
                  <project.icon className={`w-3.5 h-3.5 text-${project.color}-400`} />
                  {project.type}
                </div>
              </div>
            </div>

            {/* Card Body */}
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex items-center gap-1.5 text-slate-400 text-xs font-medium mb-2">
                <MapPin className="w-3.5 h-3.5" />
                {project.location}
              </div>
              <h3 className="text-lg font-bold text-white mb-2 leading-tight group-hover:text-emerald-400 transition-colors">{project.title}</h3>
              <p className="text-sm text-slate-400 line-clamp-2 mb-6 flex-1">
                {project.impact}
              </p>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mb-0.5">Price / Ton</p>
                  <p className="text-xl font-bold text-white">${project.price.toFixed(2)}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mb-0.5">Available (tCO₂e)</p>
                  <p className="text-sm font-semibold text-slate-300">{project.available.toLocaleString()}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Simple Modal Implementation */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-[#050B14] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-30 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white/70 hover:text-white hover:bg-black/60 transition-colors border border-white/10"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="h-64 relative flex-shrink-0">
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] to-transparent z-10" />
                <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
              </div>

              <div className="p-6 md:p-8 overflow-y-auto custom-scrollbar flex-1 -mt-20 relative z-20">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded bg-white/10 backdrop-blur-md border border-white/10 text-xs font-semibold text-white">
                    {selectedProject.type}
                  </span>
                  <span className="px-2.5 py-1 rounded bg-emerald-500/10 backdrop-blur-md border border-emerald-500/20 text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {selectedProject.certification} Verified
                  </span>
                </div>

                <h2 className="text-3xl font-bold text-white mb-2">{selectedProject.title}</h2>
                <div className="flex items-center gap-1.5 text-slate-400 text-sm font-medium mb-8">
                  <MapPin className="w-4 h-4" />
                  {selectedProject.location}
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  <div className="bg-white/5 border border-white/5 rounded-xl p-4">
                    <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Price</p>
                    <p className="text-2xl font-bold text-white">${selectedProject.price.toFixed(2)}</p>
                  </div>
                  <div className="bg-white/5 border border-white/5 rounded-xl p-4">
                    <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Available Volume</p>
                    <p className="text-xl font-bold text-white">{selectedProject.available.toLocaleString()} <span className="text-xs font-normal text-slate-400">tCO₂e</span></p>
                  </div>
                  <div className="lg:col-span-2 bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-4">
                    <p className="text-xs text-emerald-500 uppercase font-semibold mb-1">Impact Metric</p>
                    <p className="text-sm font-medium text-slate-300 leading-tight">{selectedProject.impact}</p>
                  </div>
                </div>

                <div className="prose prose-invert max-w-none mb-8">
                  <h3 className="text-lg font-semibold text-white mb-3 border-b border-white/5 pb-2">Project Overview</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">
                    This project is rigorously audited to ensure additionality, permanence, and avoiding leakage. By purchasing these credits, your organization directly funds the ongoing operational costs necessary to maintain this environmental asset.
                  </p>
                  <ul className="text-slate-400 text-sm space-y-2 list-disc pl-4">
                    <li>Registered under {selectedProject.certification} Registry.</li>
                    <li>Vintage: 2023-2024</li>
                    <li>UN SDG Goals supported: 13 (Climate Action), 15 (Life on Land)</li>
                  </ul>
                </div>

              </div>

              {/* Modal Footer / Action */}
              <div className="p-6 border-t border-white/5 bg-white/[0.02] flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Total Purchase Value</p>
                  <p className="text-xl font-bold text-white">$<span className="text-slate-300">---</span></p>
                </div>
                <button className="flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-bold transition-colors">
                  Proceed to Purchase
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}