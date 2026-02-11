import { useState, useRef, useMemo } from 'react';
import { Mic, Square, RotateCcw } from 'lucide-react';
import { getTranslations } from '../i18n/translations';

interface AudioRecorderProps {
    onAudioRecorded: (audioBlob: Blob) => void;
    onRecordingChange?: (isRecording: boolean) => void;
    language?: string;
}

const AudioRecorder = ({ onAudioRecorded, onRecordingChange, language = 'en' }: AudioRecorderProps) => {
    const [isRecording, setIsRecording] = useState(false);
    const [audioUrl, setAudioUrl] = useState<string | null>(null);
    const [recordingTime, setRecordingTime] = useState(0);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const chunksRef = useRef<Blob[]>([]);
    const timerRef = useRef<number | null>(null);
    const t = useMemo(() => getTranslations(language), [language]);

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorderRef.current = new MediaRecorder(stream);

            mediaRecorderRef.current.ondataavailable = (e) => {
                if (e.data.size > 0) {
                    chunksRef.current.push(e.data);
                }
            };

            mediaRecorderRef.current.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
                const url = URL.createObjectURL(blob);
                setAudioUrl(url);
                onAudioRecorded(blob);
                chunksRef.current = [];
            };

            mediaRecorderRef.current.start();
            setIsRecording(true);
            onRecordingChange?.(true);

            // Timer
            setRecordingTime(0);
            timerRef.current = window.setInterval(() => {
                setRecordingTime(prev => prev + 1);
            }, 1000);

        } catch (err) {
            console.error("Error accessing microphone:", err);
            alert("Could not access microphone. Please allow permissions. Using text input is recommended if microphone is unavailable.");
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
            onRecordingChange?.(false);
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
            // Stop all tracks
            mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
        }
    };

    const resetRecording = () => {
        setAudioUrl(null);
        setRecordingTime(0);
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    return (
        <div className="flex flex-col items-center space-y-2 w-full">
            {!audioUrl ? (
                <button
                    type="button"
                    onClick={isRecording ? stopRecording : startRecording}
                    className={`w-14 h-14 rounded-full flex flex-col items-center justify-center transition-all duration-300 shadow-lg border-4 ${isRecording
                        ? 'bg-red-500 border-red-200 hover:bg-red-600 animate-pulse'
                        : 'bg-emerald-600 border-emerald-100 hover:bg-emerald-700 hover:scale-105 hover:shadow-xl'
                        }`}
                >
                    {isRecording ? (
                        <>
                            <Square className="w-5 h-5 text-white" strokeWidth={3} />
                            <span className="text-[9px] text-white font-mono font-bold tracking-wider">{formatTime(recordingTime)}</span>
                        </>
                    ) : (
                        <>
                            <Mic className="w-5 h-5 text-white" strokeWidth={2} />
                            <span className="text-[8px] text-white/90 font-semibold uppercase tracking-wide">{t.tapToSpeak}</span>
                        </>
                    )}
                </button>
            ) : (
                <div className="w-full flex flex-col items-center space-y-2 animate-in fade-in slide-in-from-bottom-2">
                    <div className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-center justify-center shadow-sm">
                        <audio src={audioUrl} controls className="w-full h-8" />
                    </div>

                    <button
                        type="button"
                        onClick={resetRecording}
                        className="flex items-center space-x-2 text-sm text-amber-600 hover:text-amber-700 font-medium transition-colors bg-amber-50 px-4 py-2 rounded-full border border-amber-200"
                    >
                        <RotateCcw className="w-4 h-4" />
                        <span>{t.recordAgain}</span>
                    </button>
                </div>
            )}

            {isRecording && (
                <>
                    <p className="text-sm text-red-500 animate-pulse font-medium">{t.listening}</p>
                    <p className="text-xs text-slate-400">{t.tapToStop}</p>
                </>
            )}
            {!isRecording && !audioUrl && (
                <p className="text-sm text-slate-400 text-center max-w-xs">{t.tapMicHint}</p>
            )}
        </div>
    );
};

export default AudioRecorder;
