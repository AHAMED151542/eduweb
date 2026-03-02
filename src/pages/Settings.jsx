import React from 'react';
import { Settings as SettingsIcon, Shield, User, Bell, Palette } from 'lucide-react';

export default function Settings() {
    const sections = [
        {
            title: 'إعدادات الحساب',
            icon: User,
            color: 'text-indigo-400',
            bg: 'bg-indigo-500/20 border-indigo-500/30',
            items: ['تعديل الملف الشخصي', 'تغيير كلمة المرور', 'البريد الإلكتروني']
        },
        {
            title: 'المظهر',
            icon: Palette,
            color: 'text-pink-400',
            bg: 'bg-pink-500/20 border-pink-500/30',
            items: ['الوضع الداكن (مفعل)', 'السمات والألوان']
        },
        {
            title: 'الإشعارات',
            icon: Bell,
            color: 'text-emerald-400',
            bg: 'bg-emerald-500/20 border-emerald-500/30',
            items: ['إشعارات المتصفح', 'إشعارات البريد', 'الملفات الجديدة']
        },
        {
            title: 'الخصوصية والأمان',
            icon: Shield,
            color: 'text-purple-400',
            bg: 'bg-purple-500/20 border-purple-500/30',
            items: ['من يمكنه رؤية ملفي', 'البيانات المحفوظة', 'تسجيل الخروج']
        }
    ];

    return (
        <div className="space-y-8 pb-12">
            <div className="flex items-center gap-4 border-b border-white/10 pb-6 mb-8">
                <div className="p-3 bg-gray-500/20 text-gray-400 rounded-2xl border border-gray-500/30">
                    <SettingsIcon className="w-8 h-8" />
                </div>
                <div>
                    <h1 className="text-3xl font-black text-white">الإعدادات</h1>
                    <p className="text-gray-400 mt-1">تخصيص تجربتك في المنصة</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {sections.map((section, idx) => (
                    <div key={idx} className="glass-panel p-6 hover:shadow-xl hover:border-white/20 transition-all group">
                        <div className="flex items-center gap-4 mb-6">
                            <div className={`p-3 rounded-xl border ${section.bg} ${section.color}`}>
                                <section.icon className="w-6 h-6" />
                            </div>
                            <h2 className="text-xl font-bold text-white">{section.title}</h2>
                        </div>

                        <div className="space-y-3">
                            {section.items.map((item, i) => (
                                <div key={i} className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 cursor-pointer transition-colors group-hover:border-white/5 border border-transparent">
                                    <span className="text-gray-300 font-medium">{item}</span>
                                    <div className="w-8 h-4 rounded-full bg-white/10 flex items-center p-0.5">
                                        <div className="w-3 h-3 rounded-full bg-gray-500" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex justify-end mt-8">
                <button className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-500/30 hover:-translate-y-1">
                    حفظ التغييرات
                </button>
            </div>
        </div>
    );
}
