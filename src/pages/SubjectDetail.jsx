import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Book, FileText, ArrowRight, ArrowLeft } from 'lucide-react';
import * as Icons from 'lucide-react';
import { subjects } from '../lib/data';

export default function SubjectDetail() {
    const { id } = useParams();
    const subject = subjects.find(s => s.id === id);

    if (!subject) {
        return (
            <div className="text-center mt-20">
                <h2 className="text-2xl text-red-400">المادة غير موجودة</h2>
                <Link to="/" className="text-indigo-400 hover:text-indigo-300 mt-4 inline-block">
                    العودة للرئيسية
                </Link>
            </div>
        );
    }

    const options = [
        {
            id: 'books',
            title: 'الكتب المدرسية',
            description: 'تصفح ورفع الكتب الأصلية الخاصة بالمادة',
            icon: Book,
            color: 'from-blue-600 to-cyan-500',
            stats: '٢٤ كتاب متاح'
        },
        {
            id: 'notes',
            title: 'مذكرات وملخصات',
            description: 'تلاخيص، مراجعات نهائية، ونماذج اختبارات',
            icon: FileText,
            color: 'from-emerald-600 to-teal-500',
            stats: '١٥٦ ملخص متاح'
        }
    ];

    return (
        <div className="max-w-5xl mx-auto space-y-12 pb-10">
            <div className="relative h-64 rounded-3xl overflow-hidden glass-panel border-white/10 shadow-2xl">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay"
                    style={{ backgroundImage: `url(${subject.banner})` }}
                />
                <div className={`absolute inset-0 bg-gradient-to-r ${subject.color} opacity-80`} />

                <div className="absolute inset-0 p-8 sm:p-12 flex flex-col justify-end">
                    <Link to="/" className="absolute top-8 right-8 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full transition-all border border-white/20 hover:scale-110">
                        <ArrowRight className="w-6 h-6 text-white" />
                    </Link>
                    <div className="flex items-center gap-6">
                        <div className="p-4 bg-white/20 backdrop-blur-md rounded-2xl shadow-xl border border-white/30 hidden sm:block">
                            {React.createElement(Icons[subject.icon], { className: "w-12 h-12 text-white" })}
                        </div>
                        <div>
                            <h1 className="text-4xl sm:text-5xl font-black text-white drop-shadow-lg mb-2">
                                مادة {subject.name}
                            </h1>
                            <p className="text-lg text-white/90 font-medium max-w-xl">
                                اختر القسم المناسب لك للبدء في المذاكرة وتحميل الملفات الأهم.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 px-4 sm:px-0">
                {options.map((option) => (
                    <Link to={`/subject/${subject.id}/${option.id}`} key={option.id}>
                        <div className={`glass-panel p-8 sm:p-12 h-full hover:-translate-y-2 transition-all duration-500 cursor-pointer group relative overflow-hidden border border-white/10 hover:border-white/30 hover:shadow-2xl hover:shadow-${option.color.split('-')[1]}-500/20 rounded-3xl`}>
                            <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 bg-gradient-to-br ${option.color} transition-opacity duration-500`} />

                            <div className="absolute top-8 left-8 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                                <div className={`p-3 rounded-full bg-gradient-to-l ${option.color} text-white shadow-lg`}>
                                    <ArrowLeft className="w-6 h-6" />
                                </div>
                            </div>

                            <div className="flex flex-col items-start gap-6 relative z-10 w-full">
                                <div className={`p-6 rounded-3xl bg-gradient-to-br ${option.color} text-white shadow-xl group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}>
                                    <option.icon className="w-12 h-12" />
                                </div>

                                <div className="space-y-3 w-full">
                                    <h2 className="text-3xl font-black text-white w-full text-right">
                                        {option.title}
                                    </h2>
                                    <p className="text-gray-400 text-lg w-full text-right font-medium">
                                        {option.description}
                                    </p>

                                    <div className="pt-6 w-full text-right">
                                        <span className="inline-block px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-bold text-gray-300">
                                            {option.stats}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
