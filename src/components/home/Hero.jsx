import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 bg-[#fdfdfd]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="max-w-4xl mx-auto animate-fade-in">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-600 font-medium text-xs mb-8 uppercase tracking-widest">
                        Mentor-led communication training
                    </div>
                    <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-8">
                        Elevate Student <span className="text-sky-600">Communication Skills</span>
                    </h1>
                    <p className="text-xl text-slate-600 mb-12 leading-relaxed max-w-2xl mx-auto">
                        Connect with expert mentors, master English communication, and prepare for your dream placement through our peer-to-peer mentoring platform.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white rounded-xl font-bold text-lg hover:bg-slate-800 transition-all active:scale-95 flex items-center justify-center gap-2 shadow-lg">
                            Get Started <ArrowRight size={20} />
                        </button>
                        <button className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all active:scale-95">
                            Contact Us
                        </button>
                    </div>

                    <div className="mt-20 flex flex-wrap items-center justify-center gap-12 grayscale opacity-60">
                        <div className="flex flex-col items-center">
                            <p className="text-3xl font-bold text-slate-900">4.8/5</p>
                            <p className="text-sm font-medium text-slate-500 uppercase tracking-widest">User Rating</p>
                        </div>
                        <div className="w-px h-12 bg-slate-200 hidden sm:block"></div>
                        <div className="flex flex-col items-center">
                            <p className="text-3xl font-bold text-slate-900">2,000+</p>
                            <p className="text-sm font-medium text-slate-500 uppercase tracking-widest">Students Trained</p>
                        </div>
                        <div className="w-px h-12 bg-slate-200 hidden sm:block"></div>
                        <div className="flex flex-col items-center">
                            <p className="text-3xl font-bold text-slate-900">5k+</p>
                            <p className="text-sm font-medium text-slate-500 uppercase tracking-widest">Sessions Conducted</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
