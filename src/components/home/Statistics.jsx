import React from 'react';

const Statistics = () => {
    const stats = [
        { label: 'Average Rating', value: '4.9/5', description: 'Based on 500+ reviews' },
        { label: 'Students Trained', value: '2,000+', description: 'Across various batches' },
        { label: 'Mentoring Sessions', value: '15k+', description: 'Conducted successfully' },
    ];

    return (
        <section className="py-20 bg-slate-900 text-white rounded-[3rem] mx-4 sm:mx-6 lg:mx-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-3 gap-12 text-center">
                    {stats.map((stat, index) => (
                        <div key={index} className="relative group">
                            {index !== stats.length - 1 && (
                                <div className="hidden md:block absolute top-1/2 -right-6 w-px h-12 bg-white/20 -translate-y-1/2"></div>
                            )}
                            <h3 className="text-5xl font-extrabold mb-2 group-hover:scale-110 transition-transform duration-300">
                                {stat.value}
                            </h3>
                            <p className="text-emerald-400 font-bold mb-1 uppercase tracking-wider text-sm">{stat.label}</p>
                            <p className="text-slate-400 text-sm">{stat.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Statistics;
