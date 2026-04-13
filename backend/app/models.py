from sqlalchemy import Column, Integer, String, DateTime, func
from app.database import Base
from datetime import datetime

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, nullable=False, index=True)
    email = Column(String, unique=True, nullable=False, index=True)
    phone = Column(String, unique=True, nullable=True, index=True)
    password_hash = Column(String, nullable=False)
    otp_code = Column(String, nullable=True)
    otp_expires_at = Column(DateTime(timezone=True), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
    
    def __repr__(self):
        return f"<User(username={self.username}, email={self.email})>"

class StateLoan(Base):
    __tablename__ = "state_loans"
    
    id = Column(Integer, primary_key=True, index=True)
    state = Column(String, index=True)
    financial_year = Column(String, index=True)
    rbi_facility = Column(String)
    amount_borrowed_crore = Column(Integer)
    interest_rate_percent = Column(Integer)
    interest_paid_crore = Column(Integer)
    principal_repaid_crore = Column(Integer)
    outstanding_balance_crore = Column(Integer)
    start_date = Column(String)
    end_date = Column(String)
    source = Column(String)
    data_flag = Column(String)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    def __repr__(self):
        return f"<StateLoan(state={self.state}, year={self.financial_year}, amount={self.amount_borrowed_crore})>"
