from pydantic import BaseModel, Field, field_validator, ConfigDict
from typing import Optional, List
from datetime import datetime
import re

# User Schemas
class UserBase(BaseModel):
    username: str = Field(..., min_length=3, max_length=100)
    email: str = Field(..., min_length=5, max_length=255)

    @field_validator('email')
    @classmethod
    def validate_email(cls, v):
        pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
        if not re.match(pattern, v):
            raise ValueError('Invalid email format')
        return v

class UserCreate(UserBase):
    password: str = Field(..., min_length=8)
    phone: Optional[str] = None

class UserResponse(UserBase):
    model_config = ConfigDict(from_attributes=True)
    
    id: int
    phone: Optional[str] = None
    created_at: datetime

# Auth Schemas
class LoginRequest(BaseModel):
    username_or_email: str
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

# OTP/Verification Schemas
class OTPRequestSchema(BaseModel):
    email: str = Field(..., description="Email address for verification")

class OTPVerifySchema(BaseModel):
    email: str = Field(..., description="Email address for verification")
    otp: str = Field(..., min_length=6, max_length=6)

class OTPSentResponse(BaseModel):
    message: str
    email: str
    # In dev mode we return the OTP so testers can verify without email
    dev_otp: Optional[str] = None

# KPI Schemas
class KPIResponse(BaseModel):
    total_loan_amount: float
    states_count: int
    state_with_highest_loans: str
    highest_loan_amount: float
    average_loan_per_state: float
    years_covered: List[str]
    total_records: int
    top_bank: str
    most_common_loan_type: str
    average_loan_amount: float

# Agent Schemas
class AgentRequest(BaseModel):
    question: str = Field(..., min_length=1, max_length=1000)

class AgentResponse(BaseModel):
    question: str
    answer: str
    data_context: Optional[str] = None
    timestamp: datetime
