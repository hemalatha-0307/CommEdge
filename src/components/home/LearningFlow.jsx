import React from 'react';
import { Shield, MessageCircle, Rocket } from 'lucide-react';

const LearningFlow = () => {
    const steps = [
        {
            title: 'Foundations',
            description: 'Master the basics of grammar, vocabulary, and sentence structure.',
            icon: <Shield className="text-emerald-600" />,
            color: 'bg-soft-green/20 text-emerald-700',
        },
        {
            title: 'Communication',
            description: 'Develop fluency through peer-to-peer dialogues and real-world scenarios.',
            icon: <MessageCircle className="text-orange-600" />,
            color: 'bg-pastel-orange/20 text-orange-700',
        },
        {
            title: 'Placement Focus',
            description: 'Polish your skills for competitive interviews and professional readiness.',
            icon: <Rocket className="text-sky-600" />,
            color: 'bg-calm-blue/20 text-sky-700',
        },
    ];

    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-4xl font-bold text-slate-900 mb-16">The CommEdge Journey</h2>

                <div className="relative flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4 px-12">
                    {/* Connector Line */}
                    <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-slate-100 -translate-y-1/2 -z-10 mx-24"></div>

                    {steps.map((step, index) => (
                        <div key={index} className="flex-1 flex flex-col items-center max-w-sm">
                            <div className={`w-16 h-16 rounded-full ${step.color} border-4 border-white shadow-xl flex items-center justify-center mb-6 relative`}>
                                {step.icon}
                                <div className="absolute -top-1 -right-1 w-6 h-6 bg-slate-900 text-white text-xs font-bold rounded-full flex items-center justify-center border-2 border-white">
                                    {index + 1}
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                            <p className="text-slate-600 text-sm">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LearningFlow;
