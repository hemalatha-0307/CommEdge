import React, { useState } from 'react';
import {
    Menu,
    X,
    LayoutDashboard,
    BookOpen,
    Calendar,
    Settings,
    LogOut,
    Bell,
    Search,
    MessageSquare,
    BarChart3,
    ChevronLeft
} from 'lucide-react';

const DashboardLayout = ({ children, role, user, onSignOut }) => {
    const displayName = user?.name || 'User';
    const initials = displayName.split(' ').filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const menuItems = {
        admin: [
            { name: 'Dashboard', icon: <LayoutDashboard size={20} /> },
            { name: 'Coursework', icon: <BookOpen size={20} /> },
            { name: 'Mentors', icon: <Calendar size={20} /> },
            { name: 'Analytics', icon: <BarChart3 size={20} /> },
            { name: 'Settings', icon: <Settings size={20} /> },
        ],
        mentor: [
            { name: 'Dashboard', icon: <LayoutDashboard size={20} /> },
            { name: 'My Mentees', icon: <BookOpen size={20} /> },
            { name: 'Schedule', icon: <Calendar size={20} /> },
            { name: 'Feedback', icon: <MessageSquare size={20} /> },
            { name: 'Settings', icon: <Settings size={20} /> },
        ],
        mentee: [
            { name: 'Dashboard', icon: <LayoutDashboard size={20} /> },
            { name: 'Coursework', icon: <BookOpen size={20} /> },
            { name: 'Sessions', icon: <Calendar size={20} /> },
            { name: 'My Progress', icon: <BarChart3 size={20} /> },
            { name: 'Feedback', icon: <MessageSquare size={20} /> },
            { name: 'Settings', icon: <Settings size={20} /> },
        ],
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] flex">
            {/* Dark Sidebar */}
            <aside
                className={`${isSidebarOpen ? 'w-64' : 'w-20'
                    } bg-[#0f172a] text-slate-400 transition-all duration-300 fixed h-full z-40 hidden md:flex flex-col`}
            >
                <div className="h-20 flex items-center px-6 justify-between border-b border-white/5">
                    <div className={`flex items-center gap-3 overflow-hidden ${!isSidebarOpen && 'hidden'}`}>
                        <div className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center text-white font-bold">
                            <BookOpen size={18} />
                        </div>
                        <span className="text-xl font-bold text-white tracking-tight">CommEdge</span>
                    </div>
                    {!isSidebarOpen && (
                        <div className="w-full flex justify-center">
                            <div className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center text-white transition-all">
                                <BookOpen size={18} />
                            </div>
                        </div>
                    )}
                </div>

                <nav className="flex-1 py-10 space-y-1">
                    {menuItems[role]?.map((item, index) => (
                        <button
                            key={index}
                            className={`w-full flex items-center gap-4 px-6 py-4 transition-all relative ${item.name === 'Sessions' || item.name === 'Dashboard'
                                    ? 'bg-sky-500/10 text-sky-400 border-r-4 border-sky-500'
                                    : 'hover:bg-white/5 hover:text-white'
                                }`}
                        >
                            <div className="shrink-0">
                                {item.icon}
                            </div>
                            <span className={`font-medium text-sm transition-opacity duration-300 ${!isSidebarOpen ? 'opacity-0' : 'opacity-100'}`}>
                                {item.name}
                            </span>
                        </button>
                    ))}
                </nav>

                <div className="p-6 border-t border-white/5">
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="w-full flex items-center gap-4 py-2 hover:text-white transition-colors"
                    >
                        <ChevronLeft size={20} className={`transition-transform duration-300 ${!isSidebarOpen && 'rotate-180'}`} />
                        <span className={`text-sm font-medium ${!isSidebarOpen && 'hidden'}`}>Collapse</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className={`flex-1 transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-20'} min-w-0`}>
                {/* Simple White Header */}
                <header className="h-20 bg-white border-b border-slate-200 sticky top-0 z-30 flex items-center justify-between px-8">
                    <div className="flex items-center gap-4 flex-1">
                        <div className="relative max-w-sm w-full">
                            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-full pl-12 pr-4 py-2.5 bg-slate-100 border-none rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500/10 transition-all text-sm font-medium"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <button className="relative p-2 text-slate-400 hover:text-sky-500 transition-colors">
                            <Bell size={22} />
                            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-sky-500 rounded-full border-2 border-white"></span>
                        </button>

                        <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
                            <div className="w-10 h-10 rounded-full bg-sky-500 flex items-center justify-center text-white font-black text-sm">
                                {initials}
                            </div>
                            <div className="hidden sm:block text-left">
                                <p className="text-sm font-bold text-slate-900 leading-none mb-1">{displayName}</p>
                                <p className="text-xs font-semibold text-slate-400 capitalize">{role}</p>
                            </div>
                        </div>

                        <button onClick={onSignOut} className="p-2 text-slate-400 hover:text-red-500 transition-colors" title="Sign Out">
                            <LogOut size={20} />
                        </button>
                    </div>
                </header>

                {/* Dashboard Content */}
                <main className="p-8 max-w-full">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
