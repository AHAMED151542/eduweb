import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Bookmark, BarChart2, Settings, X, Menu } from 'lucide-react';

export default function Sidebar() {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { to: '/', icon: Home, label: 'الرئيسية' },
        { to: '/favorites', icon: Bookmark, label: 'المفضلة' },
        { to: '/stats', icon: BarChart2, label: 'الإحصائيات' },
        { to: '/settings', icon: Settings, label: 'الإعدادات' },
    ];

    const SidebarContent = () => (
        <div className="p-6 h-full flex flex-col gap-2">
            <div className="flex items-center justify-between lg:hidden mb-6">
                <h3 className="text-sm font-bold text-white">القائمة</h3>
                <button onClick={() => setIsOpen(false)} className="p-2 text-gray-400 hover:text-white bg-white/5 rounded-full">
                    <X className="w-5 h-5" />
                </button>
            </div>

            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 px-3 hidden lg:block">القائمة الرئيسية</h3>

            {links.map((link) => (
                <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-medium ${isActive
                            ? 'bg-indigo-600 shadow-lg shadow-indigo-500/30 text-white'
                            : 'text-gray-300 hover:bg-white/5 hover:text-white'
                        }`
                    }
                >
                    <link.icon className="w-5 h-5" />
                    <span>{link.label}</span>
                </NavLink>
            ))}

            <div className="mt-auto glass-panel p-4 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border-indigo-500/30">
                <h4 className="font-bold text-white mb-1 text-sm">نسخة تجريبية</h4>
                <p className="text-xs text-gray-400">جميع البيانات تحفظ محلياً لتجربة سريعة وآمنة.</p>
            </div>
        </div>
    );

    return (
        <>
            {/* Mobile Toggle Button */}
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 z-50 p-4 bg-indigo-600 text-white rounded-full shadow-2xl shadow-indigo-500/50 lg:hidden border border-white/20"
            >
                <Menu className="w-6 h-6" />
            </button>

            {/* Desktop Sidebar */}
            <aside className="fixed right-0 top-16 w-64 h-[calc(100vh-4rem)] glass-panel rounded-none border-y-0 border-l border-r-0 hidden lg:block z-40 bg-[#0f172a]/80 backdrop-blur-xl">
                <SidebarContent />
            </aside>

            {/* Mobile Drawer Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 lg:hidden"
                    onClick={() => setIsOpen(false)}
                >
                    {/* Mobile Drawer Content */}
                    <aside
                        className="fixed right-0 top-0 w-72 h-full bg-[#0f172a] shadow-2xl border-l border-white/10"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <SidebarContent />
                    </aside>
                </div>
            )}
        </>
    );
}
