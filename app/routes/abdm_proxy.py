from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import Dict, Any

from app.services.abdm_mock import get_abdm_service

router = APIRouter(tags=["abdm-mock"])

class GenerateOtpRequest(BaseModel):
    mobile: str

class VerifyOtpRequest(BaseModel):
    txnId: str
    otp: str

@router.post("/registration/mobile/generateOtp")
async def generate_mobile_otp(request: GenerateOtpRequest):
    """
    Mock endpoint to generate OTP for ABHA creation.
    Always returns a transaction ID.
    OTP is logged to console (always '123456').
    """
    service = get_abdm_service()
    try:
        return await service.generate_mobile_otp(request.mobile)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/registration/mobile/verifyOtp")
async def verify_mobile_otp(request: VerifyOtpRequest):
    """
    Mock endpoint to verify OTP and create/link ABHA ID.
    Returns the created ABHA Number and a mock token.
    """
    service = get_abdm_service()
    try:
        return await service.verify_mobile_otp(request.txnId, request.otp)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/profile/{health_id}")
async def get_patient_profile(health_id: str):
    """
    Mock endpoint to fetch patient profile by ABHA Address/Number.
    """
    service = get_abdm_service()
    try:
        # Pass a dummy token for now
        return await service.get_profile("mock-token", health_id)
    except Exception as e:
        raise HTTPException(status_code=404, detail="Profile not found")
