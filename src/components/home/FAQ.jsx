import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const faqs = [
        {
            question: "Is this platform free for all students?",
            answer: "Yes, CommEdge is an internal platform developed for Rajalakshmi Engineering College students to improve their communication skills."
        },
        {
            question: "How are mentors selected?",
            answer: "Mentors are students with high proficiency and communication skills, selected through a rigorous assessment process by the faculty."
        },
        {
            question: "Can I choose my own mentor?",
            answer: "Mentors are currently assigned by the Admin based on their expertise and the mentee's learning requirements for optimal results."
        },
        {
            question: "How often are the sessions conducted?",
            answer: "Sessions are typically scheduled once or twice a week, depending on the coursework module and mentor availability."
        }
    ];

    return (
        <section className="py-24 bg-[#fdfdfd]">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">Frequently Asked Questions</h2>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="card !p-0 overflow-hidden">
                            <button
                                className="w-full text-left px-8 py-6 flex justify-between items-center bg-white hover:bg-slate-50 transition-colors"
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            >
                                <span className="text-lg font-semibold text-slate-900">{faq.question}</span>
                                {openIndex === index ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
                            </button>
                            {openIndex === index && (
                                <div className="px-8 pb-6 bg-white prose prose-slate">
                                    <p className="text-slate-600 animate-fade-in">{faq.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
