import React from 'react';
import { Activity } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Layout = ({ children, language, setLanguage }: { children: React.ReactNode, language?: string, setLanguage?: (lang: string) => void }) => {
    const location = useLocation();

    return (

        <div className="h-screen bg-slate-50 flex flex-col overflow-hidden">
            <header className="bg-emerald-600 text-white shadow-lg shrink-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center space-x-3 hover:opacity-90 transition">
                        <div className="p-2 bg-white rounded-lg">
                            <Activity className="h-6 w-6 text-emerald-600" />
                        </div>
                        <div>
                            <h1 className="font-bold text-xl tracking-tight">GHIA</h1>
                            <p className="text-xs text-emerald-100 font-medium hidden sm:block">Gramin Health Intake Assistant</p>
                        </div>
                    </Link>

                    <div className="flex items-center space-x-4">
                        {/* Dynamic Page Header */}
                        {location.pathname === '/patient' && (
                            <div className="hidden md:flex items-center space-x-4">
                                <div className="text-right">
                                    <h2 className="text-lg font-bold leading-tight">New Patient Intake</h2>
                                    <p className="text-xs text-emerald-100/80">Patient Details & Symptoms</p>
                                </div>

                                {/* Language Selector moved to Navbar */}
                                {language && setLanguage && (
                                    <div className="bg-emerald-700/50 rounded-lg p-1 border border-emerald-500/30 flex items-center space-x-2">
                                        <span className="text-xs font-semibold text-emerald-100 pl-2 whitespace-nowrap">Language</span>
                                        <select
                                            value={language}
                                            onChange={(e) => setLanguage(e.target.value)}
                                            className="bg-transparent text-sm font-medium text-white px-2 py-1 outline-none cursor-pointer hover:bg-emerald-600/50 rounded focus:ring-2 focus:ring-white/20"
                                        >
                                            <option value="hi" className="bg-white text-slate-900">Hindi (हिंदी)</option>
                                            <option value="en" className="bg-white text-slate-900">English</option>
                                            <option value="bn" className="bg-white text-slate-900">Bengali (বাংলা)</option>
                                            <option value="ta" className="bg-white text-slate-900">Tamil (தமிழ்)</option>
                                            <option value="te" className="bg-white text-slate-900">Telugu (తెలుగు)</option>
                                            <option value="mr" className="bg-white text-slate-900">Marathi (मराठी)</option>
                                        </select>
                                    </div>
                                )}
                            </div>
                        )}
                        {location.pathname === '/doctor' && (
                            <div className="hidden md:block text-right">
                                <h2 className="text-lg font-bold leading-tight">Doctor Dashboard</h2>
                                <p className="text-xs text-emerald-100/80">Real-time Monitoring</p>
                            </div>
                        )}

                        <div className="flex items-center space-x-2 pl-4 border-l border-emerald-500/30">
                            <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></div>
                            <span className="text-xs font-semibold bg-emerald-700/50 px-3 py-1 rounded-full border border-emerald-500/30">
                                System Online
                            </span>
                        </div>
                    </div>
                </div>
            </header>

            <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 overflow-hidden relative flex flex-col animate-in fade-in duration-500">
                {children}
            </main>

            <footer className="bg-white border-t border-slate-200 shrink-0">
                <div className="max-w-7xl mx-auto px-4 py-4 text-center text-slate-500 text-sm">
                    <p>© 2026 GHIA System • Rural Healthcare Initiative</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
