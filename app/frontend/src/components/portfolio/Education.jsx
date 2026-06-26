import React from 'react';
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react';
import { Card } from '../ui/card';
import { educationData, profileData } from '../../data/mock';

const Education = () => {
    return (
        <section id="education" className="py-24 bg-transparent pop-up-scroll">
            <div className="w-full px-6 lg:pl-32 lg:pr-12 xl:pl-48 xl:pr-16 fade-in-scroll">
                {/* Section Header */}
                <div className="text-left mb-16">
                    <span className="text-teal-600 font-medium tracking-wide">PENDIDIKAN</span>
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2">
                        Latar Belakang Akademik
                    </h2>
                    <div className="w-20 h-1 bg-teal-500 mt-4 rounded-full" />
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Education Card */}
                    <Card className="lg:col-span-2 p-8 border-0 shadow-lg bg-white hover:shadow-2xl transition-all duration-300 hover:bg-teal-50 group card-hover">
                        <div className="flex items-start gap-4 mb-6">
                            <div className="p-3 bg-teal-100 rounded-xl">
                                <GraduationCap className="w-8 h-8 text-teal-600" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900">{educationData.university}</h3>
                                <p className="text-gray-600">{educationData.major}</p>
                            </div>
                        </div>

                        <div className="grid sm:grid-cols-3 gap-4 mb-8">
                            <div className="p-4 bg-gray-50 rounded-xl">
                                <div className="flex items-center gap-2 text-gray-500 mb-1">
                                    <BookOpen className="w-4 h-4" />
                                    <span className="text-sm">Jenjang</span>
                                </div>
                                <p className="font-semibold text-gray-900">{educationData.degree}</p>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-xl">
                                <div className="flex items-center gap-2 text-gray-500 mb-1">
                                    <Calendar className="w-4 h-4" />
                                    <span className="text-sm">Periode</span>
                                </div>
                                <p className="font-semibold text-gray-900">{educationData.period}</p>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-xl">
                                <div className="flex items-center gap-2 text-gray-500 mb-1">
                                    <Award className="w-4 h-4" />
                                    <span className="text-sm">IPK</span>
                                </div>
                                <p className="font-semibold text-teal-600">{educationData.gpa}</p>
                            </div>
                        </div>

                        {/* Relevant Coursework */}
                        <div>
                            <h4 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">
                                Mata Kuliah Relevan
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {educationData.coursework.map((course, index) => (
                                    <span
                                        key={index}
                                        className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm"
                                    >
                                        {course}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </Card>

                    {/* Stats Card */}
                    <div className="space-y-6">
                        <Card className="p-6 border-0 shadow-lg bg-gray-900 text-white">
                            <h4 className="text-sm font-medium text-gray-400 mb-2">Status Akademik</h4>
                            <p className="text-3xl font-bold mb-1">Semester {profileData.semester}</p>
                            <p className="text-gray-400">Mahasiswa Aktif</p>
                        </Card>

                        <Card className="p-6 border-0 shadow-lg bg-white hover:shadow-2xl transition-all duration-300 hover:bg-teal-50 group card-hover">
                            <h4 className="text-sm font-medium text-gray-500 mb-4">Pencapaian Akademik</h4>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-600">IPK Kumulatif</span>
                                    <span className="font-bold text-teal-600">{profileData.gpa}</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2">
                                    <div
                                        className="bg-teal-500 h-2 rounded-full transition-all duration-1000"
                                        style={{ width: `${(parseFloat(profileData.gpa) / 4) * 100}%` }}
                                    />
                                </div>
                            </div>
                        </Card>

                        <Card className="p-6 border-0 shadow-lg bg-teal-50 hover:shadow-2xl transition-all duration-300 card-hover group">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-teal-500 rounded-lg">
                                    <Award className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <p className="text-sm text-teal-700">Target</p>
                                    <p className="font-semibold text-teal-900">Cum Laude</p>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Education;
