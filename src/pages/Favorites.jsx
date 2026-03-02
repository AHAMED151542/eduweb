import React, { useState, useEffect } from 'react';
import { getFavorites, subjects, updateItem } from '../lib/data';
import { Bookmark, Download, File, FileText, Heart, Eye, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import PdfViewerModal from '../components/PdfViewerModal';

export default function Favorites() {
    const [favorites, setFavorites] = useState([]);
    const [viewingItem, setViewingItem] = useState(null);
    const [viewerUrl, setViewerUrl] = useState('');

    useEffect(() => {
        getFavorites().then(setFavorites);
    }, []);

    const closeViewer = () => {
        setViewingItem(null);
        setViewerUrl('');
    };

    const toggleFavorite = async (item) => {
        const updated = { ...item, isFavorite: !item.isFavorite };
        await updateItem(item.subjectId, item.type, updated);
        setFavorites(favorites.filter(f => f.id !== item.id)); // Remove from list if unfavorited
    };

    const toggleLike = async (item) => {
        const isLiked = item.userLiked;
        const updated = {
            ...item,
            likes: isLiked ? Math.max(0, item.likes - 1) : (item.likes || 0) + 1,
            userLiked: !isLiked
        };
        await updateItem(item.subjectId, item.type, updated);
        setFavorites(favorites.map(i => i.id === item.id ? updated : i));
    };

    if (favorites.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
                <div className="w-32 h-32 rounded-full glass-panel flex items-center justify-center bg-purple-500/10 border-purple-500/20 shadow-xl shadow-purple-500/10">
                    <Bookmark className="w-16 h-16 text-purple-400" />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white mb-3">لا توجد عناصر مفضلة</h2>
                    <p className="text-gray-400 max-w-md mx-auto text-lg">لم تقم بإضافة أي كتب أو مذكرات إلى مفضلتك بعد. تصفح المواد التعليمية وابدأ بالحفظ!</p>
                </div>
                <Link to="/" className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-full transition-all shadow-lg shadow-indigo-500/30 hover:-translate-y-1">
                    استكشاف المواد
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4 border-b border-white/10 pb-6 mb-8">
                <div className="p-3 bg-purple-500/20 text-purple-400 rounded-2xl border border-purple-500/30">
                    <Bookmark className="w-8 h-8" />
                </div>
                <div>
                    <h1 className="text-3xl font-black text-white">المحفوظات والمفضلة</h1>
                    <p className="text-gray-400 mt-1">وصول سريع لموادك الدراسية المفضلة</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favorites.map((item) => {
                    const Icon = item.type === 'books' ? File : FileText;
                    const subject = subjects.find(s => s.id === item.subjectId);

                    return (
                        <div key={item.id} className="glass-panel p-6 flex flex-col gap-4 hover:border-indigo-500/50 transition-all hover:shadow-xl hover:-translate-y-1 group relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -mr-16 -mt-16 transition-opacity opacity-0 group-hover:opacity-100"></div>

                            <div className="flex items-start justify-between relative z-10">
                                <div className="flex items-center gap-3">
                                    <div className={`p-3 rounded-xl bg-gradient-to-br ${subject?.color || 'from-gray-500 to-gray-400'} text-white shadow-lg`}>
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block bg-white/5 px-2 py-0.5 rounded border border-white/10 w-max">
                                            {subject?.name || 'غير معروف'}
                                        </span>
                                        <span className="text-xs text-indigo-300 mt-1 block">{item.date}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button onClick={() => toggleLike(item)} className={`hover:scale-110 transition-transform p-2 rounded-full ${item.userLiked ? 'bg-pink-500/20 text-pink-500' : 'bg-white/5 text-gray-400'}`}>
                                        <Heart className={`w-4 h-4 ${item.userLiked ? 'fill-pink-500' : ''}`} />
                                    </button>
                                    <button onClick={() => toggleFavorite(item)} className="text-purple-400 hover:scale-110 transition-transform bg-purple-500/10 p-2 rounded-full">
                                        <Bookmark className="w-4 h-4 fill-purple-400" />
                                    </button>
                                </div>
                            </div>

                            <div className="relative z-10 mt-2">
                                <h3 className="text-xl font-bold text-gray-100 mb-2 truncate" title={item.title}>
                                    {item.title}
                                </h3>
                                <p className="text-gray-400 text-sm line-clamp-2 min-h-[40px]">
                                    {item.description || 'لا يوجد وصف متاح'}
                                </p>
                            </div>

                            <div className="mt-auto pt-4 border-t border-white/5 relative z-10 flex gap-2">
                                <button
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setViewerUrl(item.url);
                                        setViewingItem(item);
                                    }}
                                    className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-colors text-sm font-bold shadow-lg shadow-purple-500/20"
                                >
                                    <Eye className="w-4 h-4" />
                                    <span>عرض</span>
                                </button>
                                <a
                                    href={item.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors text-sm font-bold shadow-lg shadow-indigo-500/20"
                                >
                                    <ExternalLink className="w-4 h-4" />
                                    <span>رابط</span>
                                </a>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Viewer Modal */}
            <PdfViewerModal
                isOpen={!!viewingItem}
                onClose={closeViewer}
                fileUrl={viewerUrl}
                title={viewingItem?.title || "عرض الملف"}
                isLocal={false}
            />
        </div>
    );
}
