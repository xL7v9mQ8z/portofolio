import React from 'react';
import { Mail, Linkedin, Github, MapPin } from 'lucide-react';
import { Card } from '../ui/card';
import { profileData } from '../../data/mock';

const Contact = () => {
    const contactInfo = [
        {
            icon: Mail,
            label: 'Email',
            value: profileData.email,
            href: `mailto:${profileData.email}`,
            color: 'hover:bg-teal-50 hover:text-teal-600',
        },
        {
            icon: Linkedin,
            label: 'LinkedIn',
            value: 'LinkedIn Profile',
            href: profileData.linkedin,
            color: 'hover:bg-blue-50 hover:text-blue-600',
        },
        {
            icon: Github,
            label: 'GitHub',
            value: 'GitHub Profile',
            href: profileData.github,
            color: 'hover:bg-gray-100 hover:text-gray-900',
        },
        {
            icon: MapPin,
            label: 'Lokasi',
            value: profileData.location,
            href: null,
            color: 'hover:bg-teal-50 hover:text-teal-600',
        },
    ];

    return (
        <section id="contact" className="py-24 bg-transparent pop-up-scroll">
            <div className="w-full px-6 lg:pl-32 lg:pr-12 xl:pl-48 xl:pr-16 fade-in-scroll">
                {/* Section Header */}
                <div className="text-left mb-16">
                    <span className="text-teal-600 font-medium tracking-wide">KONTAK</span>
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2">
                        Mari Terhubung
                    </h2>
                    <div className="w-20 h-1 bg-teal-500 mt-4 rounded-full" />
                    <p className="text-gray-600 mt-4 max-w-2xl ">
                        Tertarik untuk berkolaborasi atau memiliki pertanyaan? Jangan ragu untuk menghubungi saya melalui saluran di bawah ini!
                    </p>
                </div>

                <div className="max-w-4xl ">
                    <div className="grid md:grid-cols-2 gap-6">
                        {contactInfo.map((item, index) => (
                            <Card
                                key={index}
                                className={`p-6 border border-gray-100 transition-all duration-300 card-hover group ${item.color} ${item.href ? 'cursor-pointer' : ''}`}
                            >
                                {item.href ? (
                                    <a
                                        href={item.href}
                                        target={item.href.startsWith('mailto') ? '_self' : '_blank'}
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-5"
                                    >
                                        <div className="p-4 bg-gray-50 rounded-xl transition-colors group-hover:bg-white">
                                            <item.icon className="w-6 h-6 text-gray-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500 mb-1">{item.label}</p>
                                            <p className="font-bold text-gray-900">{item.value}</p>
                                        </div>
                                    </a>
                                ) : (
                                    <div className="flex items-center gap-5">
                                        <div className="p-4 bg-gray-50 rounded-xl transition-colors group-hover:bg-white">
                                            <item.icon className="w-6 h-6 text-gray-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500 mb-1">{item.label}</p>
                                            <p className="font-bold text-gray-900">{item.value}</p>
                                        </div>
                                    </div>
                                )}
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
