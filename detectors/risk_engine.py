from typing import Dict

def calculate_risk(nlp_score: float, url_score: float, sender_score: float) -> Dict:
    """
    Process 3.0: Calculate Risk Score
    Combines weighted analysis vectors into a final risk decision.
    """
    # Weighted composite model: 40% NLP, 40% URL, 20% Sender
    composite_score = round((nlp_score * 0.4) + (url_score * 0.4) + (sender_score * 0.2), 2)
    
    is_phishing = composite_score >= 0.35
    risk_level = "High Risk" if is_phishing else "Safe"

    return {
        "risk_score": composite_score,
        "is_phishing": is_phishing,
        "risk_level": risk_level
    }