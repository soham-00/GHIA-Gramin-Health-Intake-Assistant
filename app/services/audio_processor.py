"""
Safety-First Audio Processor
Responsible for:
1. Noise Suppression (Placeholder for DeepFilterNet/RNNoise)
2. Voice Activity Detection (VAD) to reject silence
3. Audio Normalization

This layer sits BEFORE the ASR to prevent "Garbage In" issues.
"""

import logging
import numpy as np
import io

logger = logging.getLogger(__name__)

class AudioQualityError(Exception):
    """Raised when audio quality is too poor for ASR"""
    pass

class AudioProcessor:
    def __init__(self):
        pass

    async def process_audio(self, audio_bytes: bytes) -> bytes:
        """
        Main pipeline: Decode -> VAD -> Denoise -> Encode
        """
        # 1. Basic VAD (Volume Threshold) - Safety Check
        # If the audio is pure silence, reject it immediately to save ASR compute
        # and prevent hallucination.
        if self._is_silence(audio_bytes):
            logger.warning("🔇 Audio rejected: Pure silence detected")
            raise AudioQualityError("No speech detected (Signal too quiet)")

        # 2. Noise Suppression (Future Work)
        # cleaned_audio = await self._suppress_noise(audio_bytes)
        
        return audio_bytes

    def _is_silence(self, audio_bytes: bytes, threshold: int = 500) -> bool:
        """
        Check if audio is effectively silent using RMS amplitude.
        Note: This is a rough heuristic for raw WAV bytes.
        """
        try:
            # Assuming 16-bit PCM WAV. 
            # Skip header (44 bytes) for safety, though simplistic
            if len(audio_bytes) < 44:
                return True
                
            raw_data = np.frombuffer(audio_bytes[44:], dtype=np.int16)
            if len(raw_data) == 0:
                return True
                
            rms = np.sqrt(np.mean(raw_data**2))
            
            # Log RMS for tuning
            # logger.info(f"🎤 Audio RMS Level: {rms}")
            
            return rms < threshold
        except Exception as e:
            logger.error(f"Error checking silence: {e}")
            return False # Fail open if we can't check

# Singleton
audio_processor = AudioProcessor()

def get_audio_processor():
    return audio_processor
