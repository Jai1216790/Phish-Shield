from pydantic import BaseModel
from typing import List, Optional

class AnalysisRequest(BaseModel):
    """
    Process 1.0: Extract & Format Message Data
    Validates incoming email or SMS payloads before processing.
    """
    message_type: str  # "email" or "sms"
    sender: str
    body: str
    urls: Optional[List[str]] = []

class AnalysisResponse(BaseModel):
    """
    Process 4.0 / 5.1 / 5.2: Output Payload to User UI
    """
    result_id: int
    risk_score: float
    is_phishing: bool
    risk_level: str
    reasons: List[str]

class FeedbackRequest(BaseModel):
    """
    Process 6.0: Record User Feedback
    Validates user action ('ignored' or 'reported') for D1 storage.
    """
    result_id: int
    user_action: str  # "ignored" or "reported"