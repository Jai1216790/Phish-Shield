import urllib.request
import json

API_URL = "http://127.0.0.1:8000/api/v1/analyze"

# Sample Email Payloads for Terminal Demo
sample_email_messages = [
    {
        "message_type": "email",
        "sender": "security-alert@paypa1-update.xyz",
        "body": "Dear Customer, Your account suspended due to unauthorized login attempts. Immediate action required to verify now your bank account details and password. Click here to confirm: http://192.168.1.100/login or short link http://bit.ly/3xXyZ",
        "urls": ["http://192.168.1.100/login", "http://bit.ly/3xXyZ"]
    },
    {
        "message_type": "email",
        "sender": "alex@company.com",
        "body": "Hi Jai, here are the meeting notes from today's discussion regarding our software engineering diagrams. Let me know if you need any changes made.",
        "urls": []
    }
]

def send_email_telemetry(payload):
    data = json.dumps(payload).encode('utf-8')
    req = urllib.request.Request(API_URL, data=data, headers={'Content-Type': 'application/json'})
    
    print(f"\n--- Sending Email Payload from {payload['sender']} ---")
    try:
        with urllib.request.urlopen(req) as response:
            res = json.loads(response.read().decode('utf-8'))
            print(f"Result ID:   {res['result_id']}")
            print(f"Risk Score:  {res['risk_score']}")
            print(f"Result:      {res['risk_level']}")
            print("Reasons:")
            for reason in res['reasons']:
                print(f" - {reason}")
    except Exception as e:
        print(f"Error connecting to backend API: {e}")

if __name__ == "__main__":
    print("===========================================")
    print(" PhishShield Email Telemetry Simulator (Process 1.0)")
    print("===========================================")
    
    # Send High-Risk Email Payload
    send_email_telemetry(sample_email_messages[0])
    
    # Send Safe Email Payload
    send_email_telemetry(sample_email_messages[1])