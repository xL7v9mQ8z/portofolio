import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { profileData } from '../../data/mock';

const Footer = () => {

    const quickLinks = [
        { label: 'Tentang', href: '#about' },
        { label: 'Proyek', href: '#projects' },
        { label: 'Sertifikat', href: '#certificates' },
        { label: 'Kontak', href: '#contact' },
    ];

    const scrollToSection = (href) => {
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <footer className="bg-gray-900 text-white">
            <div className="w-full px-6 lg:pl-32 lg:pr-6 xl:pl-48 xl:pr-8 py-12">
                <div className="grid md:grid-cols-3 gap-8 mb-8">
                    {/* Brand */}
                    <div>
                        <h3 className="text-xl font-bold mb-4">{profileData.name}</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Cybersecurity Engineering Student | Offensive Security Enthusiast
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            {quickLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            scrollToSection(link.href);
                                        }}
                                        className="text-gray-400 hover:text-teal-400 transition-colors text-sm"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h4 className="font-semibold mb-4">Ikuti Saya</h4>
                        <div className="flex gap-3">
                            <a
                                href={profileData.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 bg-gray-800 rounded-lg text-gray-400 hover:bg-gray-700 hover:text-white transition-colors"
                            >
                                <Github size={20} />
                            </a>
                            <a
                                href={profileData.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 bg-gray-800 rounded-lg text-gray-400 hover:bg-blue-600 hover:text-white transition-colors"
                            >
                                <Linkedin size={20} />
                            </a>
                            <a
                                href={`mailto:${profileData.email}`}
                                className="p-2 bg-gray-800 rounded-lg text-gray-400 hover:bg-teal-600 hover:text-white transition-colors"
                            >
                                <Mail size={20} />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
