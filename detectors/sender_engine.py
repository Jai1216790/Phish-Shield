class SenderEngine:
    def analyze_sender(self, sender: str) -> dict:
        score = 0.0
        reasons = []
        
        suspicious_tlds = ['.xyz', '.top', '.club', '.info', '.biz', '.work']
        sender_lower = sender.lower()

        if any(sender_lower.endswith(tld) or tld + "@" in sender_lower for tld in suspicious_tlds):
            score += 0.50
            reasons.append(f"Sender: Uses a high-risk suspicious top-level domain ({sender.split('.')[-1]}).")

        if "paypa1" in sender_lower or "security" in sender_lower or "support" in sender_lower:
            score += 0.35
            reasons.append("Sender: Contains typosquatted or high-impersonation brand keywords.")

        return {"score": min(score, 1.0), "reasons": reasons}