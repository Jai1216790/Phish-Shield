from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from sqlalchemy.orm import Session
import re

import models
from database import SessionLocal, engine

# Create Database Tables on startup
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="PhishShield Threat Gateway API")

# Enable CORS for local UI communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Import Engines matching exact definitions
from detectors.nlp_engine import NLPEngine
from detectors.url_engine import URLEngine
from detectors.sender_engine import SenderEngine
from detectors.risk_engine import calculate_risk

# Instantiate Class-Based Engines
nlp_engine = NLPEngine()
url_engine = URLEngine()
sender_engine = SenderEngine()

# DB Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Request Models
class AnalyzeRequest(BaseModel):
    message_type: str  # 'email' or 'sms'
    sender: str
    body: str
    urls: Optional[List[str]] = []

class WebhookEmailPayload(BaseModel):
    sender: str
    subject: Optional[str] = "Live Email Webhook"
    body: str

class FeedbackRequest(BaseModel):
    result_id: int
    user_action: str

@app.get("/")
def root_status():
    return {"status": "PhishShield Threat Engine Active", "version": "1.0.0"}

# Standard UI Analysis Route
@app.post("/api/v1/analyze")
def analyze_message(payload: AnalyzeRequest, db: Session = Depends(get_db)):
    urls = payload.urls
    if not urls:
        url_pattern = r'https?://[^\s<>"]+|www\.[^\s<>"]+'
        urls = re.findall(url_pattern, payload.body)

    nlp_res = nlp_engine.analyze(payload.body)
    url_res = url_engine.analyze_urls(urls)
    sender_res = sender_engine.analyze_sender(payload.sender)

    # Extract numeric scores
    nlp_score = nlp_res.get("score", 0.0) if isinstance(nlp_res, dict) else float(nlp_res)
    url_score = url_res.get("score", 0.0) if isinstance(url_res, dict) else float(url_res)
    sender_score = sender_res.get("score", 0.0) if isinstance(sender_res, dict) else float(sender_res)

    # Evaluate Risk using standalone function
    risk_data = calculate_risk(nlp_score, url_score, sender_score)
    risk_score = risk_data["risk_score"]
    is_phishing = risk_data["is_phishing"]

    # Gather Reasons
    reasons = []
    if isinstance(nlp_res, dict) and nlp_res.get("reasons"):
        reasons.extend(nlp_res["reasons"])
    if isinstance(url_res, dict) and url_res.get("reasons"):
        reasons.extend(url_res["reasons"])
    if isinstance(sender_res, dict) and sender_res.get("reasons"):
        reasons.extend(sender_res["reasons"])
    if not reasons:
        reasons.append(f"Risk evaluation complete: {risk_data['risk_level']}")

    db_result = models.AnalysisResult(
        message_type=payload.message_type,
        sender=payload.sender,
        body=payload.body,
        risk_score=risk_score,
        is_phishing=is_phishing,
        reasons="; ".join(reasons)
    )
    db.add(db_result)
    db.commit()
    db.refresh(db_result)

    return {
        "result_id": db_result.id,
        "risk_score": risk_score,
        "is_phishing": is_phishing,
        "reasons": reasons
    }

# Live Webhook Ingestion Route
@app.post("/api/v1/webhook/email")
def analyze_message(payload: AnalyzeRequest, db: Session = Depends(get_db)):
    # Check if this exact message was already analyzed to prevent duplicate DB rows on refresh
    existing = db.query(models.AnalysisResult).filter(
        models.AnalysisResult.message_type == payload.message_type,
        models.AnalysisResult.sender == payload.sender,
        models.AnalysisResult.body == payload.body
    ).first()

    if existing:
        return {
            "result_id": existing.id,
            "risk_score": existing.risk_score,
            "is_phishing": existing.is_phishing,
            "reasons": existing.reasons.split("; ") if existing.reasons else []
        }

    urls = payload.urls
    if not urls:
        url_pattern = r'https?://[^\s<>"]+|www\.[^\s<>"]+'
        urls = re.findall(url_pattern, payload.body)

    nlp_res = nlp_engine.analyze(payload.body)
    url_res = url_engine.analyze_urls(urls)
    sender_res = sender_engine.analyze_sender(payload.sender)

    # Extract numeric scores
    nlp_score = nlp_res.get("score", 0.0) if isinstance(nlp_res, dict) else float(nlp_res)
    url_score = url_res.get("score", 0.0) if isinstance(url_res, dict) else float(url_res)
    sender_score = sender_res.get("score", 0.0) if isinstance(sender_res, dict) else float(sender_res)

    # Evaluate Risk using standalone function
    risk_data = calculate_risk(nlp_score, url_score, sender_score)
    risk_score = risk_data["risk_score"]
    is_phishing = risk_data["is_phishing"]

    # Gather Reasons
    reasons = []
    if isinstance(nlp_res, dict) and nlp_res.get("reasons"):
        reasons.extend(nlp_res["reasons"])
    if isinstance(url_res, dict) and url_res.get("reasons"):
        reasons.extend(url_res["reasons"])
    if isinstance(sender_res, dict) and sender_res.get("reasons"):
        reasons.extend(sender_res["reasons"])
    if not reasons:
        reasons.append(f"Risk evaluation complete: {risk_data['risk_level']}")

    db_result = models.AnalysisResult(
        message_type=payload.message_type,
        sender=payload.sender,
        body=payload.body,
        risk_score=risk_score,
        is_phishing=is_phishing,
        reasons="; ".join(reasons)
    )
    db.add(db_result)
    db.commit()
    db.refresh(db_result)

    return {
        "result_id": db_result.id,
        "risk_score": risk_score,
        "is_phishing": is_phishing,
        "reasons": reasons
    }

# Feedback Reporting Endpoint
@app.post("/api/v1/feedback")
def submit_feedback(payload: FeedbackRequest, db: Session = Depends(get_db)):
    record = db.query(models.AnalysisResult).filter(models.AnalysisResult.id == payload.result_id).first()
    if record:
        record.user_action = payload.user_action
        db.commit()
        return {"status": "success", "message": f"Recorded feedback: '{payload.user_action}' for Log ID {payload.result_id}"}
    
    return {"status": "logged_general", "message": f"Action '{payload.user_action}' logged."}

# Fetch All Analysis Results for UI Stream
@app.get("/api/v1/results")
def get_all_results(db: Session = Depends(get_db)):
    results = db.query(models.AnalysisResult).order_by(models.AnalysisResult.id.desc()).all()
    return results

# Pydantic Model for SMS Webhook Payload
class WebhookSMSPayload(BaseModel):
    sender: str
    body: str

# Live SMS Webhook Ingestion Route
@app.post("/api/v1/webhook/sms")
def webhook_sms_ingest(payload: WebhookSMSPayload, db: Session = Depends(get_db)):
    url_pattern = r'https?://[^\s<>"]+|www\.[^\s<>"]+'
    extracted_urls = re.findall(url_pattern, payload.body)

    nlp_res = nlp_engine.analyze(payload.body)
    url_res = url_engine.analyze_urls(extracted_urls)
    sender_res = sender_engine.analyze_sender(payload.sender)

    # Extract numeric scores
    nlp_score = nlp_res.get("score", 0.0) if isinstance(nlp_res, dict) else float(nlp_res)
    url_score = url_res.get("score", 0.0) if isinstance(url_res, dict) else float(url_res)
    sender_score = sender_res.get("score", 0.0) if isinstance(sender_res, dict) else float(sender_score)

    # Calculate risk
    risk_data = calculate_risk(nlp_score, url_score, sender_score)
    risk_score = risk_data["risk_score"]
    is_phishing = risk_data["is_phishing"]

    reasons = []
    if isinstance(nlp_res, dict) and nlp_res.get("reasons"):
        reasons.extend(nlp_res["reasons"])
    if isinstance(url_res, dict) and url_res.get("reasons"):
        reasons.extend(url_res["reasons"])
    if isinstance(sender_res, dict) and sender_res.get("reasons"):
        reasons.extend(sender_res["reasons"])
    if not reasons:
        reasons.append(f"Threat Engine Evaluation: {risk_data['risk_level']}")

    db_result = models.AnalysisResult(
        message_type="sms",
        sender=payload.sender,
        body=payload.body,
        risk_score=risk_score,
        is_phishing=is_phishing,
        reasons="; ".join(reasons)
    )
    db.add(db_result)
    db.commit()
    db.refresh(db_result)

    return {
        "status": "ingested",
        "result_id": db_result.id,
        "message_type": "sms",
        "sender": payload.sender,
        "risk_score": risk_score,
        "is_phishing": is_phishing,
        "reasons": reasons
    }