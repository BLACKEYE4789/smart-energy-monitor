import React, { useState } from 'react';
import { LayoutDashboard, FileText, Zap, Cloud, Settings, ChevronLeft, ChevronRight, Menu, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function Sidebar() {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: FileText, label: 'Reports', path: '/reports' },
        { icon: Zap, label: 'Grid Status', path: '/grid' },
        { icon: Cloud, label: 'Sustainability', path: '/sustainability' },
        { icon: Settings, label: 'Settings', path: '/settings' },
    ];

    const sidebarContent = (isMobile = false) => (
        <>
            {/* Brand */}
            <div className="p-4 border-b border-slate-700/50 whitespace-nowrap overflow-hidden">
                <div className="flex items-center justify-between">
                    <h1 className="text-xl font-bold font-display tracking-tight text-white flex items-center gap-2">
                        <Zap className="text-sky-400 fill-sky-400 shrink-0" size={22} />
                        {(isMobile || !collapsed) && <span>Smart<span className="text-sky-400">Energy</span></span>}
                    </h1>
                    {isMobile ? (
                        <button onClick={() => setMobileOpen(false)} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50 transition-colors">
                            <X size={20} />
                        </button>
                    ) : (
                        <button onClick={() => setCollapsed(!collapsed)} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50 transition-colors hidden lg:block">
                            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                        </button>
                    )}
                </div>
                {(isMobile || !collapsed) && <p className="text-xs text-slate-400 mt-1 pl-8">AI Optimization System</p>}
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto custom-scrollbar">
                {menuItems.map((item, idx) => (
                    <NavLink
                        key={idx}
                        to={item.path}
                        onClick={() => isMobile && setMobileOpen(false)}
                        className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap overflow-hidden ${isActive
                            ? 'bg-sky-500/10 text-sky-400 border-r-2 border-sky-400'
                            : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                            }`}
                        title={!isMobile && collapsed ? item.label : ''}
                    >
                        <item.icon size={20} className="shrink-0" />
                        {(isMobile || !collapsed) && <span>{item.label}</span>}
                    </NavLink>
                ))}
            </nav>

            {/* User / Status */}
            <div className={`p-4 bg-slate-800/50 m-3 rounded-xl border border-slate-700/50 overflow-hidden ${!isMobile && collapsed ? 'flex justify-center mx-2 p-2' : ''}`}>
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-sky-400 to-indigo-500 flex items-center justify-center text-xs font-bold shrink-0">
                        FA
                    </div>
                    {(isMobile || !collapsed) && (
                        <div>
                            <p className="text-sm font-medium text-white">Firoz</p>
                            <p className="text-xs text-emerald-400 flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Online
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );

    return (
        <>
            {/* Mobile hamburger button — visible only on small screens */}
            <button
                onClick={() => setMobileOpen(true)}
                className="fixed top-4 left-4 z-50 p-2 rounded-lg bg-slate-800/90 border border-slate-700/50 text-slate-300 hover:text-white lg:hidden backdrop-blur-sm"
                aria-label="Open menu"
            >
                <Menu size={20} />
            </button>

            {/* Mobile overlay drawer */}
            <AnimatePresence>
                {mobileOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
                            onClick={() => setMobileOpen(false)}
                        />
                        <motion.aside
                            initial={{ x: -280 }}
                            animate={{ x: 0 }}
                            exit={{ x: -280 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                            className="fixed top-0 left-0 bottom-0 w-[260px] bg-[#0f172a] border-r border-slate-700/50 flex flex-col z-50 lg:hidden"
                        >
                            {sidebarContent(true)}
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* Desktop sidebar — hidden on mobile */}
            <motion.aside
                initial={{ width: 260 }}
                animate={{ width: collapsed ? 80 : 260 }}
                transition={{ duration: 0.3, type: 'spring', stiffness: 100 }}
                className="sidebar border-r border-slate-700/50 flex-col h-full overflow-hidden relative hidden lg:flex"
            >
                {sidebarContent(false)}
            </motion.aside>
        </>
    );
}
