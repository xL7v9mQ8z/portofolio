import React from 'react';
import { Code, Target, Shield } from 'lucide-react';
import { Card } from '../ui/card';
import { profileData } from '../../data/mock';
import profileAboutImg from '../../assets/profile-about.png';

const About = () => {
    const stats = [
        { label: 'Proyek Selesai', value: '3', icon: Code },
        { label: 'Sertifikasi', value: '2', icon: Shield },
        { label: 'IPK', value: profileData.gpa, icon: Target },
    ];

    return (
        <section id="about" className="py-24 bg-white overflow-hidden pop-up-scroll">
            <div className="max-w-6xl mx-auto px-6 fade-in-scroll">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="relative">
                        <div className="absolute -top-10 -left-10 w-64 h-64 bg-teal-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" />
                        <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000" />

                        <div className="relative group shimmer-container">
                            <div className="absolute inset-0 bg-teal-600 rounded-2xl rotate-3 group-hover:rotate-0 transition-transform duration-300 -z-10" />
                            <div className="w-full h-[400px] bg-gray-100 rounded-2xl overflow-hidden flex items-center justify-center border-4 border-white shadow-xl">
                                <img
                                    src={profileAboutImg}
                                    alt={`Tentang ${profileData.name}`}
                                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                                />
                            </div>
                        </div>
                    </div>

                    <div>
                        <span className="text-teal-600 font-medium tracking-wide">TENTANG SAYA</span>
                        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2 mb-6 uppercase">
                            FOKUS SAYA TERLETAK PADA <span className="text-teal-600">OFFENSIVE SECURITY</span>
                        </h2>
                        <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                            {profileData.bio} Saya percaya, untuk membangun pertahanan yang tak tertembus, kita harus paham cara menembusnya terlebih dahulu.
                        </p>

                        <div className="grid grid-cols-3 gap-4 mb-10 fade-in-scroll">
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center p-4 rounded-xl bg-gray-50 border border-gray-100">
                                    <stat.icon className="w-6 h-6 text-teal-600 mx-auto mb-2" />
                                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                                    <p className="text-xs text-gray-500 uppercase font-medium">{stat.label}</p>
                                </div>
                            ))}
                        </div>

                        <Card className="p-6 bg-gray-900 text-white border-0 shadow-lg">
                            <p className="italic text-gray-300 leading-relaxed">
                                "Tujuan saya adalah untuk terus belajar dan berkontribusi dalam membangun masa depan digital yang lebih aman bagi semua orang."
                            </p>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
