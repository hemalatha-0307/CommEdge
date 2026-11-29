import React, { useState, useEffect } from 'react';
import {
    Users,
    Calendar,
    CheckCircle2,
    MessageSquare,
    Clock,
    ExternalLink
} from 'lucide-react';

const MentorDashboard = ({ user }) => {
    const [mentees, setMentees] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMentorData = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/mentor/mentees?mentor_id=${user?.id}`);
                const data = await response.json();
                // Map API data to original UI format
                setMentees(data.map(m => ({
                    name: m.name,
                    progress: m.progress,
                    batch: m.email,
                    session: 'Tomorrow, 10 AM' // Hardcoded session for now
                })));
            } catch (err) {
                console.error("Error fetching mentor data:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchMentorData();
    }, [user]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="w-12 h-12 border-4 border-[#0089d1]/20 border-t-[#0089d1] rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Mentor Dashboard</h1>
                    <p className="text-slate-500">Manage your mentees and track their progress.</p>
                </div>
                <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg active:scale-95">
                    <Calendar size={20} /> Schedule New Session
                </button>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <h3 className="text-xl font-bold text-slate-900">Your Assigned Mentees</h3>
                    <div className="grid sm:grid-cols-2 gap-6">
                        {mentees.map((mentee, index) => (
                            <div key={index} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 border border-slate-100 group-hover:bg-slate-900 group-hover:text-white transition-colors duration-300">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 group-hover:text-slate-900 transition-colors">{mentee.name}</h4>
                                        <p className="text-xs text-slate-500">{mentee.batch}</p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-slate-500 font-medium">Communication Progress</span>
                                        <span className="font-extrabold text-slate-900">{mentee.progress}%</span>
                                    </div>
                                    <div className="w-full h-2 bg-slate-50 rounded-full overflow-hidden">
                                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${mentee.progress}%` }}></div>
                                    </div>
                                    <div className="flex items-center justify-between mt-4">
                                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-50 text-slate-600 text-xs font-bold rounded-full">
                                            <Clock size={12} /> {mentee.session}
                                        </span>
                                        <button className="text-slate-400 hover:text-slate-900 transition-colors">
                                            <ExternalLink size={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                        <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                            <MessageSquare size={20} className="text-emerald-600" /> Pending Feedback
                        </h3>
                        <div className="space-y-4">
                            <div className="p-4 rounded-2xl bg-orange-50 border border-orange-100">
                                <p className="text-xs text-orange-600 font-bold mb-1 uppercase tracking-wider">Awaiting Scores</p>
                                <p className="text-sm font-bold text-slate-900 mb-4">Session with Priya Patel (Group Discussion Practice)</p>
                                <button className="w-full py-2.5 bg-orange-600 text-white rounded-xl text-sm font-bold hover:bg-orange-700 transition-colors">
                                    Provide Feedback
                                </button>
                            </div>
                            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center border border-slate-200">
                                        <CheckCircle2 size={16} className="text-emerald-500" />
                                    </div>
                                    <p className="text-sm font-medium text-slate-600">Rahul Sharma (Mock Drill)</p>
                                </div>
                                <span className="text-xs font-bold text-slate-400">Complete</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MentorDashboard;
