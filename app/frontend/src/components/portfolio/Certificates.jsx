import React from 'react';
import { Award, Calendar } from 'lucide-react';
import { Card } from '../ui/card';
import { certificatesData } from '../../data/mock';
import certGoogle from '../../assets/cert-google.png';
import certBnsp from '../../assets/cert-bnsp.png';

const certImages = {
    1: certGoogle,
    2: certBnsp,
};

const Certificates = () => {
    return (
        <section id="certificates" className="py-24 bg-white pop-up-scroll">
            <div className="max-w-6xl mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-16 fade-in-scroll">
                    <span className="text-teal-600 font-medium tracking-wide">SERTIFIKASI</span>
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2">
                        Pencapaian Profesional
                    </h2>
                    <div className="w-20 h-1 bg-teal-500 mx-auto mt-4 rounded-full" />
                    <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                        Kumpulan sertifikasi yang memvalidasi keahlian saya dalam bidang keamanan siber dan teknologi informasi.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
                    {certificatesData.map((cert) => (
                        <Card
                            key={cert.id}
                            className="bg-white overflow-hidden group border-0 shadow-lg hover:shadow-2xl transition-all duration-300 card-hover fade-in-scroll"
                        >
                            <div className="h-48 sm:h-64 bg-gray-50 relative overflow-hidden flex items-center justify-center p-4">
                                <img
                                    src={certImages[cert.id]}
                                    alt={cert.name}
                                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-teal-600/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-lg shadow-sm">
                                    <Award className="w-5 h-5 text-teal-600" />
                                </div>
                            </div>

                            <div className="p-8">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-teal-600 transition-colors leading-tight mb-2">
                                            {cert.name}
                                        </h3>
                                        <div className="flex items-center gap-2 text-teal-600 font-semibold text-sm">
                                            <span>{cert.issuer}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 text-gray-500 text-sm">
                                    <Calendar className="w-4 h-4" />
                                    <span>Diperoleh: {cert.date}</span>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certificates;
