import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { subjects, getStats } from '../lib/data';

export default function Home() {
    const [stats, setStats] = useState({ totalBooks: 0, totalNotes: 0, totalFavorites: 0, totalLikes: 0 });

    useEffect(() => {
        getStats().then(setStats);
    }, []);

    const container = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemAnim = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    const statCards = [
        { label: 'الكتب المرفوعة', value: stats.totalBooks, icon: 'Book', color: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
        { label: 'المذكرات', value: stats.totalNotes, icon: 'FileText', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
        { label: 'المفضلة', value: stats.totalFavorites, icon: 'Bookmark', color: 'bg-purple-500/10 text-purple-400 border-purple-500/20' },
        { label: 'عدد الإعجابات', value: stats.totalLikes, icon: 'Heart', color: 'bg-pink-500/10 text-pink-400 border-pink-500/20' },
    ];

    return (
        <div className="space-y-12">
            {/* Dashboard Stats */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            >
                {statCards.map((stat, i) => {
                    const IconComponent = Icons[stat.icon];
                    return (
                        <div key={i} className={`glass-panel border p-5 flex items-center justify-between ${stat.color}`}>
                            <div>
                                <h4 className="text-2xl font-black mb-1 text-white">{stat.value}</h4>
                                <p className="text-sm opacity-80 font-medium">{stat.label}</p>
                            </div>
                            <div className="p-3 bg-white/5 rounded-xl">
                                <IconComponent className="w-6 h-6" />
                            </div>
                        </div>
                    );
                })}
            </motion.div>

            {/* Main Intro */}
            <div className="text-center space-y-4 pt-6">
                <motion.h1
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="text-3xl sm:text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-l from-indigo-400 via-purple-400 to-pink-400 pb-2"
                >
                    أهلاً بك في عالم المعرفة المفتوح
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-gray-300 max-w-2xl mx-auto font-medium"
                >
                    اكتشف، ارفع، وشارك أفضل الكتب المدرسية والمذكرات. قم باختيار المادة للبدء فوراً.
                </motion.p>
            </div>

            {/* Subjects Grid */}
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
                {subjects.map((subject) => {
                    const IconComponent = Icons[subject.icon];
                    return (
                        <motion.div key={subject.id} variants={itemAnim}>
                            <Link to={`/subject/${subject.id}`}>
                                <div className="glass-panel h-[200px] hover:bg-white/10 transition-all duration-300 group cursor-pointer relative overflow-hidden flex flex-col items-center justify-center border border-white/5 hover:border-white/20 hover:-translate-y-1 hover:shadow-2xl shadow-black/50">
                                    {/* Background Image overlay with blur */}
                                    <div
                                        className="absolute inset-0 bg-cover bg-center opacity-20 group-hover:opacity-40 transition-opacity duration-500 scale-105 group-hover:scale-100"
                                        style={{ backgroundImage: `url(${subject.banner})` }}
                                    />
                                    <div className={`absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent`} />

                                    <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-br ${subject.color} transition-opacity duration-300`} />

                                    <div className="relative z-10 flex flex-col items-center gap-4">
                                        <div className={`p-4 rounded-2xl bg-gradient-to-br ${subject.color} text-white shadow-xl group-hover:scale-110 transition-transform duration-300`}>
                                            <IconComponent className="w-8 h-8" />
                                        </div>

                                        <h2 className="text-2xl font-black text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-l group-hover:from-white group-hover:to-gray-300 transition-all duration-300">
                                            {subject.name}
                                        </h2>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    );
                })}
            </motion.div>
        </div>
    );
}
