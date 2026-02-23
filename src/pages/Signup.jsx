import React, { useState } from 'react';
import { Mail, Lock, User, ArrowLeft, GraduationCap } from 'lucide-react';

const Signup = ({ onBack }) => {
    const [step, setStep] = useState(1);
    const [role, setRole] = useState('mentee');

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#fdfdfd] p-4 pt-20">
            <div className="max-w-md w-full">
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 text-slate-500 hover:text-slate-900 font-medium transition-colors mb-8"
                >
                    <ArrowLeft size={18} /> Back to Home
                </button>

                <div className="text-center mb-10">
                    <h2 className="text-3xl font-bold text-slate-900">Create Account</h2>
                    <p className="text-slate-500 mt-2">Join CommEdge to start your learning journey</p>
                </div>

                <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 p-8 sm:p-10">
                    <div className="flex items-center justify-between mb-8">
                        <div className={`flex-1 h-2 rounded-full mx-1 ${step >= 1 ? 'bg-slate-900' : 'bg-slate-100'}`}></div>
                        <div className={`flex-1 h-2 rounded-full mx-1 ${step >= 2 ? 'bg-slate-900' : 'bg-slate-100'}`}></div>
                    </div>

                    {step === 1 ? (
                        <div className="space-y-6">
                            <h3 className="text-xl font-bold text-slate-900">Choose your role</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    onClick={() => setRole('mentee')}
                                    className={`flex flex-col items-center justify-center gap-4 p-6 rounded-3xl border-2 transition-all ${role === 'mentee' ? 'border-slate-900 bg-slate-50' : 'border-slate-100 hover:border-slate-200'
                                        }`}
                                >
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${role === 'mentee' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-400'}`}>
                                        <User size={24} />
                                    </div>
                                    <div className="text-center">
                                        <p className="font-bold text-slate-900">Mentee</p>
                                        <p className="text-xs text-slate-500">I want to learn</p>
                                    </div>
                                </button>
                                <button
                                    onClick={() => setRole('mentor')}
                                    className={`flex flex-col items-center justify-center gap-4 p-6 rounded-3xl border-2 transition-all ${role === 'mentor' ? 'border-slate-900 bg-slate-50' : 'border-slate-100 hover:border-slate-200'
                                        }`}
                                >
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${role === 'mentor' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-400'}`}>
                                        <GraduationCap size={24} />
                                    </div>
                                    <div className="text-center">
                                        <p className="font-bold text-slate-900">Mentor</p>
                                        <p className="text-xs text-slate-500">I want to guide</p>
                                    </div>
                                </button>
                            </div>
                            <button
                                onClick={() => setStep(2)}
                                className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all active:scale-95 mt-4"
                            >
                                Continue
                            </button>
                        </div>
                    ) : (
                        <form className="space-y-5">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700 ml-1">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input
                                        type="text"
                                        required
                                        className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 transition-all"
                                        placeholder="Enter your full name"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700 ml-1">College Email</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input
                                        type="email"
                                        required
                                        className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 transition-all"
                                        placeholder="name@rajalakshmi.edu.in"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700 ml-1">Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input
                                        type="password"
                                        required
                                        className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 transition-all"
                                        placeholder="Create a strong password"
                                    />
                                </div>
                            </div>
                            <button
                                type="submit"
                                className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all active:scale-95 mt-6"
                            >
                                Create Account
                            </button>
                            <button
                                onClick={() => setStep(1)}
                                className="w-full py-2 text-slate-400 hover:text-slate-900 transition-colors font-medium"
                            >
                                Change Role
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Signup;
