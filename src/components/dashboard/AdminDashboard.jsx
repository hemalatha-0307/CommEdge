import React, { useState } from 'react';
import {
    Users,
    BookOpen,
    TrendingUp,
    Clock,
    Plus,
    MoreVertical,
    X,
    Search,
    Check,
    UserPlus,
    ArrowUpRight
} from 'lucide-react';

const AdminDashboard = () => {
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [assignmentStep, setAssignmentStep] = useState(1);
    const [stats, setStats] = useState([]);
    const [courses, setCourses] = useState([]);
    const [mentors, setMentors] = useState([]);
    const [loading, setLoading] = useState(true);

    const iconMap = {
        'Users': <Users size={20} />,
        'TrendingUp': <TrendingUp size={20} />,
        'Clock': <Clock size={20} />
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [statsRes, coursesRes, mentorsRes] = await Promise.all([
                    fetch('http://localhost:5000/api/admin/stats'),
                    fetch('http://localhost:5000/api/admin/courses'),
                    fetch('http://localhost:5000/api/admin/mentors')
                ]);

                const statsData = await statsRes.json();
                const coursesData = await coursesRes.json();
                const mentorsData = await mentorsRes.json();

                // Map strings to icons
                const mappedStats = statsData.map(s => ({
                    ...s,
                    icon: iconMap[s.icon] || <Users size={20} />
                }));

                setStats(mappedStats);
                setCourses(coursesData);
                setMentors(mentorsData);
            } catch (err) {
                console.error("Error fetching admin data:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="w-12 h-12 border-4 border-[#0089d1]/20 border-t-[#0089d1] rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-fade-in pb-20">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Admin Intelligence Console</h1>
                    <p className="text-slate-500">Institutional control for Rajalakshmi Engineering College.</p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={() => setShowAssignModal(true)}
                        className="flex items-center gap-2 px-5 py-3 bg-white text-slate-900 border border-slate-200 rounded-2xl font-bold hover:bg-slate-50 hover:shadow-md transition-all active:scale-95"
                    >
                        <UserPlus size={20} className="text-emerald-600" /> Assign Mentors
                    </button>
                    <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all hover:shadow-xl active:scale-95">
                        <Plus size={20} /> Create Module
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 group cursor-default">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-2xl ${stat.color} group-hover:scale-110 transition-transform`}>
                                {stat.icon}
                            </div>
                            <button className="text-slate-400 hover:text-slate-600"><MoreVertical size={18} /></button>
                        </div>
                        <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">{stat.label}</p>
                        <h3 className="text-3xl font-black text-slate-900 mt-1">{stat.value}</h3>
                    </div>
                ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-xl font-black text-slate-900">Curriculum & Learning Paths</h3>
                            <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                                <Search size={16} className="text-slate-400" />
                                <input type="text" placeholder="Filter courses..." className="bg-transparent border-none text-xs focus:outline-none" />
                            </div>
                        </div>

                        <div className="grid gap-4">
                            {courses.map((course, index) => (
                                <div key={index} className="group flex flex-col sm:flex-row sm:items-center justify-between p-6 rounded-[2rem] bg-slate-50 border border-slate-100 hover:bg-white hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-500/5 transition-all duration-300 cursor-pointer">
                                    <div className="flex items-center gap-5 mb-4 sm:mb-0">
                                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-slate-300 border border-slate-100 group-hover:border-emerald-100 group-hover:text-emerald-500 transition-colors">
                                            <BookOpen size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">{course.title}</h4>
                                            <div className="flex items-center gap-3 mt-1">
                                                <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${course.level === 'Beginner' ? 'bg-emerald-100 text-emerald-700' :
                                                    course.level === 'Intermediate' ? 'bg-sky-100 text-sky-700' : 'bg-purple-100 text-purple-700'
                                                    }`}>
                                                    {course.level}
                                                </span>
                                                <span className="text-xs text-slate-400 font-medium">{course.students} Students Enrolled</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-6">
                                        <div className="hidden md:flex flex-col items-end gap-1">
                                            <p className="text-[10px] font-bold text-slate-400 uppercase">Avg. Completion</p>
                                            <p className="text-sm font-black text-slate-700">{course.progress}%</p>
                                        </div>
                                        <div className="w-24 h-1.5 bg-slate-200 rounded-full overflow-hidden shrink-0">
                                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${course.progress}%` }}></div>
                                        </div>
                                        <span className={`px-4 py-1.5 ${course.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-200 text-slate-500'
                                            } text-xs font-bold rounded-xl`}>{course.status}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl shadow-slate-900/20 group">
                        <div className="absolute -top-20 -right-20 w-48 h-48 bg-emerald-500/20 rounded-full blur-[80px] group-hover:bg-emerald-500/30 transition-colors duration-500"></div>
                        <h3 className="text-2xl font-black mb-4 relative z-10 italic">System Vitality</h3>
                        <p className="text-slate-400 text-sm mb-10 relative z-10 leading-relaxed">
                            Rajalakshmi Engineering College node is currently operating at peak efficiency.
                        </p>

                        <div className="space-y-8 relative z-10">
                            {[
                                { label: 'Network Latency', value: '12ms', progress: 15, color: 'bg-emerald-500' },
                                { label: 'Storage Cluster', value: '450GB', progress: 45, color: 'bg-sky-500' },
                                { label: 'Active Sessions', value: '820', progress: 80, color: 'bg-orange-500' },
                            ].map((item, i) => (
                                <div key={i} className="space-y-3">
                                    <div className="flex items-center justify-between font-bold text-xs uppercase tracking-widest opacity-80">
                                        <span>{item.label}</span>
                                        <span>{item.value}</span>
                                    </div>
                                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                                        <div className={`h-full ${item.color} rounded-full transition-all duration-1000`} style={{ width: `${item.progress}%` }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button className="w-full mt-12 py-4 bg-white/5 hover:bg-white/10 rounded-2xl font-bold transition-all border border-white/10 text-sm flex items-center justify-center gap-2">
                            Access Infrastructure Logs <ArrowUpRight size={16} />
                        </button>
                    </div>

                    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                        <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                            <TrendingUp size={20} className="text-emerald-500" /> Recent Activity
                        </h3>
                        <div className="space-y-6">
                            {[1, 2, 3].map((_, i) => (
                                <div key={i} className="flex gap-4 p-3 rounded-2xl hover:bg-slate-50 transition-colors cursor-pointer">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2 shrink-0"></div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-800">New batch 'Placement-Ready' added</p>
                                        <p className="text-xs text-slate-400 mt-1">2 hours ago</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Mentor Assignment Modal */}
            {showAssignModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" onClick={() => setShowAssignModal(false)}></div>
                    <div className="relative bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden animate-fade-in">
                        <div className="px-10 py-8 border-b border-slate-50 flex justify-between items-center">
                            <div>
                                <h3 className="text-2xl font-black text-slate-900">Assign Mentor</h3>
                                <p className="text-sm text-slate-500">Manual mapping override for high-priority batches.</p>
                            </div>
                            <button
                                onClick={() => setShowAssignModal(false)}
                                className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-all"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-10">
                            <div className="flex items-center gap-2 mb-10">
                                {[1, 2, 3].map((s) => (
                                    <React.Fragment key={s}>
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${assignmentStep === s ? 'bg-slate-900 text-white' :
                                            assignmentStep > s ? 'bg-emerald-500 text-white' : 'bg-slate-50 text-slate-400'
                                            }`}>
                                            {assignmentStep > s ? <Check size={20} /> : s}
                                        </div>
                                        {s < 3 && <div className={`flex-1 h-0.5 ${assignmentStep > s ? 'bg-emerald-500' : 'bg-slate-100'}`}></div>}
                                    </React.Fragment>
                                ))}
                            </div>

                            {assignmentStep === 1 ? (
                                <div className="space-y-6">
                                    <p className="font-bold text-slate-900 mb-4">Step 1: Select Mentor</p>
                                    <div className="space-y-3 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                                        {mentors.map((m, i) => (
                                            <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-emerald-500/30 hover:bg-white hover:shadow-xl hover:shadow-emerald-500/5 transition-all cursor-pointer group">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-slate-300 group-hover:text-emerald-500 border border-slate-100 transition-colors">
                                                        <Users size={20} />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-slate-900">{m.name}</p>
                                                        <p className="text-xs text-slate-500">{m.expertise} expert</p>
                                                    </div>
                                                </div>
                                                <span className="text-xs font-bold text-slate-400">{m.mentees}/20 SLOTS</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center py-10">
                                    <p className="text-slate-500 mb-2">Refining assignments for...</p>
                                    <h2 className="text-2xl font-black text-slate-900 italic">2nd Year CSE 'A' Batch</h2>
                                </div>
                            )}
                        </div>

                        <div className="px-10 py-8 bg-slate-50 flex justify-between items-center">
                            <button
                                className="text-slate-500 font-bold text-sm hover:text-slate-900"
                                onClick={() => setAssignmentStep(Math.max(1, assignmentStep - 1))}
                            >
                                Previous Step
                            </button>
                            <button
                                className="px-8 py-3.5 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-xl active:scale-95"
                                onClick={() => {
                                    if (assignmentStep < 3) setAssignmentStep(assignmentStep + 1);
                                    else setShowAssignModal(false);
                                }}
                            >
                                {assignmentStep === 3 ? 'Confirm & Map' : 'Next Step'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
