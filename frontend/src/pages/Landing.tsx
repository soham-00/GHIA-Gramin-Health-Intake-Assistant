import { User, Stethoscope, ArrowRight } from 'lucide-react';

import { Link } from 'react-router-dom';

const Landing = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] space-y-12 animate-in fade-in duration-700">
            <div className="text-center space-y-4 max-w-2xl px-4">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-100 text-emerald-800 text-sm font-medium border border-emerald-200 mb-4 animate-in slide-in-from-top-4 duration-500">
                    👋 Welcome to GHIA
                </div>
                <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                    Modern Healthcare for <span className="text-emerald-600">Everyone</span>
                </h1>
                <p className="text-lg text-slate-600 leading-relaxed max-w-lg mx-auto">
                    Choose your role to get started. Whether you're a patient needing care or a doctor reviewing cases, we're here to help.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl px-4">
                {/* Patient Card */}
                <Link to="/patient" className="group relative overflow-hidden bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-xl hover:border-emerald-500/30 transition-all duration-300 transform hover:-translate-y-1">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-full -mr-16 -mt-16 transition-all group-hover:bg-emerald-100"></div>

                    <div className="relative z-10 flex flex-col h-full bg-transparent">
                        <div className="p-4 bg-emerald-100 rounded-xl w-fit mb-6 group-hover:bg-emerald-600 transition-colors duration-300">
                            <User className="w-8 h-8 text-emerald-700 group-hover:text-white transition-colors" />
                        </div>

                        <h2 className="text-2xl font-bold text-slate-900 mb-2">I am a Patient</h2>
                        <p className="text-slate-500 mb-8 flex-grow">
                            Start a new consultation. Describe your symptoms using voice or text in your preferred language.
                        </p>

                        <div className="flex items-center text-emerald-600 font-semibold group-hover:translate-x-2 transition-transform">
                            Start Intake <ArrowRight className="ml-2 w-4 h-4" />
                        </div>
                    </div>
                </Link>

                {/* Doctor Card */}
                <Link to="/doctor" className="group relative overflow-hidden bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-xl hover:border-blue-500/30 transition-all duration-300 transform hover:-translate-y-1">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-16 -mt-16 transition-all group-hover:bg-blue-100"></div>

                    <div className="relative z-10 flex flex-col h-full bg-transparent">
                        <div className="p-4 bg-blue-100 rounded-xl w-fit mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                            <Stethoscope className="w-8 h-8 text-blue-700 group-hover:text-white transition-colors" />
                        </div>

                        <h2 className="text-2xl font-bold text-slate-900 mb-2">I am a Doctor</h2>
                        <p className="text-slate-500 mb-8 flex-grow">
                            Access the physician dashboard. Review patient intakes, verify diagnoses, and manage treatments.
                        </p>

                        <div className="flex items-center text-blue-600 font-semibold group-hover:translate-x-2 transition-transform">
                            Open Dashboard <ArrowRight className="ml-2 w-4 h-4" />
                        </div>
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default Landing;
