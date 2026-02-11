import { useEffect, useState } from 'react';
import { Activity, Users, AlertTriangle, Clock, RefreshCw, Stethoscope, ArrowLeft, Check, Printer } from 'lucide-react';
import axios from 'axios';

interface Intake {
    id: string;
    risk_level: string;
    chief_complaint: string;
    summary_english: string;
    created_at: string;
    recommended_action: string;
    age_group?: string;
    gender?: string;
    medical_history?: string;
    symptoms?: any[];
    associated_symptoms?: any[];
    duration?: string;
    severity?: string;
    doctor_notes?: string;
    patient_name?: string;
    location?: string;
    dob?: string;
    height?: string;
    weight?: string;
}

interface Stats {
    total_intakes: number;
    urgent: number;
    moderate: number;
    routine: number;
}

const DoctorDashboard = () => {
    const [stats, setStats] = useState<Stats>({ total_intakes: 0, urgent: 0, moderate: 0, routine: 0 });
    const [intakes, setIntakes] = useState<Intake[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<'all' | 'urgent' | 'moderate' | 'routine'>('all');
    const [selectedIntake, setSelectedIntake] = useState<Intake | null>(null);
    const [viewMode, setViewMode] = useState<'summary' | 'report'>('summary');
    const [notes, setNotes] = useState('');
    const [savingNotes, setSavingNotes] = useState(false);

    const fetchData = async () => {
        setLoading(true);
        try {
            // URL for Backend API
            const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';
            const [statsRes, intakesRes] = await Promise.all([
                axios.get(`${API_BASE}/api/dashboard/stats`),
                axios.get(`${API_BASE}/api/dashboard/intakes`)
            ]);

            setStats(statsRes.data);
            setIntakes(intakesRes.data.intakes || []);
        } catch (err) {
            console.error("Failed to fetch dashboard data:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 30000); // Poll every 30s
        return () => clearInterval(interval);
    }, []);

    // Reset view mode when selection changes
    useEffect(() => {
        setViewMode('summary');
        if (selectedIntake) {
            setNotes(selectedIntake.doctor_notes || '');
        }
    }, [selectedIntake?.id]);

    const filteredIntakes = intakes.filter(intake =>
        filter === 'all' ? true : intake.risk_level === filter
    );

    const getRiskColor = (level: string) => {
        switch (level) {
            case 'urgent': return 'bg-red-100 text-red-800 border-red-200';
            case 'moderate': return 'bg-orange-100 text-orange-800 border-orange-200';
            case 'routine': return 'bg-green-100 text-green-800 border-green-200';
            default: return 'bg-slate-100 text-slate-800 border-slate-200';
        }
    };

    const handleSaveNotes = async () => {
        if (!selectedIntake) return;
        setSavingNotes(true);
        try {
            const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';
            await axios.post(`${API_BASE}/api/dashboard/intakes/${selectedIntake.id}/notes`, {
                notes: notes
            });
            // Update local state
            setSelectedIntake({ ...selectedIntake, doctor_notes: notes });
            // Also update in the list
            setIntakes(intakes.map(i => i.id === selectedIntake.id ? { ...i, doctor_notes: notes } : i));
        } catch (err) {
            console.error("Failed to save notes:", err);
            alert("Failed to save notes");
        } finally {
            setSavingNotes(false);
        }
    };

    const renderMedicalReport = (intake: Intake) => (
        <div className="bg-white p-8 md:p-12 shadow-md border border-slate-200 max-w-4xl mx-auto animate-in fade-in zoom-in-95 duration-300 print:shadow-none print:border-none">
            <div className="flex justify-between items-start mb-6 border-b-2 border-slate-800 pb-4">
                <div className="w-full text-center">
                    <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-wide">AI-Generated Preliminary Medical Report</h1>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm mb-6">
                <div>
                    <p><span className="font-bold text-slate-700">Report ID:</span> #GHIA-{new Date(intake.created_at).getFullYear()}-{intake.id}</p>
                    <p><span className="font-bold text-slate-700">Date & Time:</span> {new Date(intake.created_at).toLocaleString()}</p>
                </div>
            </div>

            <div className="mb-6">
                <h3 className="font-bold text-slate-800 mb-2 underline">Personal Details :- ( Patient )</h3>
                <ol className="list-decimal list-inside space-y-1 text-sm text-slate-700 ml-2">
                    <li><span className="font-medium">Name:</span> {intake.patient_name || <span className="italic text-slate-500">[Redacted for Privacy]</span>}</li>
                    <li><span className="font-medium">Age:</span> {intake.age_group || "Unknown"}</li>
                    <li><span className="font-medium">Gender:</span> {intake.gender || "Unknown"}</li>
                    <li><span className="font-medium">Location:</span> {intake.location || "-"}</li>
                    <li><span className="font-medium">Date-of-Birth:</span> {intake.dob || "-"}</li>
                    <li><span className="font-medium">Height:</span> {intake.height ? `${intake.height} cm` : "-"}</li>
                    <li><span className="font-medium">Weight:</span> {intake.weight ? `${intake.weight} kg` : "-"}</li>
                </ol>
            </div>

            <div className="mb-6">
                <p className="text-sm">
                    <span className="font-bold text-red-600">Chief Complaint:</span>
                    <span className="font-medium text-slate-900 ml-1">"{intake.chief_complaint}"</span>
                </p>
            </div>

            <div className="mb-6">
                <h3 className="font-bold text-slate-800 mb-2">History of Present Illness :-</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-slate-700 ml-4">
                    <li><span className="font-medium">Duration:</span> {intake.duration || "Not reported"}</li>
                    <li><span className="font-medium">Severity:</span> {intake.severity || "Not reported"}</li>
                    <li><span className="font-medium">Details:</span> Based on transcript analysis.</li>
                </ul>
            </div>

            <div className="mb-6">
                <h3 className="font-bold text-slate-800 mb-2">Associated Symptoms :-</h3>
                <div className="space-y-1 text-sm text-slate-700 ml-4">
                    {intake.symptoms && intake.symptoms.length > 0 ? (
                        intake.symptoms.map((s: any, idx: number) => (
                            <div key={idx} className="flex items-center gap-2">
                                <Check className="w-4 h-4 text-green-600" />
                                <span>{typeof s === 'string' ? s : s.name || JSON.stringify(s)}</span>
                            </div>
                        ))
                    ) : (
                        <p className="italic text-slate-400">No specific symptoms detected</p>
                    )}
                </div>
            </div>

            <div className="mb-6">
                <h3 className="font-bold text-slate-800 mb-2">Past Medical History:</h3>
                <div className="ml-4 text-sm text-slate-700">
                    {intake.medical_history ? (
                        <p>{intake.medical_history}</p>
                    ) : (
                        <p className="italic text-slate-500">- No history recorded -</p>
                    )}
                </div>
            </div>

            <div className="mb-6 border-t border-slate-300 pt-4">
                <p className="text-sm flex items-center gap-2">
                    <span className="font-bold text-slate-900">Triage Level:</span>
                    <span className={`px-2 py-0.5 rounded font-bold uppercase text-xs ${getRiskColor(intake.risk_level)}`}>
                        {intake.risk_level}
                    </span>
                </p>
            </div>

            <div className="mb-6">
                <h3 className="font-bold text-slate-800 mb-2">Recommended Actions :-</h3>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded text-sm text-slate-700">
                    {intake.recommended_action}
                </div>
            </div>

            <div className="mb-6">
                <h3 className="font-bold text-slate-800 mb-2">Patient Summary :-</h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                    {intake.summary_english}
                </p>
            </div>

            <div className="mb-12 print:hidden">
                <h3 className="font-bold text-slate-800 mb-2">Doctor's Notes :-</h3>
                <textarea
                    className="w-full border border-slate-300 rounded p-3 h-32 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    placeholder="Enter clinical observations, diagnosis, or prescription notes here..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                />
                <div className="flex justify-end mt-2">
                    <button
                        onClick={handleSaveNotes}
                        disabled={savingNotes}
                        className="px-4 py-2 bg-slate-800 text-white rounded text-sm hover:bg-slate-700 disabled:opacity-50 transition flex items-center gap-2"
                    >
                        {savingNotes ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                        {savingNotes ? 'Saving...' : 'Save Notes'}
                    </button>
                </div>
            </div>

            {/* Print-only view of notes */}
            <div className="hidden print:block mb-12">
                <h3 className="font-bold text-slate-800 mb-2">Doctor's Notes :-</h3>
                <div className="border border-slate-300 rounded p-4 min-h-[100px] whitespace-pre-wrap">
                    {notes || "No notes recorded."}
                </div>
            </div>

            <div className="flex justify-between items-end mt-16 pt-8">
                <div className="text-center w-48">
                    <div className="border-t border-slate-800 pt-2 font-bold text-sm">Doctor Name</div>
                </div>
                <div className="text-center w-48">
                    <div className="border-t border-slate-800 pt-2 font-bold text-sm">Signature</div>
                </div>
                <div className="text-center w-48">
                    <div className="border-t border-slate-800 pt-2 font-bold text-sm">Date</div>
                </div>
            </div>

            <div className="mt-8 pt-4 border-t-2 border-slate-200 text-center">
                <p className="font-bold text-slate-900 text-sm uppercase tracking-wide mb-1">GHIA - Gramin Health Intake Assistant</p>
                <p className="text-xs text-slate-500 italic">
                    AI-Supported Preliminary Medical Report • Powered by Advanced Language Models
                </p>
                <p className="text-[10px] text-slate-400 mt-2">
                    Disclaimer: This report is generated by AI based on patient-reported symptoms and is intended for triaging support only.
                    It is NOT a definitive diagnosis. The attending physician is responsible for final clinical assessment and treatment decisions.
                    Valid only when signed by a registered medical practitioner.
                </p>
            </div>

            <div className="mt-8 flex justify-center print:hidden">
                <button
                    onClick={() => window.print()}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded hover:bg-slate-700 transition shadow-sm"
                >
                    <Printer className="w-4 h-4" /> Print Report
                </button>
            </div>
        </div>
    );

    return (
        <div className="h-full overflow-y-auto space-y-8 animate-in fade-in duration-500 pb-12 p-1">
            <div className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm border border-slate-200 print:hidden">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Physician Dashboard</h1>
                    <p className="text-slate-500 text-sm">Real-time overview of patient intakes</p>
                </div>
                <button
                    onClick={fetchData}
                    className="flex items-center space-x-2 px-4 py-2 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition text-sm font-medium text-slate-700 shadow-sm"
                >
                    <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                    <span>Refresh Data</span>
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 print:hidden">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between h-32">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider">Total Cases</h3>
                        <div className="p-2 bg-blue-50 rounded-lg">
                            <Users className="w-5 h-5 text-blue-500" />
                        </div>
                    </div>
                    <p className="text-3xl font-bold text-slate-900">{stats.total_intakes}</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-l-4 border-l-red-500 border-y-slate-200 border-r-slate-200 flex flex-col justify-between h-32 hover:shadow-md transition">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider">Urgent</h3>
                        <div className="p-2 bg-red-50 rounded-lg">
                            <AlertTriangle className="w-5 h-5 text-red-500" />
                        </div>
                    </div>
                    <p className="text-3xl font-bold text-red-600">{stats.urgent}</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-l-4 border-l-orange-400 border-y-slate-200 border-r-slate-200 flex flex-col justify-between h-32 hover:shadow-md transition">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider">Moderate</h3>
                        <div className="p-2 bg-orange-50 rounded-lg">
                            <Activity className="w-5 h-5 text-orange-500" />
                        </div>
                    </div>
                    <p className="text-3xl font-bold text-orange-600">{stats.moderate}</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-l-4 border-l-emerald-500 border-y-slate-200 border-r-slate-200 flex flex-col justify-between h-32 hover:shadow-md transition">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider">Routine</h3>
                        <div className="p-2 bg-emerald-50 rounded-lg">
                            <Clock className="w-5 h-5 text-emerald-500" />
                        </div>
                    </div>
                    <p className="text-3xl font-bold text-emerald-600">{stats.routine}</p>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="bg-white rounded-xl shadow-lg border border-slate-200 min-h-[600px] flex flex-col md:flex-row overflow-hidden print:shadow-none print:border-none print:block">

                {/* List Side */}
                <div className="w-full md:w-1/3 border-r border-slate-200 flex flex-col bg-slate-50/50 print:hidden">
                    <div className="p-4 border-b border-slate-200 flex space-x-2 overflow-x-auto bg-white">
                        {['all', 'urgent', 'moderate', 'routine'].map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f as any)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wide whitespace-nowrap transition-colors ${filter === f
                                    ? 'bg-slate-800 text-white shadow-md'
                                    : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'
                                    }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>

                    <div className="flex-1 overflow-y-auto">
                        {filteredIntakes.length === 0 ? (
                            <div className="p-8 text-center text-slate-400 text-sm flex flex-col items-center">
                                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mb-3">
                                    <Activity className="w-6 h-6 text-slate-300" />
                                </div>
                                No intakes found matching this filter.
                            </div>
                        ) : (
                            filteredIntakes.map((intake) => (
                                <div
                                    key={intake.id}
                                    onClick={() => setSelectedIntake(intake)}
                                    className={`p-4 border-b border-slate-100 cursor-pointer transition-all duration-200 group ${selectedIntake?.id === intake.id ? 'bg-white border-l-4 border-l-blue-500 shadow-sm z-10' : 'hover:bg-white hover:shadow-sm'
                                        }`}
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${getRiskColor(intake.risk_level)}`}>
                                            {intake.risk_level}
                                        </span>
                                        <span className="text-xs text-slate-400">
                                            {new Date(intake.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>
                                    <h4 className={`text-sm font-semibold line-clamp-1 mb-1 ${selectedIntake?.id === intake.id ? 'text-blue-700' : 'text-slate-800'}`}>
                                        {intake.chief_complaint}
                                    </h4>
                                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{intake.summary_english}</p>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Detail Side */}
                <div className="flex-1 bg-slate-50 overflow-y-auto p-6 md:p-8 print:bg-white print:p-0 print:overflow-visible">
                    {selectedIntake ? (
                        viewMode === 'report' ? (
                            <div className="relative">
                                <button
                                    onClick={() => setViewMode('summary')}
                                    className="absolute -top-2 -left-2 md:top-0 md:left-0 z-10 p-2 bg-white rounded-full shadow hover:bg-slate-100 border border-slate-200 transition print:hidden"
                                    title="Back to Summary"
                                >
                                    <ArrowLeft className="w-5 h-5 text-slate-600" />
                                </button>
                                {renderMedicalReport(selectedIntake)}
                            </div>
                        ) : (
                            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 animate-in fade-in slide-in-from-right-4 duration-300 print:hidden">
                                <div className="flex justify-between items-start mb-8 border-b border-slate-100 pb-6">
                                    <div>
                                        <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                                            <div className="p-2 bg-slate-100 rounded-lg">
                                                <Stethoscope className="w-6 h-6 text-slate-600" />
                                            </div>
                                            Medical Assessment
                                        </h2>
                                        <p className="text-sm text-slate-500 mt-2 ml-1">Case ID: <span className="font-mono text-slate-700">{selectedIntake.id}</span></p>
                                    </div>
                                    <div className="text-right">
                                        <span className={`px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wide border shadow-sm ${getRiskColor(selectedIntake.risk_level)}`}>
                                            {selectedIntake.risk_level}
                                        </span>
                                        <p className="text-xs text-slate-400 mt-2">Recorded: {new Date(selectedIntake.created_at).toLocaleString()}</p>
                                    </div>
                                </div>

                                <div className="grid gap-8">
                                    <div className="p-6 bg-slate-50 rounded-xl border border-slate-200">
                                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Chief Complaint</h3>
                                        <p className="text-slate-900 text-lg font-medium leading-relaxed">"{selectedIntake.chief_complaint}"</p>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="prose prose-sm">
                                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 border-b border-slate-200 pb-2">AI Summary Analysis</h3>
                                            <p className="text-slate-700 leading-relaxed text-base">{selectedIntake.summary_english}</p>
                                        </div>
                                        <div>
                                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 border-b border-slate-200 pb-2">Recommended Action</h3>
                                            <div className="p-4 bg-blue-50 text-blue-900 rounded-lg border border-blue-100 font-medium">
                                                {selectedIntake.recommended_action}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex justify-end space-x-3 mt-8 pt-6 border-t border-slate-100">
                                        <button className="px-5 py-2.5 text-sm font-semibold text-slate-600 hover:text-slate-900 bg-white border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 transition opacity-50 cursor-not-allowed">
                                            Archive Case
                                        </button>
                                        <button
                                            onClick={() => setViewMode('report')}
                                            className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm shadow-blue-200 transition"
                                        >
                                            View Complete Record
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-slate-400">
                            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                                <Activity className="w-10 h-10 text-slate-300" />
                            </div>
                            <p className="text-lg font-medium text-slate-500">Select a patient intake to view details</p>
                            <p className="text-sm mt-2">Choose from the list on the left to see full assessment.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DoctorDashboard;
