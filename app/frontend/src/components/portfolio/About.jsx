import React from 'react';
import { Code, Target, Flag } from 'lucide-react';
import { Card } from '../ui/card';
import { profileData } from '../../data/mock';

const About = () => {
    const stats = [
        { label: 'Proyek Selesai', value: '3', icon: Code },
        { label: 'IPK', value: profileData.gpa, icon: Target },
        { label: 'CTF-Flags Captured', value: '15+', icon: Flag }
    ];

    return (
        <section id="about" className="py-24 bg-transparent overflow-hidden pop-up-scroll">
            <div className="w-full px-6 lg:pl-32 lg:pr-12 xl:pl-48 xl:pr-16 fade-in-scroll">
                <div className="mb-12 text-left">
                    <span className="text-teal-600 font-medium tracking-wide">TENTANG SAYA</span>
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2 uppercase">
                        MINAT SAYA FOKUS PADA <span className="text-teal-600">OFFENSIVE SECURITY</span>
                    </h2>
                </div>

                <div className="w-full">
                    {/* Bio Section */}
                    <div className="mb-10">
                        <p className="text-gray-600 leading-relaxed text-lg mb-8">
                            Cara terbaik untuk mempertahankan sebuah sistem adalah dengan memahami bagaimana sistem itu bisa ditembus. Saya senang mempelajari teknik-teknik serangan, aktif berlatih melalui CTF, dan memahami bagaimana kerentanan teknis bisa berdampak pada risiko sistem di dunia nyata.
                        </p>
                        <Card className="p-8 bg-gray-900 text-white border-0 shadow-xl relative overflow-hidden mb-12">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2" />
                            <p className="italic text-gray-300 leading-relaxed text-lg relative z-10">
                                "Tujuan saya adalah untuk terus belajar dan berkontribusi dalam membangun masa depan digital yang lebih aman bagi semua orang."
                            </p>
                        </Card>
                    </div>

                    {/* Stats Row Horizontal */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 fade-in-scroll">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-left p-6 rounded-2xl bg-gray-50 border border-gray-100 shadow-md hover:shadow-2xl transition-all duration-300 card-hover group hover:bg-teal-50">
                                <stat.icon className="w-8 h-8 text-teal-600 mb-3 group-hover:text-teal-700 transition-colors" />
                                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                                <p className="text-sm text-gray-500 uppercase font-medium tracking-wide mt-1">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
