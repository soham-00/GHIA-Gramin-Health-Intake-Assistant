"""
CPU-based Audio Enhancement Service
Features:
1. Noise Reduction (Spectral Gating) via noisereduce
2. Smart Normalization (Amplification) via pydub
3. Bandpass Filtering (Clarification) via scipy
"""

import logging
import io
import numpy as np
import noisereduce as nr
from scipy.signal import butter, lfilter
from pydub import AudioSegment

logger = logging.getLogger(__name__)

class AudioEnhancer:
    def __init__(self):
        pass

    def enhance_audio(self, audio_bytes: bytes) -> bytes:
        """
        Process raw audio bytes (WAV/WebM) -> Enhanced WAV bytes
        Pipeline: Load -> Denoise -> Bandpass -> Amplify -> Export
        """
        try:
            # 1. Load Audio (Handles WebM, WAV, MP3 automatically)
            # pydub auto-detects format from header
            audio = AudioSegment.from_file(io.BytesIO(audio_bytes))
            
            # Convert to distinct channels for processing
            # We work with Mono for ASR usually
            audio = audio.set_channels(1)
            sample_rate = audio.frame_rate
            
            # Convert to numpy array for signal processing
            samples = np.array(audio.get_array_of_samples())
            
            # Handle bit depth (pydub uses int16 usually)
            if audio.sample_width == 2:
                samples = samples.astype(np.float32) / 32768.0
            elif audio.sample_width == 4:
                samples = samples.astype(np.float32) / 2147483648.0
                
            # 2. Noise Reduction (Spectral Gating)
            # prop_decrease=0.8 means remove 80% of noise (less aggressive to keep voice natural)
            # n_std_thresh_stationary=1.5 is a standard default for stationary noise
            clean_samples = nr.reduce_noise(
                y=samples, 
                sr=sample_rate, 
                prop_decrease=0.8, 
                stationary=True
            )
            
            # 3. Bandpass Filter (80Hz - 8kHz) - Human Voice Range
            # Removes low rumble (<80) and high hiss (>8000)
            # Ensure highcut < Nyquist (fs/2)
            nyquist = 0.5 * sample_rate
            safe_highcut = min(8000, nyquist - 1) # Ensure we are strictly below Nyquist
            
            clean_samples = self._butter_bandpass_filter(clean_samples, 80, safe_highcut, sample_rate)
            
            # 4. Reconstruct AudioSegment
            # Convert back to int16 PCM
            clean_samples_int16 = (clean_samples * 32767).astype(np.int16)
            processed_audio = audio._spawn(clean_samples_int16.tobytes())
            
            # 5. Smart Normalization (Amplification)
            # Target -14 dBFS (Standard broadcast loudness)
            change_in_dBFS = -14.0 - processed_audio.dBFS
            normalized_audio = processed_audio.apply_gain(change_in_dBFS)
            
            # 6. Export to Bytes (WAV 16kHz for Whisper)
            normalized_audio = normalized_audio.set_frame_rate(16000)
            
            out_io = io.BytesIO()
            normalized_audio.export(out_io, format="wav")
            return out_io.getvalue()

        except Exception as e:
            logger.error(f"Audio Enhancement Failed: {e}")
            # Fallback: Return original if processing crashes
            return audio_bytes

    def _butter_bandpass(self, lowcut, highcut, fs, order=5):
        nyq = 0.5 * fs
        low = lowcut / nyq
        high = highcut / nyq
        b, a = butter(order, [low, high], btype='band')
        return b, a

    def _butter_bandpass_filter(self, data, lowcut, highcut, fs, order=5):
        b, a = self._butter_bandpass(lowcut, highcut, fs, order=order)
        y = lfilter(b, a, data)
        return y

# Singleton
audio_enhancer = AudioEnhancer()

def get_audio_enhancer():
    return audio_enhancer
