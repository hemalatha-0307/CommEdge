import React, { useState } from 'react';
import { Mail, Lock, User, GraduationCap, ShieldCheck, GraduationCap as MentorIcon } from 'lucide-react';

const Login = ({ onLogin }) => {
    const [role, setRole] = useState('mentee');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const roles = [
        { id: 'admin', label: 'Admin', icon: <ShieldCheck size={20} /> },
        { id: 'mentor', label: 'Mentor', icon: <MentorIcon size={20} /> },
        { id: 'mentee', label: 'Mentee', icon: <GraduationCap size={20} /> },
    ];

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await fetch('http://localhost:5000/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password, role }),
            });

            const data = await response.json();

            if (response.ok && data.status === 'success') {
                onLogin(data.user);
            } else {
                setError(data.message || 'Invalid credentials');
            }
        } catch (err) {
            setError('Failed to connect to the server. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-white font-sans">
            {/* Left Side: Solid Blue with Branding */}
            <div className="hidden lg:flex w-1/2 bg-[#0089d1] p-20 flex-col justify-between text-white relative overflow-hidden">
                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-20 animate-fade-in">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/20">
                            <GraduationCap size={28} className="text-white" />
                        </div>
                        <span className="text-3xl font-bold tracking-tight">MentorHub</span>
                    </div>

                    <div className="max-w-md">
                        <h1 className="text-6xl font-black mb-6 leading-tight">Elevate Your Communication Skills</h1>
                        <p className="text-xl text-sky-100/80 leading-relaxed">
                            Connect with expert mentors, master English communication, and prepare for your dream placement.
                        </p>
                    </div>
                </div>

                <div className="relative z-10 text-sm text-sky-100/60 font-medium">
                    © 2026 MentorHub. All rights reserved for Rajalakshmi Engineering College.
                </div>

                {/* Decorative background circle */}
                <div className="absolute -bottom-20 -left-20 w-[600px] h-[600px] bg-white/5 rounded-full"></div>
            </div>

            {/* Right Side: Clean Login Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-slate-50/50">
                <div className="max-w-md w-full">
                    <div className="mb-12">
                        <h2 className="text-3xl font-extrabold text-[#1e293b] mb-2">Welcome back</h2>
                        <p className="text-slate-500 font-medium font-sans">Select your role and sign in to continue</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Role Selector Dashboard-style */}
                        <div className="space-y-4">
                            <label className="text-sm font-bold text-slate-800 ml-1">I am a...</label>
                            <div className="grid grid-cols-3 gap-4">
                                {roles.map((r) => (
                                    <button
                                        key={r.id}
                                        type="button"
                                        onClick={() => setRole(r.id)}
                                        className={`flex flex-col items-center justify-center gap-3 py-6 rounded-2xl border-2 transition-all duration-200 ${role === r.id
                                            ? 'border-[#0089d1] bg-sky-50 text-[#0089d1]'
                                            : 'border-white bg-white text-slate-400 hover:border-slate-100 shadow-sm'
                                            }`}
                                    >
                                        <div className={`${role === r.id ? 'text-[#0089d1]' : 'text-slate-300'}`}>
                                            {r.icon}
                                        </div>
                                        <span className="text-xs font-bold tracking-wider">{r.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-5">
                            {error && (
                                <div className="p-4 bg-red-50 border border-red-100 text-red-600 text-sm font-bold rounded-xl animate-fade-in">
                                    {error}
                                </div>
                            )}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-800 ml-1">Email</label>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full px-5 py-4 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-sky-500/5 focus:border-[#0089d1] transition-all text-slate-700 placeholder:text-slate-300 shadow-sm"
                                    placeholder="Enter your email"
                                />
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between items-center ml-1">
                                    <label className="text-sm font-bold text-slate-800">Password</label>
                                    <a href="#" className="text-sm font-bold text-[#0089d1] hover:underline">Forgot password?</a>
                                </div>
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full px-5 py-4 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-sky-500/5 focus:border-[#0089d1] transition-all text-slate-700 placeholder:text-slate-300 shadow-sm"
                                    placeholder="Enter your password"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-4 bg-[#0089d1] text-white rounded-xl font-black text-lg hover:bg-[#0077b5] transition-all shadow-xl shadow-sky-500/20 active:scale-95 mb-6 flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {loading ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    Signing In...
                                </>
                            ) : 'Sign In'}
                        </button>

                        <p className="text-center text-slate-400 font-bold text-sm">
                            Don't have an account? <a href="#" className="text-[#0089d1] hover:underline">Sign up</a>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
