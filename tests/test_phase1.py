
import pytest
import asyncio
from app.services.audio_processor import get_audio_processor, AudioQualityError
from app.services.abdm_mock import get_abdm_service
from app.services.asr import transcribe_audio

# Mock data
SILENT_AUDIO = bytes([0] * 16000 * 2) # 1 sec of silence (16-bit PCM)
NOISY_AUDIO = bytes([128] * 16000 * 2) # 1 sec of static? (Simulated)

@pytest.mark.asyncio
async def test_audio_processor_rejects_silence():
    processor = get_audio_processor()
    try:
        await processor.process_audio(SILENT_AUDIO)
        assert False, "Should have raised AudioQualityError on silence"
    except AudioQualityError:
        assert True

@pytest.mark.asyncio
async def test_abdm_mock_flow():
    service = get_abdm_service()
    
    # 1. Generate OTP
    mobile = "9999999999"
    resp = await service.generate_mobile_otp(mobile)
    assert "txnId" in resp
    txn_id = resp["txnId"]
    
    # 2. Verify OTP (Correct)
    verify_resp = await service.verify_mobile_otp(txn_id, "123456")
    assert "healthIdNumber" in verify_resp
    assert "token" in verify_resp
    assert verify_resp["mobile"] == mobile
    
    # 3. Verify OTP (Wrong)
    try:
        await service.verify_mobile_otp(txn_id, "000000")
        assert False, "Should have raised ValueError on wrong OTP"
    except ValueError:
        assert True

@pytest.mark.asyncio
async def test_abdm_profile_fetch():
    service = get_abdm_service()
    # Mock flow to ensure DB is populated
    resp = await service.generate_mobile_otp("8888888888")
    verify = await service.verify_mobile_otp(resp["txnId"], "123456")
    health_id = verify["healthIdNumber"]
    
    # Fetch
    profile = await service.get_profile("token", health_id)
    assert profile["healthIdNumber"] == health_id
    assert profile["mobile"] == "8888888888"
