import React, { useState } from 'react';
import { Mail, Linkedin, Github, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { profileData } from '../../data/mock';

const Contact = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSent, setIsSent] = useState(false);

    const contactInfo = [
        {
            icon: Mail,
            label: 'Email',
            value: 'Kirim Pesan',
            href: '#contact-form',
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
            color: '',
        },
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const formData = new FormData(e.target);
        formData.append("access_key", process.env.REACT_APP_WEB3FORMS_ACCESS_KEY);

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                setIsSent(true);
                e.target.reset();
            } else {
                alert("Gagal mengirim pesan. Silakan coba lagi.");
            }
        } catch (error) {
            alert("Terjadi kesalahan. Silakan periksa koneksi internet Anda.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-24 bg-white pop-up-scroll">
            <div className="max-w-6xl mx-auto px-6 fade-in-scroll">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-teal-600 font-medium tracking-wide">KONTAK</span>
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2">
                        Mari Terhubung
                    </h2>
                    <div className="w-20 h-1 bg-teal-500 mx-auto mt-4 rounded-full" />
                    <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                        Tertarik untuk berkolaborasi atau memiliki pertanyaan? Jangan ragu untuk menghubungi saya melalui saluran di bawah ini!
                    </p>
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-6 mb-12">
                        {contactInfo.map((item, index) => (
                            <Card
                                key={index}
                                className={`p-6 border border-gray-100 transition-all duration-300 card-hover ${item.href ? 'cursor-pointer ' + item.color : ''
                                    }`}
                            >
                                {item.href ? (
                                    <a
                                        href={item.href}
                                        target={item.href.startsWith('http') ? '_blank' : '_self'}
                                        rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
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
                                        <div className="p-4 bg-gray-50 rounded-xl">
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

                    {/* Contact Form */}
                    <Card id="contact-form" className="p-8 border-border-light shadow-xl">
                        {isSent ? (
                            <div className="py-12 text-center">
                                <CheckCircle2 className="w-16 h-16 text-teal-500 mx-auto mb-4 animate-bounce" />
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">Pesan Terkirim!</h3>
                                <p className="text-gray-600">Terima kasih atas pesan Anda. Saya akan segera menghubungi Anda kembali.</p>
                                <Button
                                    onClick={() => setIsSent(false)}
                                    className="mt-8 bg-teal-600"
                                >
                                    Kirim Pesan Lain
                                </Button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Nama Lengkap</label>
                                        <Input
                                            name="name"
                                            placeholder="Masukkan nama Anda"
                                            required
                                            className="bg-gray-50 border-gray-200 focus:bg-white focus:ring-teal-500"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Email</label>
                                        <Input
                                            name="email"
                                            type="email"
                                            placeholder="email@contoh.com"
                                            required
                                            className="bg-gray-50 border-gray-200 focus:bg-white focus:ring-teal-500"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Subjek</label>
                                    <Input
                                        name="subject"
                                        placeholder="Apa yang ingin Anda bicarakan?"
                                        required
                                        className="bg-gray-50 border-gray-200 focus:bg-white focus:ring-teal-500"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Pesan</label>
                                    <Textarea
                                        name="message"
                                        placeholder="Tuliskan pesan Anda di sini..."
                                        rows={5}
                                        required
                                        className="bg-gray-50 border-gray-200 focus:bg-white focus:ring-teal-500"
                                    />
                                </div>
                                <Button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-teal-600 hover:bg-teal-700 text-white py-6 text-lg font-bold shadow-lg shadow-teal-500/20 transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2"
                                >
                                    {isSubmitting ? (
                                        <span className="flex items-center gap-2">
                                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                            Mengirim...
                                        </span>
                                    ) : (
                                        <>
                                            <Send size={20} />
                                            Kirim Pesan
                                        </>
                                    )}
                                </Button>
                            </form>
                        )}
                    </Card>
                </div>
            </div>
        </section>
    );
};

export default Contact;
