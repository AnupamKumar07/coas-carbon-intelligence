import React, { useState } from 'react';
import { NavLink, Outlet, useLocation, Link } from 'react-router-dom';
import {
    LayoutDashboard,
    LineChart,
    Leaf,
    Store,
    Factory,
    Users,
    Bot,
    FileText,
    Settings,
    ChevronLeft,
    ChevronRight,
    Bell,
    Search,
    Calendar,
    Building2
} from 'lucide-react';

const mainNavigation = [
    { name: 'Dashboard', to: '/app/dashboard', icon: LayoutDashboard },
    { name: 'Emissions', to: '/app/emissions', icon: LineChart },
    { name: 'Offsets', to: '/app/offsets', icon: Leaf },
    { name: 'Marketplace', to: '/app/marketplace', icon: Store },
    { name: 'EcoMarket', to: '/app/ecomarket', icon: Factory },
];

const secondaryNavigation = [
    { name: 'Community', to: '/app/community', icon: Users },
    { name: 'AI Assistant', to: '/app/assistant', icon: Bot },
    { name: 'Reports', to: '/app/reports', icon: FileText },
    { name: 'Settings', to: '/app/settings', icon: Settings },
];

export function AppLayout() {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const location = useLocation();

    // Helper to get active page title based on route
    const getPageTitle = () => {
        const path = location.pathname.split('/').pop();
        if (!path) return 'Dashboard';
        return path.charAt(0).toUpperCase() + path.slice(1);
    };

    return (
        <div className="flex h-screen w-full bg-[#030712] overflow-hidden text-slate-300 font-sans selection:bg-emerald-500/30 selection:text-white">

            {/* LEFT SIDEBAR */}
            <aside
                className={`${isCollapsed ? 'w[80px]' : 'w-[260px]'} flex-shrink-0 border-r border-white/5 bg-[#050B14] flex flex-col transition-all duration-300 ease-in-out relative z-30`}
            >
                {/* Brand & Collapse Toggle */}
                <div className="h-16 flex items-center justify-between px-4 border-b border-white/5">
                    <Link to="/" className={`flex items-center gap-2 overflow-hidden transition-all duration-300 hover:opacity-80 active:scale-95 origin-left ${isCollapsed ? 'opacity-0 w-0' : 'opacity-100'}`}>
                        <div className="w-8 h-8 flex-shrink-0 rounded-lg bg-emerald-500 flex items-center justify-center">
                            <span className="text-black font-bold text-lg leading-none">C</span>
                        </div>
                        <span className="font-bold tracking-tight text-white whitespace-nowrap">COAS</span>
                    </Link>
                    <button
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        className="w-8 h-8 rounded-md flex items-center justify-center hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
                    >
                        {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                    </button>
                </div>

                {/* Navigation Lists */}
                <div className="flex-1 overflow-y-auto overflow-x-hidden py-6 px-3 custom-scrollbar flex flex-col gap-8">

                    {/* Main Group */}
                    <div>
                        {!isCollapsed && <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Platform</p>}
                        <nav className="flex flex-col gap-1">
                            {mainNavigation.map((item) => (
                                <NavLink
                                    key={item.name}
                                    to={item.to}
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group ${isActive
                                            ? 'bg-emerald-500/10 text-emerald-400 font-medium'
                                            : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
                                        }`
                                    }
                                >
                                    <item.icon className="w-5 h-5 flex-shrink-0" />
                                    <span className={`whitespace-nowrap transition-opacity duration-200 ${isCollapsed ? 'opacity-0 hidden' : 'opacity-100 block'}`}>
                                        {item.name}
                                    </span>
                                </NavLink>
                            ))}
                        </nav>
                    </div>

                    {/* Secondary Group */}
                    <div>
                        {!isCollapsed && <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Tools & Data</p>}
                        <nav className="flex flex-col gap-1">
                            {secondaryNavigation.map((item) => (
                                <NavLink
                                    key={item.name}
                                    to={item.to}
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group ${isActive
                                            ? 'bg-emerald-500/10 text-emerald-400 font-medium'
                                            : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
                                        }`
                                    }
                                >
                                    <item.icon className="w-5 h-5 flex-shrink-0" />
                                    <span className={`whitespace-nowrap transition-opacity duration-200 ${isCollapsed ? 'opacity-0 hidden' : 'opacity-100 block'}`}>
                                        {item.name}
                                    </span>
                                    {item.name === 'AI Assistant' && !isCollapsed && (
                                        <span className="ml-auto inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                    )}
                                </NavLink>
                            ))}
                        </nav>
                    </div>
                </div>

                {/* User Profile Hook (Bottom of Sidebar) */}
                <div className="p-4 border-t border-white/5">
                    <div className={`flex items-center gap-3 ${isCollapsed ? 'justify-center' : ''}`}>
                        <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center flex-shrink-0">
                            <span className="text-blue-400 text-sm font-medium">JD</span>
                        </div>
                        {!isCollapsed && (
                            <div className="flex flex-col overflow-hidden">
                                <span className="text-sm font-medium text-slate-200 truncate">John Doe</span>
                                <span className="text-xs text-slate-500 truncate">Enterprise Admin</span>
                            </div>
                        )}
                    </div>
                </div>
            </aside>

            {/* MAIN CONTENT AREA */}
            <main className="flex-1 flex flex-col min-w-0 bg-[#02050A]">

                {/* TOP NAVBAR */}
                <header className="h-16 flex-shrink-0 border-b border-white/5 bg-[#030712]/80 backdrop-blur-md flex items-center justify-between px-6 z-20 sticky top-0">

                    <div className="flex items-center gap-4 flex-1">
                        <h1 className="text-lg font-semibold text-white tracking-tight">{getPageTitle()}</h1>
                    </div>

                    <div className="flex items-center gap-4 lg:gap-6">
                        {/* Organization Switcher Mock */}
                        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-sm hover:bg-white/10 cursor-pointer transition-colors">
                            <Building2 className="w-4 h-4 text-emerald-400" />
                            <span className="text-slate-200 font-medium">Acme Corp</span>
                        </div>

                        {/* Global Search */}
                        <div className="relative hidden md:block w-64">
                            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                            <input
                                type="text"
                                placeholder="Search projects, emissions..."
                                className="w-full h-9 bg-white/5 border border-white/10 rounded-lg pl-9 pr-4 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/30 transition-all"
                            />
                        </div>

                        {/* Utilities */}
                        <div className="flex items-center gap-2">
                            <button className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-200 hover:bg-white/5 transition-colors">
                                <Calendar className="w-4 h-4" />
                            </button>
                            <button className="relative w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-200 hover:bg-white/5 transition-colors">
                                <Bell className="w-4 h-4" />
                                <span className="absolute top-2 right-2.5 w-1.5 h-1.5 rounded-full bg-emerald-500 border-2 border-[#030712]" />
                            </button>
                        </div>
                    </div>
                </header>

                {/* SCROLLING PAGE VIEWPORT */}
                <div className="flex-1 overflow-x-hidden overflow-y-auto custom-scrollbar relative">
                    {/* Grid enforcing wrapper */}
                    <div className="max-w-[1400px] mx-auto w-full p-6 lg:p-8">
                        <Outlet />
                    </div>
                </div>

            </main>
        </div>
    );
}
