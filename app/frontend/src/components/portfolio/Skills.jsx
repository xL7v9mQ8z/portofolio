import React from 'react';
import { Card } from '../ui/card';
import { skillsData } from '../../data/mock';

const Skills = () => {
    return (
        <section id="skills" className="py-24 bg-transparent pop-up-scroll">
            <div className="w-full px-6 lg:pl-32 lg:pr-12 xl:pl-48 xl:pr-16">
                <div className="text-left mb-16">
                    <span className="text-teal-600 font-medium tracking-wide">KEAHLIAN</span>
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2">
                        Kompetensi
                    </h2>
                    <div className="w-20 h-1 bg-teal-500 mt-4 rounded-full" />
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {skillsData.map((category, index) => (
                        <Card key={index} className="p-8 border-0 shadow-lg bg-white hover:shadow-xl transition-all duration-300 card-hover skill-category fade-in-scroll">
                            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <span className="w-2 h-6 bg-teal-500 rounded-full" />
                                {category.category}
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {category.items.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-4 py-2 bg-gray-50 text-gray-700 text-sm font-medium rounded-lg border border-gray-100 hover:border-teal-200 hover:bg-teal-50 transition-colors"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </Card>
                    ))}
                </div>

                {/* Focus Areas */}
                <div className="mt-16 p-8 bg-gray-900 rounded-2xl text-white">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h4 className="text-2xl font-bold mb-4">Area Fokus Utama</h4>
                            <p className="text-gray-400 leading-relaxed">
                                Minat saya berfokus pada offensive security. saya aktif berlatih melalui CyClab, TryHackMe, HackTheBox, dan platform CTF lainnya untuk mengasah kemampuan eksploitasi secara praktis, serta berkomitmen memahami teknik-teknik serangan secara mendalam agar dapat mengidentifikasi dan mengomunikasikan risiko di dunia nyata.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-gray-800 rounded-xl border border-gray-700">
                                <p className="text-teal-400 font-bold mb-1">Defense</p>
                                <p className="text-xs text-gray-500 uppercase tracking-tighter">Blue Team</p>
                            </div>
                            <div className="p-4 bg-gray-800 rounded-xl border border-gray-700">
                                <p className="text-pink-400 font-bold mb-1">Offense</p>
                                <p className="text-xs text-gray-500 uppercase tracking-tighter">Red Team</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
