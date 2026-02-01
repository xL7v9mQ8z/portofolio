import React from 'react';
import { Card } from '../ui/card';
import { galleryData } from '../../data/mock';
import workshopImg from '../../assets/gallery-workshop.png';
import ctfImg from '../../assets/gallery-ctf.png';
import communityImg from '../../assets/gallery-community.png';

const galleryImages = {
    'gallery-workshop.png': workshopImg,
    'gallery-ctf.png': ctfImg,
    'gallery-community.png': communityImg,
};

const Gallery = () => {
    return (
        <section id="gallery" className="py-24 bg-gray-50 pop-up-scroll">
            <div className="max-w-6xl mx-auto px-6 fade-in-scroll">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-teal-600 font-medium tracking-wide">GALERI KEGIATAN</span>
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2">
                        Aktivitas & Komunitas
                    </h2>
                    <div className="w-20 h-1 bg-teal-500 mx-auto mt-4 rounded-full" />
                    <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                        Momen berharga dalam perjalanan saya mengeksplorasi dunia keamanan siber dan berkontribusi dalam komunitas.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {galleryData.map((item) => (
                        <Card
                            key={item.id}
                            className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 card-hover"
                        >
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    src={galleryImages[item.image]}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <div className="absolute bottom-4 left-4">
                                    <span className="px-3 py-1 bg-teal-500 text-white text-xs font-bold rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                        {item.category}
                                    </span>
                                </div>
                            </div>
                            <div className="p-6 bg-white">
                                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
