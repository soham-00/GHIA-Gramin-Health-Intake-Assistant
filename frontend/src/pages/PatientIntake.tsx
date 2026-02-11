import { useState, useEffect, useMemo } from 'react';
import { Send, AlertCircle, CheckCircle, Mic, Type, Pill, Calendar, Baby, Activity, Book, Upload } from 'lucide-react';
import axios from 'axios';
import AudioRecorder from '../components/AudioRecorder';
import { getTranslations } from '../i18n/translations';


const PatientIntake = ({ language }: { language: string }) => {
    const [mode, setMode] = useState<'text' | 'audio' | 'upload'>('text');
    const [formData, setFormData] = useState({
        age: '',
        gender: 'male',
        complaint: '',
        language: language,
        known_conditions: '',
        medications: '',
        is_pregnant: false,
        patient_name: '',
        location: '',
        dob: '',
        height: '',
        weight: ''
    });
    const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);
    const [isRecording, setIsRecording] = useState(false);
    const t = useMemo(() => getTranslations(language), [language]);

    // Sync formData language with prop
    useEffect(() => {
        setFormData(prev => ({ ...prev, language: language }));
    }, [language]);

    const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);
        setResult(null);

        try {
            let response;

            if ((mode === 'audio' || mode === 'upload') && audioBlob) {
                const formDataPayload = new FormData();
                const filename = audioBlob instanceof File ? audioBlob.name : 'recording.webm';
                formDataPayload.append('audio', audioBlob, filename);
                if (formData.age) formDataPayload.append('age', formData.age);
                if (formData.gender) formDataPayload.append('gender', formData.gender);
                formDataPayload.append('language', formData.language);
                if (formData.known_conditions) formDataPayload.append('known_conditions', formData.known_conditions);
                if (formData.medications) formDataPayload.append('medications', formData.medications);
                formDataPayload.append('is_pregnant', String(formData.is_pregnant));
                if (formData.patient_name) formDataPayload.append('patient_name', formData.patient_name);
                if (formData.location) formDataPayload.append('location', formData.location);
                if (formData.dob) formDataPayload.append('dob', formData.dob);
                if (formData.height) formDataPayload.append('height', formData.height);
                if (formData.weight) formDataPayload.append('weight', formData.weight);

                response = await axios.post(`${API_BASE}/api/intake/audio`, formDataPayload, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } else {
                response = await axios.post(`${API_BASE}/api/intake/process`, {
                    transcript: formData.complaint,
                    chief_complaint: formData.complaint,
                    age: formData.age,
                    gender: formData.gender,
                    language: formData.language,
                    known_conditions: formData.known_conditions,
                    medications: formData.medications,
                    is_pregnant: formData.is_pregnant,
                    patient_name: formData.patient_name,
                    location: formData.location,
                    dob: formData.dob,
                    height: formData.height,
                    weight: formData.weight
                });
            }

            setResult(response.data);
        } catch (err: any) {
            console.error("Submission failed:", err);
            const detail = err.response?.data?.detail;
            setError(typeof detail === 'string' ? detail : "Failed to submit intake. Please ensure the backend is running.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (result) {
        const langNames: Record<string, string> = {
            hi: 'हिंदी', bn: 'বাংলা', ta: 'தமிழ்', te: 'తెలుగు', mr: 'मराठी', en: 'English'
        };
        const localLangLabel = langNames[language] || language;
        const showLocalSummary = language !== 'en' && result.summary_hindi;

        return (
            <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-500">
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-emerald-100 text-center">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-in zoom-in duration-300">
                        <CheckCircle className="w-8 h-8 text-emerald-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800 mb-2">{t.submitIntake}</h2>
                    <p className="text-slate-600 mb-6">Your information has been recorded successfully.</p>

                    <div className="bg-slate-50 rounded-xl p-6 text-left space-y-4 shadow-inner border border-slate-100">
                        {/* English Summary - Always shown */}
                        <div>
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                                Summary (English)
                            </h3>
                            <p className="text-slate-800 text-sm leading-relaxed">{result.summary_english || "Processing complete."}</p>
                        </div>

                        {/* Local Language Summary - Shown when language is not English */}
                        {showLocalSummary && (
                            <div className="border-t border-slate-200 pt-4 mt-4">
                                <h3 className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">
                                    Summary ({localLangLabel})
                                </h3>
                                <p className="text-slate-800 text-sm leading-relaxed">{result.summary_hindi}</p>
                            </div>
                        )}

                        {result.urgency && (
                            <div className="flex items-center justify-between border-t border-slate-200 pt-4 mt-4">
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Triage Status</span>
                                <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${result.urgency.level === 'emergency' ? 'bg-red-100 text-red-700 border border-red-200' :
                                    result.urgency.level === 'urgent' ? 'bg-orange-100 text-orange-700 border border-orange-200' :
                                        'bg-green-100 text-green-700 border border-green-200'
                                    }`}>
                                    {result.urgency.level || 'ROUTINE'}
                                </span>
                            </div>
                        )}

                        {result.treatment_plan && (
                            <div className="border-t border-slate-200 pt-4">
                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Recommendation</h3>
                                <p className="text-slate-700 text-sm">{result.treatment_plan.referral_needed ? `Referral: ${result.treatment_plan.referral_type}` : `Follow up in ${result.treatment_plan.follow_up_days} days`}</p>
                            </div>
                        )}
                    </div>

                    <button
                        onClick={() => {
                            setResult(null);
                            setFormData({
                                age: '', gender: 'male', complaint: '', language: language,
                                known_conditions: '', medications: '', is_pregnant: false,
                                patient_name: '', location: '', dob: '', height: '', weight: ''
                            });
                            setAudioBlob(null);
                        }}
                        className="mt-8 px-6 py-3 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 hover:shadow-xl hover:scale-[1.01] transition-all w-full shadow-lg shadow-emerald-200"
                    >
                        Start New Intake
                    </button>
                </div>
            </div>
        );
    }


    return (
        <div className="h-full flex flex-col max-w-5xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">




                <div className="flex-1 overflow-y-auto p-2 space-y-1.5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                    {/* Mode Selection */}
                    <div className="flex p-0.5 bg-slate-100 rounded-lg shrink-0">
                        <button
                            onClick={() => setMode('text')}
                            className={`flex-1 flex items-center justify-center py-1.5 text-sm font-medium rounded-md transition-all ${mode === 'text' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                                }`}
                        >
                            <Type className="w-4 h-4 mr-2" /> {t.textInput}
                        </button>
                        <button
                            onClick={() => setMode('audio')}
                            className={`flex-1 flex items-center justify-center py-1.5 text-sm font-medium rounded-md transition-all ${mode === 'audio' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                                }`}
                        >
                            <Mic className="w-4 h-4 mr-2" /> {t.voiceInput}
                        </button>

                    </div>

                    <form onSubmit={handleSubmit} className="flex-1 flex flex-col space-y-1.5">
                        {/* Demographics */}
                        <div className="grid grid-cols-12 gap-2">
                            <div className="col-span-12 md:col-span-3">
                                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{t.fullName}</label>
                                <input
                                    type="text"
                                    className="w-full px-2 py-1.5 rounded-md border border-slate-300 hover:border-emerald-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition text-sm"
                                    placeholder={t.fullNamePlaceholder}
                                    value={formData.patient_name}
                                    onChange={(e) => setFormData({ ...formData, patient_name: e.target.value })}
                                />
                            </div>

                            <div className="col-span-6 md:col-span-2">
                                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{t.age}</label>
                                <div className="relative">
                                    <input
                                        type="number"
                                        min="0"
                                        max="120"
                                        step="1"
                                        className="w-full pl-7 pr-2 py-1.5 rounded-md border border-slate-300 hover:border-emerald-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition text-sm"
                                        placeholder={t.agePlaceholder}
                                        value={formData.age}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            // Allow partial inputs but validate integer structure if needed
                                            // Regex for strictly digits only
                                            if (val === '' || /^\d+$/.test(val)) {
                                                if (val === '' || (parseInt(val) >= 0 && parseInt(val) <= 120)) {
                                                    setFormData({ ...formData, age: val })
                                                }
                                            }
                                        }}
                                        onKeyDown={(e) => {
                                            // Prevent non-numeric keys: e, E, +, -, .
                                            if (["e", "E", "+", "-", "."].includes(e.key)) {
                                                e.preventDefault();
                                            }
                                        }}
                                        onWheel={(e) => e.currentTarget.blur()}
                                    />
                                    <Calendar className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2.5" />
                                </div>
                            </div>
                            <div className="col-span-6 md:col-span-2">
                                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{t.gender}</label>
                                <select
                                    className="w-full px-2 py-1.5 rounded-md border border-slate-300 hover:border-emerald-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition bg-white text-sm cursor-pointer"
                                    value={formData.gender}
                                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                                >
                                    <option value="male">{t.male}</option>
                                    <option value="female">{t.female}</option>
                                    <option value="other">{t.other}</option>
                                </select>
                            </div>

                            <div className="col-span-6 md:col-span-4">
                                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{t.dob}</label>
                                <input
                                    type="date"
                                    className="w-full px-2 py-1.5 rounded-md border border-slate-300 hover:border-emerald-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition text-sm"
                                    value={formData.dob}
                                    onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                                />
                            </div>

                            <div className="col-span-6 md:col-span-4">
                                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{t.location}</label>
                                <input
                                    type="text"
                                    className="w-full px-2 py-1.5 rounded-md border border-slate-300 hover:border-emerald-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition text-sm"
                                    placeholder={t.locationPlaceholder}
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                />
                            </div>

                            <div className="col-span-6 md:col-span-2">
                                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{t.height}</label>
                                <input
                                    type="number"
                                    className="w-full px-2 py-1.5 rounded-md border border-slate-300 hover:border-emerald-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition text-sm"
                                    placeholder={t.heightPlaceholder}
                                    value={formData.height}
                                    onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                                />
                            </div>
                            <div className="col-span-6 md:col-span-2">
                                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{t.weight}</label>
                                <input
                                    type="number"
                                    className="w-full px-2 py-1.5 rounded-md border border-slate-300 hover:border-emerald-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition text-sm"
                                    placeholder={t.weightPlaceholder}
                                    value={formData.weight}
                                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                                />
                            </div>

                        </div>



                        {/* Medical History Section */}
                        <div className="grid grid-cols-12 gap-2 pt-1.5 border-t border-slate-100">
                            <div className="col-span-12">
                                <h3 className="text-xs font-semibold text-slate-700 flex items-center">
                                    <Activity className="w-3 h-3 mr-1.5 text-emerald-600" />
                                    {t.medicalHistory}
                                </h3>
                            </div>

                            <div className="col-span-12 md:col-span-6">
                                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{t.knownConditions}</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        className="w-full pl-7 pr-2 py-1.5 rounded-md border border-slate-300 hover:border-emerald-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition placeholder:text-slate-400 text-sm"
                                        placeholder={t.conditionsPlaceholder}
                                        value={formData.known_conditions}
                                        onChange={(e) => setFormData({ ...formData, known_conditions: e.target.value })}
                                    />
                                    <Book className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2.5" />
                                </div>
                            </div>

                            <div className="col-span-12 md:col-span-6">
                                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{t.currentMedications}</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        className="w-full pl-7 pr-2 py-1.5 rounded-md border border-slate-300 hover:border-emerald-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition placeholder:text-slate-400 text-sm"
                                        placeholder={t.medicationsPlaceholder}
                                        value={formData.medications}
                                        onChange={(e) => setFormData({ ...formData, medications: e.target.value })}
                                    />
                                    <Pill className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2.5" />
                                </div>
                            </div>

                            {formData.gender === 'female' && (
                                <div className="col-span-12 flex items-center space-x-3 bg-rose-50 p-2 rounded-lg border border-rose-100">
                                    <div className="flex items-center h-4">
                                        <input
                                            id="pregnancy"
                                            type="checkbox"
                                            className="w-3.5 h-3.5 text-rose-600 border-slate-300 rounded focus:ring-rose-500"
                                            checked={formData.is_pregnant}
                                            onChange={(e) => setFormData({ ...formData, is_pregnant: e.target.checked })}
                                        />
                                    </div>
                                    <label htmlFor="pregnancy" className="text-xs text-rose-700 font-medium flex items-center cursor-pointer select-none">
                                        <Baby className="w-3.5 h-3.5 mr-2" />
                                        {t.pregnancyQuestion}
                                    </label>
                                </div>
                            )}
                        </div>

                        {/* Complaint Section */}
                        <div className="pt-1 border-t border-slate-100">
                            <h3 className="text-xs font-semibold text-slate-700 flex items-center mb-1">
                                <AlertCircle className="w-4 h-4 mr-2 text-emerald-600" />
                                {t.symptomsComplaint}
                            </h3>

                            {mode === 'text' ? (
                                <div className="animate-in fade-in">
                                    <textarea
                                        required
                                        rows={2}
                                        className="w-full px-3 py-2 rounded-md border border-slate-300 hover:border-emerald-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition placeholder:text-slate-400 text-sm"
                                        placeholder={t.symptomsPlaceholder}
                                        value={formData.complaint}
                                        onChange={(e) => setFormData({ ...formData, complaint: e.target.value })}
                                    />
                                </div>
                            ) : mode === 'audio' ? (
                                <div className="border-2 border-dashed border-slate-300 rounded-lg p-3 flex flex-row items-stretch bg-slate-50 animate-in fade-in">
                                    {/* Left half - Mic */}
                                    <div className={`flex items-center justify-center transition-all duration-300 ${isRecording ? 'flex-1' : 'flex-1 basis-1/2'}`}>
                                        <AudioRecorder onAudioRecorded={setAudioBlob} onRecordingChange={setIsRecording} language={language} />
                                    </div>

                                    {/* OR Divider + Right half - Upload (hidden during recording or after audio recorded) */}
                                    {!isRecording && !audioBlob && (
                                        <>
                                            <div className="flex flex-col items-center justify-center px-4">
                                                <div className="w-px bg-slate-200 flex-1"></div>
                                                <span className="text-xs text-slate-400 font-medium uppercase py-1">{t.or}</span>
                                                <div className="w-px bg-slate-200 flex-1"></div>
                                            </div>

                                            <div className="flex-1 basis-1/2 flex items-center justify-center">
                                                <button
                                                    type="button"
                                                    onClick={() => setMode('upload')}
                                                    className="flex flex-col items-center space-y-2 text-sm text-slate-600 hover:text-emerald-700 font-medium transition-colors bg-white px-6 py-4 rounded-xl border border-slate-200 shadow-sm hover:border-emerald-200 hover:shadow-md"
                                                >
                                                    <Upload className="w-6 h-6" />
                                                    <span>{t.uploadAudioFile}</span>
                                                </button>
                                            </div>
                                        </>
                                    )}
                                </div>
                            ) : (
                                <div className="border-2 border-dashed border-slate-300 rounded-xl p-4 flex flex-col items-center justify-center bg-slate-50 animate-in fade-in text-center hover:bg-slate-100 transition-colors cursor-pointer relative">
                                    <input
                                        type="file"
                                        accept="audio/*"
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        onChange={(e) => {
                                            if (e.target.files && e.target.files[0]) {
                                                setAudioBlob(e.target.files[0]);
                                            }
                                        }}
                                    />
                                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4 text-emerald-600">
                                        <Upload className="w-8 h-8" />
                                    </div>
                                    <p className="text-sm font-medium text-slate-700">
                                        {audioBlob && audioBlob instanceof File ? audioBlob.name : "Click to Upload Audio File"}
                                    </p>
                                    <p className="text-xs text-slate-500 mt-1">MP3, WAV, M4A supported</p>
                                </div>
                            )}
                        </div>

                        {error && (
                            <div className="p-4 bg-red-50 text-red-700 rounded-lg flex items-start text-sm border border-red-100">
                                <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0" />
                                {error}
                            </div>
                        )}

                        <div className="flex-1 flex items-center justify-center py-2">
                            <button
                                type="submit"
                                disabled={isSubmitting || ((mode === 'audio' || mode === 'upload') && !audioBlob) || (mode === 'text' && !formData.complaint)}
                                className="w-full py-2.5 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 hover:shadow-xl hover:scale-[1.01] focus:ring-4 focus:ring-emerald-500/20 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-lg transition-all flex items-center justify-center shadow-lg shadow-emerald-100"
                            >
                                {isSubmitting ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                                        {t.processing}
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-4 h-4 mr-2" />
                                        {t.submitIntake}
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default PatientIntake;
