# PhishShield

### 1. What Is This?
PhishShield is a real-time email phishing and SMS smishing detection platform built with Python, FastAPI, and SQLite.

Social engineering attacks—such as Business Email Compromise (BEC) and credential-harvesting scams—often bypass traditional security filters because they rely on human trust, fake urgency, and lookalike domains rather than malicious malware attachments. PhishShield protects users by inspecting incoming emails and text messages in real time, scoring them across multiple threat detection engines, explaining *why* a message is suspicious in plain English, and maintaining a live analyst dashboard and blocklist.

---

### 2. How Is It Built?

System Overview

PhishShield splits its work into three main parts:

1. Four-Engine Detection & Risk Pipeline (`detectors/`)
   - **NLP & Heuristic Language Engine (`nlp_engine.py`):** Scans message subjects and bodies for social engineering triggers, including artificial urgency, account suspension threats, financial pressure, and credential-harvesting lures.
   - **URL & Link Inspection Engine (`url_engine.py`):** Extracts embedded links and flags anomalies such as raw numeric IP addresses masquerading as legitimate portals (rather than registered domain names) and URL shorteners used to hide final destinations.
   - **Sender Reputation & Spoofing Engine (`sender_engine.py`):** Evaluates sender email addresses and phone numbers for typosquatting, brand impersonation patterns, and high-risk top-level domains (TLDs).
   - **Risk Aggregation Engine (`risk_engine.py`):** Combines weighted scores from all three detectors into a single risk score and generates clear, human-readable explanations for every alert.

2. FastAPI Backend & Real-Time Webhooks (`main.py`)
   - Validates incoming payloads with Pydantic (`schemas.py`) and persists all scan results and analyst actions in SQLite (`database.py`, `models.py`).
   - Exposes REST and webhook endpoints (`/api/v1/analyze`, `/api/v1/webhook/email`, `/api/v1/webhook/sms`, `/api/v1/results`, and `/api/v1/feedback`) so external mail and SMS gateways can stream messages for instant scoring.
   - Includes standalone traffic simulators (`mail_simulator.py` and `sms_simulator.py`) to test live email and SMS webhook ingestion.

3. SOC-Style Analyst Dashboard (`index.html` + `client.js`)
   - Built with HTML5, CSS3, and Vanilla JavaScript (ES6+).
   - Polls `/api/v1/results` every 3 seconds so the dashboard stays synced with incoming webhook traffic in real time:
     - **Email & SMS Portals:** Separate live telemetry streams displaying `VERIFIED SAFE` vs. `PHISHING / SMISHING DETECTED` badges, risk scores, and detailed threat breakdowns.
     - **Human-in-the-Loop Feedback & Blocklist:** Analysts can dismiss false positives or report malicious senders, immediately updating the database and adding confirmed email IDs and phone numbers to the **Reported Threats** blocklist directory.

Tech Stack

| Part | Tools Used |
| :--- | :--- |
| Detection Engines | Python 3 (NLP Heuristics, URL & Sender Analysis) |
| Backend & Webhooks | Python 3, FastAPI, Uvicorn, Pydantic |
| Database | SQLite |
| Analyst Dashboard | HTML5, CSS3, Vanilla JavaScript (ES6+) |
| Traffic Testing | Python Simulators & PowerShell / cURL Webhooks |

Project Files

```text
PhishShield/
├── detectors/
│   ├── nlp_engine.py      # Social engineering & urgency language detector
│   ├── url_engine.py      # Raw IP & shortened URL inspector
│   ├── sender_engine.py   # Domain spoofing & TLD reputation checker
│   └── risk_engine.py     # Weighted risk scoring & explanation generator
├── main.py                # FastAPI backend, REST API, and webhook endpoints
├── run_app.py             # Server launcher and browser auto-open script
├── database.py            # SQLite connection and CRUD operations
├── models.py              # Database models and table definitions
├── schemas.py             # Pydantic request/response validation schemas
├── index.html             # Single-page SOC-style analyst dashboard UI
├── client.js              # Real-time polling, rendering, and feedback logic
├── mail_simulator.py      # Simulated email webhook traffic generator
├── sms_simulator.py       # Simulated SMS webhook traffic generator
├── requirements.txt       # Required Python libraries
└── README.md              # Project overview and setup guide
```

---

### 3. What Does It Look Like in Action?

> Live Video Demo: [Watch phishing & smishing detection in action, plus live email and SMS testing via webhooks on LinkedIn](https://www.linkedin.com/posts/your-post-url-here)

What you will see in the demo:
- Launching the FastAPI backend and analyst dashboard with `run_app.py`.
- Inspecting pre-seeded safe and phishing messages across the Email Portal and SMS Portal with plain-English detection reasons.
- Sending live phishing email and smishing SMS payloads via webhook endpoints.
- Watching PhishShield score both threats in real time, flag the suspicious links and sender domains, and add reported senders to the **Reported Threats** blocklist directory.

---

### 4. How Do I Run It?

What You Need First
- Windows, macOS, or Linux
- Python 3.8+ and `pip`

Step 1: Download the Project
```bash
git clone [https://github.com/Jai1216790/Phish-Shield.git](https://github.com/Jai1216790/Phish-Shield.git)
cd PhishShield
```
*(Update the repository URL above if you name the repository differently on GitHub.)*

Step 2: Install Python Libraries
```bash
pip install -r requirements.txt
```

Step 3: Start the PhishShield Server and Dashboard
```bash
python run_app.py
```
This starts the Uvicorn server at `http://127.0.0.1:8000` and automatically opens `index.html` in your default browser.

Step 4: Test It with Simulated Phishing & Smishing Webhooks

Open a second terminal window and run the built-in traffic simulators—or send live email and SMS webhook payloads directly via PowerShell:

* **Using the built-in simulators:**
  ```bash
  python mail_simulator.py
  python sms_simulator.py
  ```

* **Sending a live Email webhook via PowerShell (`Invoke-RestMethod`):**
  ```powershell
  Invoke-RestMethod -Uri "[http://127.0.0.1:8000/api/v1/webhook/email](http://127.0.0.1:8000/api/v1/webhook/email)" -Method Post -ContentType "application/json" -Body '{"message_type":"email","sender":"security-verify@hdfc-alerts-update.xyz","subject":"URGENT: KYC Verification Suspended","body":"Dear Customer, Your netbanking access has been suspended. Verify your password at [http://192.168.1.240/kyc](http://192.168.1.240/kyc) or [http://bit.ly/kyc99](http://bit.ly/kyc99) immediately.","urls":["[http://192.168.1.240/kyc](http://192.168.1.240/kyc)","[http://bit.ly/kyc99](http://bit.ly/kyc99)"]}'
  ```

* **Sending a live SMS webhook via PowerShell (`Invoke-RestMethod`):**
  ```powershell
  Invoke-RestMethod -Uri "[http://127.0.0.1:8000/api/v1/webhook/sms](http://127.0.0.1:8000/api/v1/webhook/sms)" -Method Post -ContentType "application/json" -Body '{"message_type":"sms","sender":"+18889402211","body":"ALERT: Your parcel delivery is on hold due to unpaid customs fee. Confirm your bank card and password immediately at [http://198.51.100.77/track](http://198.51.100.77/track) or [http://bit.ly/pkg77](http://bit.ly/pkg77)","urls":["[http://198.51.100.77/track](http://198.51.100.77/track)","[http://bit.ly/pkg77](http://bit.ly/pkg77)"]}'
  ```

Within 3 seconds, both messages will appear in their respective dashboard portals with risk scores, plain-English detection reasons, and reporting controls.

---

### Disclaimer
This project was built for learning and defensive security practice. All simulated phishing emails, SMS payloads, sender domains, and IP addresses used in testing are strictly synthetic examples—never send unsolicited or deceptive messages to real users or external systems without explicit authorization.
