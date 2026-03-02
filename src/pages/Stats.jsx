import React, { useState, useEffect } from 'react';
import { getStats } from '../lib/data';
import { BarChart2, Book, FileText, Heart, Bookmark } from 'lucide-react';

export default function Stats() {
    const [stats, setStats] = useState({ totalBooks: 0, totalNotes: 0, totalFavorites: 0, totalLikes: 0 });

    useEffect(() => {
        getStats().then(setStats);
    }, []);

    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4 border-b border-white/10 pb-6 mb-8">
                <div className="p-3 bg-blue-500/20 text-blue-400 rounded-2xl border border-blue-500/30">
                    <BarChart2 className="w-8 h-8" />
                </div>
                <div>
                    <h1 className="text-3xl font-black text-white">إحصائيات المنصة</h1>
                    <p className="text-gray-400 mt-1">نظرة عامة على نشاطك والمحتوى المرفوع</p>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="glass-panel p-6 border-blue-500/20 flex flex-col items-center justify-center text-center gap-3">
                    <Book className="w-12 h-12 text-blue-400" />
                    <div className="text-4xl font-black text-white">{stats.totalBooks}</div>
                    <div className="text-gray-400 font-medium">إجمالي الكتب</div>
                </div>

                <div className="glass-panel p-6 border-emerald-500/20 flex flex-col items-center justify-center text-center gap-3">
                    <FileText className="w-12 h-12 text-emerald-400" />
                    <div className="text-4xl font-black text-white">{stats.totalNotes}</div>
                    <div className="text-gray-400 font-medium">إجمالي المذكرات</div>
                </div>

                <div className="glass-panel p-6 border-purple-500/20 flex flex-col items-center justify-center text-center gap-3">
                    <Bookmark className="w-12 h-12 text-purple-400" />
                    <div className="text-4xl font-black text-white">{stats.totalFavorites}</div>
                    <div className="text-gray-400 font-medium">العناصر المفضلة</div>
                </div>

                <div className="glass-panel p-6 border-pink-500/20 flex flex-col items-center justify-center text-center gap-3">
                    <Heart className="w-12 h-12 text-pink-400" />
                    <div className="text-4xl font-black text-white">{stats.totalLikes}</div>
                    <div className="text-gray-400 font-medium">إجمالي الإعجابات</div>
                </div>
            </div>

            <div className="glass-panel p-8 mt-8 text-center border-white/10">
                <h3 className="text-xl font-bold text-white mb-2">أداء رائع!</h3>
                <p className="text-gray-400">استمر في استكشاف ورفع المزيد من المحتوى لتعم الفائدة للجميع.</p>
            </div>
        </div>
    );
}
