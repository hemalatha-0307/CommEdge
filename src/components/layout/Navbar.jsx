import React from 'react';

const Navbar = ({ onNavigate }) => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
                        <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center">
                            <span className="text-white font-bold text-xl">C</span>
                        </div>
                        <span className="text-2xl font-bold tracking-tight text-slate-900">CommEdge</span>
                    </div>

                    <div className="hidden md:flex items-center space-x-8">
                        <button onClick={() => onNavigate('home')} className="text-slate-600 hover:text-slate-900 font-medium transition-colors">Home</button>
                        <button className="text-slate-600 hover:text-slate-900 font-medium transition-colors">Courses</button>
                        <button className="text-slate-600 hover:text-slate-900 font-medium transition-colors">Mentors</button>
                        <button className="text-slate-600 hover:text-slate-900 font-medium transition-colors">Schedule</button>
                        <button className="text-slate-600 hover:text-slate-900 font-medium transition-colors">Contact</button>
                    </div>

                    <div className="flex items-center space-x-4">
                        <button onClick={() => onNavigate('login')} className="text-slate-600 hover:text-slate-900 font-medium px-4 py-2 transition-colors">Login</button>
                        <button onClick={() => onNavigate('signup')} className="bg-slate-900 text-white px-6 py-2.5 rounded-full font-medium hover:bg-slate-800 transition-all hover:shadow-lg active:scale-95">
                            Sign Up
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
