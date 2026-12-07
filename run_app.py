import subprocess
import time
import webbrowser
import sys
import os

python_exe = sys.executable

print("=" * 50)
print("      Starting PhishShield Threat Engine...       ")
print("=" * 50)

# Launch Uvicorn in the background
cmd = [
    python_exe, "-m", "uvicorn", "main:app", 
    "--host", "127.0.0.1", 
    "--port", "8000",
    "--reload-exclude", "*.db",
    "--reload-exclude", "phishshield.db"
]

server_process = subprocess.Popen(cmd)

print("\n[+] Engine Backend booted successfully (http://127.0.0.1:8000)")
print("[+] Waiting for API initialization...")
time.sleep(2)

# Open frontend in browser
index_path = os.path.abspath("index.html")
webbrowser.open(f"file:///{index_path}")

print("\n[+] Opening Security Control Center in browser...")
print("=" * 50)
print("   PhishShield Engine active. Press CTRL+C to STOP ")
print("=" * 50)

# Keep the script alive so the server stays running!
try:
    server_process.wait()
except KeyboardInterrupt:
    print("\n[-] Shutting down PhishShield Engine...")
    server_process.terminate()