"""
Mock ABDM Service
Mimics the National Health Authority (NHA) API signatures for:
1. Mobile OTP Generation
2. OTP Verification (ABHA Creation)
3. Profile Fetching

This service allows the frontend to be developed against the correct API structure
before actual Sandbox/Prod access is available.
"""

from typing import Dict, Any, Optional
import uuid
import logging
from datetime import datetime

logger = logging.getLogger(__name__)

# Mock database of "registered" patients
MOCK_PATIENT_DB = {}

class MockABDMService:
    """
    Simulates ABDM API behavior.
    """

    def __init__(self):
        self.otp_cache = {}  # Store OTPs temporarily: txnId -> otp

    async def generate_mobile_otp(self, mobile: str) -> Dict[str, str]:
        """
        Simulates: POST /v1/registration/mobile/generateOtp
        """
        # 1. Generate a mock transaction ID
        txn_id = str(uuid.uuid4())
        
        # 2. "Send" the OTP (just log it)
        mock_otp = "123456"  # Fixed for easy testing
        self.otp_cache[txn_id] = {
            "otp": mock_otp,
            "mobile": mobile,
            "timestamp": datetime.now()
        }
        
        logger.info(f"🪪 [MOCK ABDM] Generated OTP for {mobile}: {mock_otp} (Txn: {txn_id})")
        
        # Returns the exact response structure of NHA API
        return {
            "txnId": txn_id,
        }

    async def verify_mobile_otp(self, txn_id: str, otp: str) -> Dict[str, Any]:
        """
        Simulates: POST /v1/registration/mobile/verifyOtp
        """
        if txn_id not in self.otp_cache:
            raise ValueError("Invalid or expired transaction ID")
            
        cached_data = self.otp_cache[txn_id]
        
        if cached_data["otp"] != otp:
            raise ValueError("Invalid OTP")
            
        mobile = cached_data["mobile"]
        
        # 3. "Create" the ABHA ID (Deterministically)
        # Format: 91-XXXX-XXXX-XXXX
        # We use the mobile number to make it look consistent
        suffix = mobile[-10:]
        abha_number = f"91-{suffix[:4]}-{suffix[4:8]}-{suffix[8:]}"
        
        # Create a mock token
        mock_token = f"mock-jwt-token-for-{mobile}"
        
        # Store in our mock DB
        MOCK_PATIENT_DB[abha_number] = {
            "healthIdNumber": abha_number,
            "mobile": mobile,
            "name": "Suresh Kumar (Mock)", # Default mock name
            "gender": "M",
            "yearOfBirth": "1990",
            "monthOfBirth": "05",
            "dayOfBirth": "12",
            "address": "Village Rampur, District Varanasi, UP"
        }
        
        logger.info(f"✅ [MOCK ABDM] Created ABHA: {abha_number}")

        # Returns NHA-like response
        return {
            "token": mock_token,
            "healthIdNumber": abha_number,
            "mobile": mobile,
            "refreshToken": f"refresh-{mock_token}"
        }

    async def get_profile(self, token: str, health_id: str) -> Dict[str, Any]:
        """
        Simulates: GET /v1/account/profile
        """
        # In a real app, we'd verify the token. Here we just lookup the ID.
        patient = MOCK_PATIENT_DB.get(health_id)
        
        if not patient:
            # Fallback for demo if ID perfectly matches format but isn't in DB
            return {
                "healthIdNumber": health_id,
                "name": "Demo Patient",
                "gender": "M", 
                "yearOfBirth": "1985",
                "status": "ACTIVE",
                "mock_note": "Generated on-the-fly"
            }
            
        return patient

# Singleton instance
abdm_service = MockABDMService()

def get_abdm_service():
    return abdm_service
