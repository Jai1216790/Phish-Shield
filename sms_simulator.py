import urllib.request
import json

API_URL = "http://127.0.0.1:8000/api/v1/analyze"

# Sample SMS Payloads for Demo
sample_sms_messages = [
    {
        "message_type": "sms",
        "sender": "+18005550199",
        "body": "URGENT: Your bank account details need immediate verification. Login now at http://bit.ly/3xXyZ or call us.",
        "urls": ["http://bit.ly/3xXyZ"]
    },
    {
        "message_type": "sms",
        "sender": "+15550149922",
        "body": "Hey Jai, don't forget our meeting scheduled for 3 PM today.",
        "urls": []
    }
]

def send_sms_telemetry(payload):
    data = json.dumps(payload).encode('utf-8')
    req = urllib.request.Request(API_URL, data=data, headers={'Content-Type': 'application/json'})
    
    print(f"\n--- Sending SMS Payload from {payload['sender']} ---")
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
    print(" PhishShield SMS Telemetry Simulator (Process 1.0)")
    print("===========================================")
    
    # Send High-Risk SMS Payload
    send_sms_telemetry(sample_sms_messages[0])
    
    # Send Safe SMS Payload
    send_sms_telemetry(sample_sms_messages[1])