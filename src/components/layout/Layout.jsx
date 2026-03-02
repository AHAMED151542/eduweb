import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { BookOpen, Search, Bell, User } from 'lucide-react';
import Sidebar from './Sidebar';

export default function Layout() {
    return (
        <div className="min-h-screen flex flex-col overflow-hidden relative">
            {/* Animated Background Orbs */}
            <div className="bg-orb orb-1"></div>
            <div className="bg-orb orb-2"></div>
            <div className="bg-orb orb-3"></div>

            {/* Navbar Option */}
            <nav className="fixed top-0 w-full z-50 glass-panel border-b border-t-0 border-x-0 rounded-none bg-[#0f172a]/70 backdrop-blur-xl">
                <div className="w-full px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-4 lg:gap-8 w-1/2 lg:w-1/3">
                            <Link to="/" className="flex flex-shrink-0 items-center gap-2 text-xl lg:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-l from-indigo-400 to-purple-400 hover:opacity-80 transition-opacity">
                                <BookOpen className="w-6 h-6 lg:w-8 lg:h-8 text-indigo-400" />
                                <span className="hidden sm:block">منصتي الدراسية</span>
                            </Link>
                        </div>

                        <div className="hidden md:flex flex-1 max-w-xl">
                            <div className="relative w-full">
                                <input
                                    type="text"
                                    placeholder="ابحث عن مواد، كتب، أو مذكرات..."
                                    className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-indigo-500 focus:bg-white/10 transition-all font-medium placeholder-gray-500"
                                />
                                <Search className="absolute right-4 top-2.5 w-4 h-4 text-gray-400" />
                            </div>
                        </div>

                        <div className="flex items-center justify-end gap-4 w-1/3">
                            <button className="p-2 relative text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-colors">
                                <Bell className="w-5 h-5" />
                                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-[#0f172a]"></span>
                            </button>
                            <div className="h-8 w-px bg-white/10 mx-2"></div>
                            <button className="flex items-center gap-3 hover:bg-white/5 p-1 pr-3 rounded-full transition-colors border border-transparent hover:border-white/10">
                                <div className="text-right hidden sm:block">
                                    <div className="text-sm font-bold text-white leading-tight">طالب مميز</div>
                                    <div className="text-xs text-indigo-400">الصف الثاني عشر</div>
                                </div>
                                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-lg">
                                    <User className="w-5 h-5" />
                                </div>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content Area */}
            <div className="flex flex-1 pt-16">
                <Sidebar />

                <main className="flex-1 w-full lg:pr-64 min-h-[calc(100vh-4rem)] pb-20 lg:pb-0">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
                        <Outlet />
                    </div>

                    <footer className="mt-8 py-6 text-center text-sm text-gray-500 border-t border-white/5">
                        <p>© 2026 منصتي الدراسية. تم تصميمه للتميز والإبداع.</p>
                    </footer>
                </main>
            </div>
        </div>
    );
}
