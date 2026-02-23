import React from 'react';
import { BookOpen, Users, GraduationCap } from 'lucide-react';

const Features = () => {
    const features = [
        {
            title: 'Structured Coursework',
            description: 'Comprehensive English communication modules from Foundations to Placement Focus.',
            icon: <BookOpen className="text-emerald-600" size={32} />,
            bgColor: 'bg-soft-green/30',
            borderColor: 'border-soft-green/50',
        },
        {
            title: 'Mentor-Mentee Interaction',
            description: 'Guided peer-to-peer sessions focusing on real-world communication and confidence building.',
            icon: <Users className="text-orange-600" size={32} />,
            bgColor: 'bg-pastel-orange/30',
            borderColor: 'border-pastel-orange/50',
        },
        {
            title: 'Placement Readiness',
            description: 'Specific training modules designed to help you ace interviews and professional presentations.',
            icon: <GraduationCap className="text-sky-600" size={32} />,
            bgColor: 'bg-calm-blue/30',
            borderColor: 'border-calm-blue/50',
        },
    ];

    return (
        <section className="py-24 bg-[#fdfdfd]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl font-bold text-slate-900 mb-6">What We Provide</h2>
                    <p className="text-lg text-slate-600">
                        A holistic approach to language improvement, combining theory with intensive practice and expert guidance.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="card group hover:scale-[1.02] transition-all duration-300 flex flex-col items-center text-center p-10">
                            <div className={`w-20 h-20 ${feature.bgColor} ${feature.borderColor} border rounded-[2rem] flex items-center justify-center mb-8 shrink-0 group-hover:rotate-6 transition-transform`}>
                                {feature.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                            <p className="text-slate-600 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
