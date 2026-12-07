import re

class NLPEngine:
    def __init__(self):
        self.phishing_keywords = [
            'urgent', 'immediate', 'suspended', 'verify', 'account', 
            'password', 'security alert', 'unauthorized', 'action required',
            'bank', 'billing', 'invoice', 'overdue', 'ssn', 'tax'
        ]

    def analyze(self, text: str) -> dict:
        score = 0.0
        reasons = []

        text_lower = text.lower()

        # Keyword matching
        matched_words = [kw for kw in self.phishing_keywords if kw in text_lower]
        
        if matched_words:
            score += min(len(matched_words) * 0.20, 0.60)
            reasons.append(f"NLP: High-risk urgency/credential keywords detected ({', '.join(matched_words[:4])}).")

        # Exclamation / Urgency indicator
        if "!" in text or "URGENT" in text:
            score += 0.15
            reasons.append("NLP: Urgent or demanding tone detected.")

        return {"score": min(score, 1.0), "reasons": reasons}