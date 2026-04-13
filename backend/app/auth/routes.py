from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User
from app.schemas import (
    UserCreate, LoginRequest, TokenResponse, UserResponse,
    OTPRequestSchema, OTPVerifySchema, OTPSentResponse
)
from app.auth.jwt_handler import JWTHandler, PasswordHandler
from datetime import datetime, timedelta, timezone
import random
import string

router = APIRouter(prefix="/auth", tags=["Authentication"])


def _generate_otp(length: int = 6) -> str:
    return "".join(random.choices(string.digits, k=length))


@router.post("/signup", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
def signup(user_data: UserCreate, db: Session = Depends(get_db)):
    """Register a new user"""
    existing_user = db.query(User).filter(
        (User.username == user_data.username) | (User.email == user_data.email)
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Username or email already exists"
        )

    # Check phone uniqueness if provided
    if user_data.phone:
        phone_user = db.query(User).filter(User.phone == user_data.phone).first()
        if phone_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Phone number already registered"
            )

    password_hash = PasswordHandler.hash_password(user_data.password)

    new_user = User(
        username=user_data.username,
        email=user_data.email,
        phone=user_data.phone,
        password_hash=password_hash
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    token = JWTHandler.encode_token(new_user.id, new_user.username)

    return {
        "access_token": token,
        "token_type": "bearer",
        "user": UserResponse.model_validate(new_user)
    }


@router.post("/login", response_model=TokenResponse)
def login(credentials: LoginRequest, db: Session = Depends(get_db)):
    """Login user and return JWT token"""
    user = db.query(User).filter(
        (User.username == credentials.username_or_email) |
        (User.email == credentials.username_or_email)
    ).first()

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials"
        )

    if not PasswordHandler.verify_password(credentials.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials"
        )

    token = JWTHandler.encode_token(user.id, user.username)

    return {
        "access_token": token,
        "token_type": "bearer",
        "user": UserResponse.model_validate(user)
    }


# ─── Mobile OTP Endpoints ──────────────────────────────────────────────────────

@router.post("/otp/request", response_model=OTPSentResponse)
def request_otp(body: OTPRequestSchema, db: Session = Depends(get_db)):
    """
    Send a 6-digit OTP to the given mobile number.
    In development mode the OTP is returned in the response so you can test
    without a real SMS gateway.  Plug in Twilio / AWS SNS here when ready.
    """
    user = db.query(User).filter(User.email == body.email).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No account found with this email. Please sign up first."
        )

    otp = _generate_otp()
    expiry = datetime.now(timezone.utc) + timedelta(minutes=10)

    user.otp_code = otp
    user.otp_expires_at = expiry
    db.commit()

    # ── PRODUCTION: replace this block with your Email provider ──
    # e.g. send_email(to=body.email, body=f"Your RBI Analytics verification code is {otp}")
    # ───────────────────────────────────────────────────────────

    return OTPSentResponse(
        message="Verification email sent successfully. Valid for 10 minutes.",
        email=body.email,
        dev_otp=otp   # Remove this line in production!
    )


@router.post("/otp/verify", response_model=TokenResponse)
def verify_otp(body: OTPVerifySchema, db: Session = Depends(get_db)):
    """Verify verification code and return JWT token"""
    user = db.query(User).filter(User.email == body.email).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No account found with this email."
        )

    if not user.otp_code or user.otp_code != body.otp:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid verification code. Please try again."
        )

    if not user.otp_expires_at:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="OTP has expired. Please request a new one."
        )

    now = datetime.now(timezone.utc)
    expires = user.otp_expires_at
    # Make expires timezone-aware if it isn't
    if expires.tzinfo is None:
        expires = expires.replace(tzinfo=timezone.utc)

    if now > expires:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="OTP has expired. Please request a new one."
        )

    # Clear OTP after successful use
    user.otp_code = None
    user.otp_expires_at = None
    db.commit()
    db.refresh(user)

    token = JWTHandler.encode_token(user.id, user.username)

    return {
        "access_token": token,
        "token_type": "bearer",
        "user": UserResponse.model_validate(user)
    }


@router.post("/verify-token", response_model=UserResponse)
def verify_token(token: str = None, db: Session = Depends(get_db)):
    """Verify JWT token and return user info"""
    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token required"
        )

    payload = JWTHandler.decode_token(token)
    if not payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token"
        )

    user = db.query(User).filter(User.id == payload.get("user_id")).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found"
        )

    return UserResponse.model_validate(user)
