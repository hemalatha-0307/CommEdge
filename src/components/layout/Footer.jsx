import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-slate-100 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-[#0089d1] rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">M</span>
                        </div>
                        <span className="text-xl font-bold text-slate-900">MentorHub</span>
                    </div>

                    <div className="flex flex-wrap justify-center gap-8 text-sm font-bold text-slate-400">
                        <a href="#" className="hover:text-slate-900 transition-colors">Course Modules</a>
                        <a href="#" className="hover:text-slate-900 transition-colors">Resources</a>
                        <a href="#" className="hover:text-slate-900 transition-colors">Privacy</a>
                        <a href="#" className="hover:text-slate-900 transition-colors">Terms</a>
                    </div>

                    <div className="text-xs text-slate-400 font-medium">
                        © 2026 MentorHub. For Rajalakshmi Engineering College.
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
