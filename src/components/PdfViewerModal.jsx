import React, { useEffect } from 'react';
import { X, ExternalLink, Download } from 'lucide-react';

export default function PdfViewerModal({ isOpen, onClose, fileUrl, title, isLocal }) {
    if (!isOpen) return null;

    // Optional: Clean up body overflow
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-2 sm:p-6 bg-black/90 backdrop-blur-md">
            <div className="bg-[#1e293b] border border-white/20 rounded-3xl w-full h-full max-w-7xl shadow-2xl overflow-hidden flex flex-col transform transition-all" dir="rtl">
                {/* Header */}
                <div className="px-4 sm:px-6 py-4 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-indigo-900/40 to-purple-900/40">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                            <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-lg sm:text-xl font-bold text-white max-w-[200px] sm:max-w-xl truncate">{title}</h3>
                            <p className="text-xs text-indigo-300">عرض الملف داخل الموقع</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">
                        {isLocal && (
                            <a
                                href={fileUrl}
                                download={title}
                                className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors font-semibold border border-white/10"
                                title="تحميل الملف"
                            >
                                <Download className="w-4 h-4" />
                                <span className="hidden sm:inline">تحميل</span>
                            </a>
                        )}
                        <a
                            href={fileUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 sm:px-4 sm:py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-colors font-semibold shadow-lg shadow-indigo-500/20 flex items-center gap-2"
                            title="فتح في نافذة جديدة"
                        >
                            <ExternalLink className="w-4 h-4" />
                            <span className="hidden sm:inline">نافذة جديدة</span>
                        </a>
                        <div className="w-px h-8 bg-white/10 mx-1"></div>
                        <button
                            onClick={onClose}
                            className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl transition-colors border border-red-500/20"
                            title="إغلاق"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 w-full bg-slate-100 relative">
                    <iframe
                        src={fileUrl}
                        className="w-full h-full border-0 absolute inset-0"
                        title={title}
                        loading="lazy"
                    />
                </div>
            </div>
        </div>
    );
}
