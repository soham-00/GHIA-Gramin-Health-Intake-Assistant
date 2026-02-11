"""
ASR Service using Faster-Whisper (Optimized for RTX 3050)
Model: Medium (Int8 Mixed-Precision)
Features: VAD, Medical Hinglish Prompting, Real-time optimization
"""

import os
import logging
import asyncio
import tempfile
from typing import Tuple, Optional, List
from faster_whisper import WhisperModel

logger = logging.getLogger(__name__)

# Configuration for CPU (Lite Mode) - Fallback for missing GPU drivers
MODEL_SIZE = "medium"
COMPUTE_TYPE = "int8" # CPU-friendly quantization
DEVICE = "cpu"
BEAM_SIZE = 2 # Optimized for speed
VAD_FILTER = True
INITIAL_PROMPT = "The patient is describing symptoms to a doctor. The conversation is in medical Hinglish (Hindi and English mixed). precise medical terminology."

class FasterWhisperASR:
    _instance = None
    model = None

    @classmethod
    def get_instance(cls):
        if cls._instance is None:
            cls._instance = FasterWhisperASR()
        return cls._instance

    def __init__(self):
        if FasterWhisperASR.model is None:
            try:
                logger.info(f"🚀 Loading faster-whisper ({MODEL_SIZE}) on {DEVICE}...")
                # device_index is not valid for CPU
                FasterWhisperASR.model = WhisperModel(
                    MODEL_SIZE, 
                    device=DEVICE, 
                    compute_type=COMPUTE_TYPE,
                    cpu_threads=4  # Explicit optimization for Ryzen
                )
                logger.info(f"✅ Faster-Whisper loaded successfully on {DEVICE}.")
            except Exception as e:
                logger.error(f"❌ Failed to load faster-whisper on {DEVICE}: {e}")
                logger.info(f"💡 Tip: Missing 'cublas64_12.dll'? This is common. We will switch to CPU.")
                
                # Fallback to CPU if CUDA fails
                logger.warning("⚠️ Falling back to CPU execution (INT8 Multi-Threaded)...")
                try:
                    FasterWhisperASR.model = WhisperModel(
                        MODEL_SIZE, 
                        device="cpu", 
                        compute_type="int8", 
                        cpu_threads=4 # Optimize for Ryzen
                    )
                    logger.info("✅ Faster-Whisper (CPU) loaded successfully.")
                except Exception as cpu_e:
                     logger.critical(f"❌ CPU Fallback also failed: {cpu_e}")
                     raise cpu_e

    def transcribe(self, audio_path: str, language: str = None) -> Tuple[str, str]:
        """
        Transcribe audio file. 
        Args:
            audio_path: Path to WAV file
            language: Forced language code (e.g., "hi", "en"), or None for auto-detect
        """
        segments, info = FasterWhisperASR.model.transcribe(
            audio_path,
            beam_size=BEAM_SIZE,
            language=language if language else None, 
            vad_filter=VAD_FILTER,
            vad_parameters=dict(min_silence_duration_ms=500),
            initial_prompt=INITIAL_PROMPT,
            condition_on_previous_text=False, # Prevent hallucination loops
            temperature=0.0, # Deterministic output
            patience=1.0
        )

        # Collect segments
        text_segments = []
        for segment in segments:
            text_segments.append(segment.text)
        
        final_text = " ".join(text_segments).strip()
        detected_lang = info.language
        
        # logger.info(f"🗣️ Transcribed ({detected_lang}, {info.language_probability:.2f}): {final_text[:50]}...")
        return final_text, detected_lang

# Singleton Accessor
def get_asr_model():
    return FasterWhisperASR.get_instance()

async def transcribe_audio(audio_bytes: bytes, language: str = "hi", filename: str = None) -> Tuple[str, str]:
    """
    Main entry point for Orchestrator.
    """
    # Determine suffix based on filename or default to .wav
    suffix = ".wav"
    if filename:
        _, ext = os.path.splitext(filename)
        if ext:
            suffix = ext

    # 1. Save temp file (faster-whisper likes file paths)
    with tempfile.NamedTemporaryFile(suffix=suffix, delete=False) as f:
        f.write(audio_bytes)
        temp_path = f.name
    
    try:
        # 2. Run in thread pool (CPU bound inference start-up)
        # Note: Actual inference GPU usage release GIL, but safe to offload
        asr = get_asr_model()
        
        # Map GHIA lang codes to Whisper if needed, but faster-whisper handles standard codes well
        # "hi" -> "hi", "en" -> "en"
        
        text, detected_lang = await asyncio.to_thread(asr.transcribe, temp_path, language)
        
        return text, detected_lang

    except Exception as e:
        logger.error(f"❌ ASR Error: {e}")
        raise
    finally:
        if os.path.exists(temp_path):
            os.remove(temp_path)

# Backwards compatibility
get_indicwav2vec_model = get_asr_model

def get_supported_languages() -> list:
    return ["hi", "en", "bn", "gu", "mr", "ta", "te", "or", "pa", "ml", "kn", "ur", "ne"]

# Mock for testing if needed
def transcribe_audio_mock(audio_bytes: bytes) -> Tuple[str, str]:
    logger.warning("⚠️ Using mock transcription")
    return ("Mock transcription", "en")
