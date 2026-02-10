"""
Media Router
Handles direct audio file uploads (Store-and-Forward).
Replaces LiveKit real-time streaming.
"""

from fastapi import APIRouter, File, UploadFile, HTTPException, BackgroundTasks
from app.services.audio_enhancement import get_audio_enhancer
from app.services.asr import get_asr_model
import shutil
import os
import tempfile
import logging
import asyncio

router = APIRouter()
logger = logging.getLogger(__name__)

@router.post("/voice")
async def handle_voice_upload(
    file: UploadFile = File(...),
    language: str = "hi" # Can be optional, ASR detects it
):
    """
    Receive recorded audio (WAV/WebM/MP3).
    Process: Save -> Enhance (CPU) -> Transcribe (GPU) -> Return Text
    """
    temp_path = None
    try:
        # 1. Validate File
        if not file.filename:
            raise HTTPException(status_code=400, detail="No file uploaded")
        
        logger.info(f"🎤 Received Audio Upload: {file.filename} ({file.content_type})")
        
        # 2. Read Bytes
        audio_bytes = await file.read()
        if len(audio_bytes) == 0:
            raise HTTPException(status_code=400, detail="Empty file")

        # 3. Enhance Audio (CPU Intensive - Offload to thread)
        enhancer = get_audio_enhancer()
        logger.info("✨ Starting CPU Enhancement (Denoise/Amplify)...")
        
        # Async run for CPU bound task
        clean_bytes = await asyncio.to_thread(enhancer.enhance_audio, audio_bytes)
        logger.info(f"✅ Enhancement Complete. Size: {len(clean_bytes)} bytes")
        
        # 4. Transcribe (GPU)
        asr = get_asr_model()
        
        # We need to save bytes to a temp file again because faster-whisper expects a path
        # (Though our updated ASR service might accept bytes, let's stick to the pattern)
        with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
            f.write(clean_bytes)
            temp_path = f.name
            
        logger.info("🗣️ Sending to Faster-Whisper...")
        # Note: ASR service's transcribe method is synchronous but typically called via async wrapper
        # We call the async wrapper 'transcribe_audio' if it exists, or method directly
        
        # Using the direct synchronous transcription for simplicity wrapped in thread
        text, detected_lang = await asyncio.to_thread(asr.transcribe, temp_path, language)
        
        logger.info(f"✅ Transcription Success: {text[:50]}...")
        
        return {
            "status": "success",
            "transcription": text,
            "language": detected_lang,
            "original_filename": file.filename
        }

    except Exception as e:
        logger.error(f"❌ Media Processing Failed: {e}")
        raise HTTPException(status_code=500, detail=str(e))
        
    finally:
        # Cleanup
        if temp_path and os.path.exists(temp_path):
            try:
                os.remove(temp_path)
            except:
                pass
                
@router.get("/health")
def media_health():
    return {"status": "Media Service Ready", "cpu_enhancer": "Active", "gpu_asr": "Active"}
