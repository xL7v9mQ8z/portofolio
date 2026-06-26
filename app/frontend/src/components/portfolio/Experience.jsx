import React from 'react';
import { Users, Calendar } from 'lucide-react';
import { Card } from '../ui/card';
import { experienceData } from '../../data/mock';

const Experience = () => {
    const organizations = experienceData.filter((exp) => exp.type === 'organization');

    return (
        <section id="experience" className="py-24 bg-transparent pop-up-scroll">
            <div className="w-full px-6 lg:pl-32 lg:pr-12 xl:pl-48 xl:pr-16 fade-in-scroll">
                {/* Section Header */}
                <div className="text-left mb-16">
                    <span className="text-teal-600 font-medium tracking-wide">PENGALAMAN</span>
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2">
                        Pengalaman Organisasi
                    </h2>
                    <div className="w-20 h-1 bg-teal-500 mt-4 rounded-full" />
                </div>

                <div className="w-full">
                    <div className="flex items-center gap-3 mb-8 justify-start">
                        <div className="p-2 bg-gray-900 rounded-lg shadow-lg">
                            <Users className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">Organisasi</h3>
                    </div>

                    <div className={`grid gap-6 ${organizations.length === 1 ? 'w-full grid-cols-1' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
                        {organizations.map((exp) => (
                            <Card
                                key={exp.id}
                                className="p-6 border-0 shadow-md hover:shadow-xl transition-all duration-300 bg-white hover:bg-teal-50 relative overflow-hidden group"
                            >
                                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-teal-500" />
                                <div className="pl-4">
                                    <div className="flex items-start justify-between mb-2">
                                        <h4 className="text-lg font-bold text-gray-900 group-hover:text-teal-600 transition-colors">
                                            {exp.title}
                                        </h4>
                                    </div>
                                    <p className="text-teal-600 font-semibold text-sm mb-3">
                                        {exp.organization}
                                    </p>
                                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">{exp.description}</p>
                                    <div className="flex items-center gap-2 text-gray-400 text-xs font-medium">
                                        <Calendar className="w-4 h-4" />
                                        <span>{exp.period}</span>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
