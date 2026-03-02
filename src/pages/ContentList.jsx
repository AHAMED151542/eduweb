import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, Plus, Upload, File, FileText, Download, Heart, Bookmark, Tag, Eye, ExternalLink } from 'lucide-react';
import { subjects, getItems, saveItem, updateItem } from '../lib/data';
import { saveFile } from '../lib/db';
import PdfViewerModal from '../components/PdfViewerModal';

export default function ContentList() {
    const { id, type } = useParams();
    const subject = subjects.find(s => s.id === id);
    const [items, setItems] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [uploadData, setUploadData] = useState({ title: '', description: '', url: '', tags: '' });
    const [uploadType, setUploadType] = useState('url');
    const [selectedFile, setSelectedFile] = useState(null);
    const [viewingItem, setViewingItem] = useState(null);
    const [viewerUrl, setViewerUrl] = useState('');
    const [isUploading, setIsUploading] = useState(false);

    useEffect(() => {
        if (subject && type) {
            getItems(id, type).then(setItems);
        }
    }, [id, type]);

    const closeViewer = () => {
        setViewingItem(null);
        setViewerUrl('');
    };

    if (!subject) return <div className="text-center mt-20 text-xl text-red-400">المادة غير موجودة</div>;

    const typeName = type === 'books' ? 'الكتب الدراسية' : 'المذكرات والملخصات';
    const Icon = type === 'books' ? File : FileText;

    const handleUpload = async (e) => {
        e.preventDefault();
        if (uploadData.title) {
            setIsUploading(true);
            let finalUrl = uploadData.url || '#';

            try {
                if (uploadType === 'file' && selectedFile) {
                    const fileId = `file_${Date.now()}`;
                    finalUrl = await saveFile(fileId, selectedFile);
                }

                await saveItem(id, type, {
                    title: uploadData.title,
                    description: uploadData.description,
                    url: finalUrl,
                    fileName: selectedFile?.name || '',
                    tags: uploadData.tags.split(',').map(t => t.trim()).filter(Boolean),
                    date: new Date().toLocaleDateString('ar-SA')
                });

                const newItems = await getItems(id, type);
                setItems(newItems);
                setIsModalOpen(false);
                setUploadData({ title: '', description: '', url: '', tags: '' });
                setSelectedFile(null);
                setUploadType('url');
            } catch (error) {
                alert("عذراً، حدث خطأ أثناء الحفظ.");
                console.error("Storage Error:", error);
            } finally {
                setIsUploading(false);
            }
        }
    };

    const toggleFavorite = async (item) => {
        const updated = { ...item, isFavorite: !item.isFavorite };
        await updateItem(id, type, updated);
        setItems(items.map(i => i.id === item.id ? updated : i));
    };

    const toggleLike = async (item) => {
        const isLiked = item.userLiked;
        const updated = {
            ...item,
            likes: isLiked ? Math.max(0, item.likes - 1) : (item.likes || 0) + 1,
            userLiked: !isLiked
        };
        await updateItem(id, type, updated);
        setItems(items.map(i => i.id === item.id ? updated : i));
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6 mb-8 relative">
                <div className="flex items-center gap-4">
                    <Link to={`/subject/${subject.id}`} className="p-2 bg-white/5 hover:bg-white/20 rounded-xl transition-colors border border-white/10">
                        <ArrowRight className="w-6 h-6 text-gray-300" />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-black text-white flex items-center gap-3">
                            {typeName}
                            <span className={`text-sm font-bold px-3 py-1 rounded-full bg-gradient-to-r ${subject.color} text-white shadow-lg`}>
                                {subject.name}
                            </span>
                        </h1>
                        <p className="text-sm text-gray-400 mt-2">تصفح وشارك أفضل المحزم التعليمية هنا</p>
                    </div>
                </div>

                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl transition-all font-bold shadow-lg shadow-indigo-500/30 hover:scale-105"
                >
                    <Plus className="w-5 h-5" />
                    <span>إضافة جديد</span>
                </button>
            </div>

            {items.length === 0 ? (
                <div className="glass-panel text-center py-20 flex flex-col items-center justify-center gap-4 border-dashed border-2 border-white/20">
                    <div className="w-24 h-24 rounded-full bg-indigo-500/10 flex items-center justify-center mb-4 border border-indigo-500/20">
                        <Upload className="w-10 h-10 text-indigo-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-100">لا يوجد محتوى حالياً</h3>
                    <p className="text-gray-400 max-w-md text-lg">كن أول من يساهم في إثراء هذه المادة! شارك زملائك بأفضل الكتب والمذكرات.</p>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="mt-4 px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors font-semibold"
                    >
                        إضافة ملف الآن
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items.map((item) => (
                        <div key={item.id} className="glass-panel p-6 flex flex-col gap-4 hover:border-indigo-500/50 transition-all hover:shadow-xl hover:-translate-y-1 group relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -mr-16 -mt-16 transition-opacity opacity-0 group-hover:opacity-100"></div>

                            <div className="flex items-start justify-between relative z-10">
                                <div className="flex items-center gap-3">
                                    <div className={`p-3 rounded-xl bg-gradient-to-br ${subject.color} text-white shadow-lg`}>
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <span className="text-xs text-indigo-300 font-medium block">{item.date}</span>
                                        <div className="flex items-center gap-1 mt-1">
                                            <Heart className="w-3 h-3 text-pink-500 fill-pink-500" />
                                            <span className="text-xs text-gray-400 font-bold">{item.likes || 0}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => toggleLike(item)}
                                        className={`p-2 rounded-full transition-transform hover:scale-110 ${item.userLiked ? 'bg-pink-500/20 text-pink-500' : 'bg-white/5 text-gray-400 hover:text-pink-400 hover:bg-pink-500/10'}`}
                                    >
                                        <Heart className={`w-4 h-4 ${item.userLiked ? 'fill-pink-500' : ''}`} />
                                    </button>
                                    <button
                                        onClick={() => toggleFavorite(item)}
                                        className={`p-2 rounded-full transition-transform hover:scale-110 ${item.isFavorite ? 'bg-purple-500/20 text-purple-400' : 'bg-white/5 text-gray-400 hover:text-purple-400 hover:bg-purple-500/10'}`}
                                    >
                                        <Bookmark className={`w-4 h-4 ${item.isFavorite ? 'fill-purple-400' : ''}`} />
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

                            {item.tags && item.tags.length > 0 && (
                                <div className="flex flex-wrap gap-2 mt-2 relative z-10">
                                    {item.tags.map((tag, i) => (
                                        <span key={i} className="flex items-center gap-1 text-[10px] font-bold text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2 py-1 rounded-md">
                                            <Tag className="w-3 h-3" />
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}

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
                    ))}
                </div>
            )}

            {/* Upload Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
                    <div className="bg-[#1e293b] border border-white/10 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden text-right transform transition-all" dir="rtl">
                        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-indigo-600/20 to-purple-600/20">
                            <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                <Upload className="w-5 h-5 text-indigo-400" />
                                إضافة {type === 'books' ? 'كتاب' : 'مذكرة'} جديد
                            </h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white transition-colors bg-white/5 p-1 rounded-full hover:bg-white/10">
                                <Plus className="w-5 h-5 rotate-45" />
                            </button>
                        </div>

                        <form onSubmit={handleUpload} className="p-6 space-y-5">
                            <div>
                                <label className="block text-sm font-bold text-gray-300 mb-1.5">العنوان <span className="text-red-400">*</span></label>
                                <input
                                    type="text"
                                    required
                                    value={uploadData.title}
                                    onChange={(e) => setUploadData({ ...uploadData, title: e.target.value })}
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder-gray-600 text-sm font-medium"
                                    placeholder="مثال: كتاب الرياضيات الجزء الأول"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-300 mb-1.5">الوصف (إختياري)</label>
                                <textarea
                                    value={uploadData.description}
                                    onChange={(e) => setUploadData({ ...uploadData, description: e.target.value })}
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all resize-none h-24 placeholder-gray-600 text-sm font-medium"
                                    placeholder="أضف وصفاً مختصراً يوضح محتوى الملف..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-300 mb-1.5">الوسوم (مفصولة بفاصلة)</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={uploadData.tags}
                                        onChange={(e) => setUploadData({ ...uploadData, tags: e.target.value })}
                                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 pr-10 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder-gray-600 text-sm font-medium"
                                        placeholder="امتحانات, ملخصات, الفصل الأول..."
                                    />
                                    <Tag className="absolute right-3 top-3.5 w-4 h-4 text-gray-500" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-300 mb-3">طريقة الرفع <span className="text-red-400">*</span></label>
                                <div className="grid grid-cols-2 gap-3 mb-4">
                                    <button
                                        type="button"
                                        onClick={() => setUploadType('url')}
                                        className={`py-2 px-4 rounded-xl flex items-center justify-center gap-2 font-bold transition-all ${uploadType === 'url' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'}`}
                                    >
                                        <Plus className="w-4 h-4" /> رابط خارجي
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setUploadType('file')}
                                        className={`py-2 px-4 rounded-xl flex items-center justify-center gap-2 font-bold transition-all ${uploadType === 'file' ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30' : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'}`}
                                    >
                                        <Upload className="w-4 h-4" /> رفع ملف (PDF...)
                                    </button>
                                </div>

                                {uploadType === 'url' ? (
                                    <>
                                        <input
                                            type="url"
                                            required={uploadType === 'url'}
                                            value={uploadData.url}
                                            onChange={(e) => setUploadData({ ...uploadData, url: e.target.value })}
                                            className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder-gray-600 text-sm font-medium"
                                            placeholder="https://drive.google.com/..."
                                            dir="ltr"
                                        />
                                        <p className="text-xs font-medium text-gray-500 mt-2 flex items-center gap-1">
                                            ملاحظة: ضع رابط الملف المرفوع على Google Drive أو Dropbox.
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        <input
                                            type="file"
                                            required={uploadType === 'file'}
                                            accept=".pdf,.doc,.docx,.ppt,.pptx,.txt"
                                            onChange={(e) => setSelectedFile(e.target.files[0])}
                                            className="block w-full text-sm text-gray-400 file:mr-4 file:py-3 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-purple-600 file:text-white hover:file:bg-purple-500 file:transition-all cursor-pointer bg-black/20 border border-white/10 rounded-xl"
                                        />
                                        <p className="text-xs font-medium text-gray-500 mt-2 flex items-center gap-1">
                                            ملاحظة: سيتم حفظ الملف في المتصفح بأمان، وبلا حدود للحجم تقريباً.
                                        </p>
                                    </>
                                )}
                            </div>

                            <div className="pt-4 flex gap-3">
                                <button type="submit" disabled={isUploading} className={`flex-1 font-bold py-3 rounded-xl transition-all shadow-lg ${isUploading ? 'bg-gray-500 cursor-not-allowed text-white/70' : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 hover:shadow-indigo-500/40 text-white shadow-indigo-500/20'}`}>
                                    {isUploading ? 'جاري الرفع والسحابة...' : 'رفع ونشر'}
                                </button>
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold py-3 rounded-xl transition-all">
                                    إلغاء
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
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
