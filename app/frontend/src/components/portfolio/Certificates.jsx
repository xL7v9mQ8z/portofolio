import React from 'react';
import { Award, Calendar } from 'lucide-react';
import { Card } from '../ui/card';
import { certificatesData } from '../../data/mock';

const Certificates = () => {
    return (
        <section id="certificates" className="py-24 bg-transparent pop-up-scroll">
            <div className="w-full px-6 lg:pl-32 lg:pr-12 xl:pl-48 xl:pr-16">
                <div className="text-left mb-16 fade-in-scroll">
                    <span className="text-teal-600 font-medium tracking-wide">SERTIFIKASI</span>
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2">
                        Pencapaian Profesional
                    </h2>
                    <div className="w-20 h-1 bg-teal-500 mt-4 rounded-full" />
                    <p className="text-gray-600 mt-4 w-full">
                        Kumpulan sertifikasi yang memvalidasi keahlian saya dalam bidang keamanan siber dan teknologi informasi.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 xl:grid-cols-4 gap-6">
                    {certificatesData.map((cert) => (
                        <Card
                            key={cert.id}
                            className="bg-gray-50 hover:bg-teal-50 group border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 card-hover fade-in-scroll p-6 flex flex-col h-full"
                        >
                            <div className="mb-4 bg-teal-100/50 w-12 h-12 rounded-xl flex items-center justify-center text-teal-600">
                                <Award className="w-6 h-6" />
                            </div>

                            <div className="flex-grow">
                                <h3 className="text-lg font-bold text-gray-900 group-hover:text-teal-600 transition-colors leading-tight mb-3">
                                    {cert.name}
                                </h3>
                                <div className="inline-flex items-center px-3 py-1 bg-white border border-gray-200 rounded-full text-teal-600 font-semibold text-xs mb-4">
                                    {cert.issuer}
                                </div>
                            </div>

                            <div className="flex items-center gap-2 text-gray-500 text-sm mt-auto pt-4 border-t border-gray-200">
                                <Calendar className="w-4 h-4" />
                                <span>Diperoleh: {cert.date}</span>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certificates;
