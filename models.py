from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime
from sqlalchemy.sql import func
from database import Base

class AnalysisResult(Base):
    __tablename__ = "analysis_results"

    id = Column(Integer, primary_key=True, index=True)
    message_type = Column(String, default="email")
    sender = Column(String, nullable=False)
    body = Column(String, nullable=False)
    risk_score = Column(Float, nullable=False)
    is_phishing = Column(Boolean, default=False)
    reasons = Column(String, nullable=True)
    user_action = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())