"""
FHIR-Compliant Patient Schemas for ABDM Integration
Standard: HL7 FHIR R4 (Patient Resource)
"""

from pydantic import BaseModel, Field, validator
from typing import Optional, List, Dict
from enum import Enum
from datetime import date

class Gender(str, Enum):
    MALE = "male"
    FEMALE = "female"
    OTHER = "other"
    UNKNOWN = "unknown"

class Address(BaseModel):
    line: List[str] = Field(default=[], description="Street address lines")
    city: Optional[str]
    district: Optional[str]
    state: Optional[str]
    postalCode: Optional[str]
    country: str = "IN"

class Identifier(BaseModel):
    """Represents ABHA Number or PHR Address"""
    system: str = Field(..., description="URI of the ID system (e.g. ndhm.gov.in)")
    value: str = Field(..., description="The actual ID value")

class AbhaProfile(BaseModel):
    """
    Normalized Patient Profile matching FHIR 'Patient' resource structure.
    """
    resourceType: str = "Patient"
    id: Optional[str] = Field(None, description="Internal System ID")
    
    # Identifiers (ABHA Number, ABHA Address)
    identifiers: List[Identifier] = []
    
    # Demographics
    name: str = Field(..., description="Full Name")
    gender: Gender
    birthDate: Optional[date] = None
    telecom: Optional[str] = Field(None, description="Primary Mobile Number")
    
    # Address
    address: Optional[Address] = None
    
    # Status
    active: bool = True
    
    # Raw Data (for debugging/storage)
    raw_response: Optional[Dict] = Field(None, exclude=True)

    @validator("gender", pre=True)
    def normalize_gender(cls, v):
        if isinstance(v, str):
            v = v.lower()
            if v in ["m", "man", "boy"]: return Gender.MALE
            if v in ["f", "w", "woman", "girl"]: return Gender.FEMALE
        return v
