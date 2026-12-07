import re

class URLEngine:
    def analyze_urls(self, urls: list) -> dict:
        score = 0.0
        reasons = []

        for url in urls:
            # Detect raw IP address in URL
            if re.search(r'https?://\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}', url):
                score += 0.60
                reasons.append(f"URL: Link '{url}' points to a raw numeric IP address rather than a registered domain name (e.g., https://domain.com).")
            
            # Detect suspicious keywords in path
            if any(kw in url.lower() for kw in ['login', 'verify', 'update', 'secure', 'account']):
                score += 0.25
                reasons.append("URL: Contains suspicious login/credential harvesting path.")

        return {"score": min(score, 1.0), "reasons": reasons}