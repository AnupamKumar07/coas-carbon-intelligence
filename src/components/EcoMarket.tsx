import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2, Zap, ShieldCheck, Star,
  ArrowRight, Search, Mail, Phone, Factory, Filter
} from 'lucide-react';

const vendors = [
  {
    id: 1,
    name: "SunPulse Energy",
    category: "Renewable Energy",
    rating: 4.9,
    reviews: 128,
    services: ["PPA Contracts", "Solar Installation", "Grid Transition"],
    description: "Enterprise-grade solar solutions and long-term Power Purchase Agreements for manufacturing hubs.",
    icon: Zap,
    color: "amber"
  },
  {
    id: 2,
    name: "Veritas Carbon Audit",
    category: "Consultants",
    rating: 4.8,
    reviews: 94,
    services: ["Scope 3 Auditing", "SBTi Alignment", "Regulatory Compliance"],
    description: "Certified third-party auditors specializing in supply chain carbon mapping and SBTi target setting.",
    icon: ShieldCheck,
    color: "indigo"
  },
  {
    id: 3,
    name: "GreenLogix Supply",
    category: "Green Suppliers",
    rating: 4.7,
    reviews: 256,
    services: ["Zero-Emission Logistics", "Packaging", "EV Fleet Leasing"],
    description: "We transition your physical supply chain to zero-emission alternatives, from EV trucking to biodegradable pallets.",
    icon: Factory,
    color: "emerald"
  },
  {
    id: 4,
    name: "NexWind Solutions",
    category: "Renewable Energy",
    rating: 4.9,
    reviews: 67,
    services: ["Wind Farm PPA", "Micro-grid Setup"],
    description: "Offshore and onshore wind energy procurement for data centers and high-energy facilities.",
    icon: Zap,
    color: "blue"
  },
  {
    id: 5,
    name: "EcoMaterial Corp",
    category: "Green Suppliers",
    rating: 4.6,
    reviews: 182,
    services: ["Recycled Polymers", "Green Steel", "Low-Carbon Cement"],
    description: "Source industrial raw materials with highly verified low-carbon footprints.",
    icon: Building2,
    color: "emerald"
  },
  {
    id: 6,
    name: "Climate Risk Partners",
    category: "Consultants",
    rating: 5.0,
    reviews: 42,
    services: ["Risk Assessment", "ESG Reporting", "Policy Strategy"],
    description: "Strategic advisory for publicly traded companies navigating upcoming SEC climate disclosures.",
    icon: ShieldCheck,
    color: "slate"
  }
];

export function EcoMarket() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredVendors = vendors.filter(v => activeTab === "All" || v.category === activeTab);

  return (
    <div className="flex flex-col gap-6">

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-2">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Building2 className="w-3.5 h-3.5 text-blue-400" />
            B2B Vendor Directory
          </div>
          <h2 className="text-3xl tracking-tight font-bold text-white">EcoMarket Network</h2>
          <p className="text-slate-400 mt-1 max-w-xl">Connect with certified renewable energy providers, green suppliers, and carbon auditors.</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 bg-white/[0.02] border border-white/5 p-4 rounded-xl items-center justify-between">
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0 hide-scrollbar">
          {["All", "Renewable Energy", "Green Suppliers", "Consultants"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${activeTab === tab
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  : 'bg-[#030712] text-slate-400 border border-white/10 hover:bg-white/5 hover:text-white'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search vendors..."
              className="w-full bg-[#030712] border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-500/50 transition-colors"
            />
          </div>
          <button className="flex items-center justify-center p-2 rounded-lg bg-[#030712] border border-white/10 text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVendors.map((vendor, i) => (
          <motion.div
            key={vendor.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white/[0.02] border border-white/5 rounded-xl p-6 flex flex-col h-full hover:bg-white/[0.04] hover:border-white/10 transition-all group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl bg-${vendor.color}-500/10 border border-${vendor.color}-500/20 flex items-center justify-center`}>
                <vendor.icon className={`w-6 h-6 text-${vendor.color}-400`} />
              </div>
              <div className="flex flex-col items-end">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="font-bold text-white">{vendor.rating}</span>
                </div>
                <span className="text-xs text-slate-500">{vendor.reviews} reviews</span>
              </div>
            </div>

            <div className="mb-4">
              <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 mb-1 block">
                {vendor.category}
              </span>
              <h3 className="text-xl font-bold text-white leading-tight group-hover:text-emerald-400 transition-colors">
                {vendor.name}
              </h3>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed mb-6 flex-1">
              {vendor.description}
            </p>

            <div className="space-y-2 mb-6">
              {vendor.services.map(service => (
                <div key={service} className="flex items-center gap-2 text-xs text-slate-300 bg-[#030712] px-3 py-1.5 rounded-md border border-white/5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400/70" />
                  {service}
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-white/5 flex gap-3">
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-emerald-500 text-black font-semibold rounded-lg hover:bg-emerald-400 transition-colors text-sm">
                <Mail className="w-4 h-4" />
                Contact
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-white/5 text-white font-medium rounded-lg border border-white/10 hover:bg-white/10 transition-colors text-sm">
                <Phone className="w-4 h-4" />
                Call
              </button>
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
}