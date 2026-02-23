import React, { useState, useEffect } from 'react';
import { BookOpen, Users, GraduationCap, BarChart3, ChevronRight } from 'lucide-react';

const MenteeDashboard = ({ user }) => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMenteeData = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/mentee/tasks');
                const data = await response.json();
                setTasks(data);
            } catch (err) {
                console.error("Error fetching mentee data:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchMenteeData();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="w-12 h-12 border-4 border-[#0089d1]/20 border-t-[#0089d1] rounded-full animate-spin"></div>
            </div>
        );
    }
    return (
        <div className="space-y-8 animate-fade-in">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900">Welcome back, {user?.name || 'Student'}!</h1>
                <p className="text-slate-500 font-medium">Continue your learning journey and track your progress</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Completed Tasks', value: '4', icon: <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg"><BookOpen size={18} /></div>, color: 'border-emerald-100 bg-emerald-50/30' },
                    { label: 'Pending Tasks', value: '5', icon: <div className="p-2 bg-orange-100 text-orange-600 rounded-lg"><BookOpen size={18} /></div>, color: 'border-orange-100 bg-orange-50/30' },
                    { label: 'Upcoming Sessions', value: '2', icon: <div className="p-2 bg-sky-100 text-sky-600 rounded-lg"><BookOpen size={18} /></div>, color: 'border-sky-100 bg-sky-50/30' },
                    { label: 'Overall Progress', value: '45%', icon: <div className="p-2 bg-slate-100 text-slate-600 rounded-lg"><BarChart3 size={18} /></div>, color: 'border-slate-200 bg-white', trend: '+ 12% from last week' },
                ].map((stat, i) => (
                    <div key={i} className={`p-6 rounded-2xl border-2 shadow-sm flex items-start justify-between ${stat.color}`}>
                        <div>
                            <p className="text-sm font-bold text-slate-500 mb-2">{stat.label}</p>
                            <h3 className="text-3xl font-black text-slate-900">{stat.value}</h3>
                            {stat.trend && <p className="text-xs font-bold text-emerald-500 mt-2">↑ {stat.trend}</p>}
                        </div>
                        {stat.icon}
                    </div>
                ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex justify-between items-center mb-2">
                        <h3 className="text-xl font-bold text-slate-900">Current Coursework</h3>
                        <button className="text-[#0089d1] font-bold text-sm flex items-center gap-1 hover:underline">
                            View All <ChevronRight size={16} />
                        </button>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                        {[
                            { title: 'English Foundations', level: 'Foundations', desc: 'Build a strong foundation in English grammar, vocabulary,...', color: 'border-sky-100', iconColor: 'text-sky-500', iconBg: 'bg-sky-50' },
                            { title: 'Professional Communication', level: 'Communication', desc: 'Master email writing, presentation skills, and...', color: 'border-orange-100', iconColor: 'text-orange-500', iconBg: 'bg-orange-50' },
                        ].map((course, i) => (
                            <div key={i} className={`p-8 bg-white border-2 rounded-3xl shadow-sm hover:shadow-md transition-shadow cursor-pointer ${course.color}`}>
                                <div className={`w-12 h-12 rounded-xl ${course.iconBg} ${course.iconColor} flex items-center justify-center mb-6`}>
                                    <BookOpen size={24} />
                                </div>
                                <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full mb-4 inline-block ${course.iconBg} ${course.iconColor}`}>
                                    {course.level}
                                </span>
                                <h4 className="text-xl font-bold text-slate-900 mb-3">{course.title}</h4>
                                <p className="text-sm text-slate-500 leading-relaxed font-medium">
                                    {course.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-6">
                    <h3 className="text-xl font-bold text-slate-900">Next Session</h3>
                    <div className="p-8 bg-white border-2 border-slate-100 rounded-3xl shadow-sm">
                        <div className="flex items-center gap-2 mb-6">
                            <span className="px-3 py-1 bg-sky-50 text-sky-500 text-[10px] font-black uppercase tracking-widest rounded-full border border-sky-100">Scheduled</span>
                        </div>
                        <h4 className="text-xl font-bold text-slate-900 mb-6">Presentation Skills Introduction</h4>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500">PM</div>
                            <div>
                                <p className="text-sm font-bold text-slate-900">Prof. Michael Chen</p>
                                <p className="text-xs font-bold text-slate-400">Mentor</p>
                            </div>
                        </div>
                        <button className="w-full mt-8 py-3.5 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all active:scale-95">
                            Join Session
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MenteeDashboard;
