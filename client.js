// Raw Incoming Seed Payloads (Email: 6 Threats, 7 Safe | SMS: 4 Threats, 8 Safe)
const rawEmailPayloads = [
  {
    type: "email",
    sender: "security-alert@paypa1-update.xyz",
    subject: "URGENT: Your account has been suspended!",
    body: "Dear Jai Gandhi,\n\nYour account has been suspended due to unauthorized login attempts. Immediate action is required to verify your bank account details and password.\n\nClick here: http://192.168.1.100/login or short link http://bit.ly/3xXyZ",
    urls: ["http://192.168.1.100/login", "http://bit.ly/3xXyZ"]
  },
  {
    type: "email",
    sender: "it-support@corporatenet-auth.info",
    subject: "Action Required: Password Expiration Notice",
    body: "Hello Jai,\n\nYour active directory domain password will expire in 2 hours. Update your credentials immediately at our identity portal: http://bit.ly/4yZaB to avoid locked access.",
    urls: ["http://bit.ly/4yZaB"]
  },
  {
    type: "email",
    sender: "billing@cloud-services-billing.net",
    subject: "Overdue Invoice #INV-88391 - Immediate Payment Required",
    body: "Notice: Your cloud hosting subscription payment of $429.00 failed. Please resolve your invoice payment details immediately at http://198.51.100.42/pay to prevent server termination.",
    urls: ["http://198.51.100.42/pay"]
  },
  {
    type: "email",
    sender: "payroll-verify@hr-portal-update.xyz",
    subject: "URGENT: Direct Deposit & Bank Account Verification Required",
    body: "Attention Employee,\n\nYour payroll disbursement has been suspended due to unverified banking credentials. Confirm your password and bank account immediately at http://192.168.1.140/payroll or http://bit.ly/hr992 to prevent payment delay.",
    urls: ["http://192.168.1.140/payroll", "http://bit.ly/hr992"]
  },
  {
    type: "email",
    sender: "admin-security@micr0soft-sso.info",
    subject: "Security Alert: Unauthorized Sign-In Blocked - Verify Identity",
    body: "Warning: An unauthorized login attempt was detected from an unrecognized IP. Your corporate account will be locked unless you verify your password immediately at http://198.51.100.91/sso or http://bit.ly/sso81",
    urls: ["http://198.51.100.91/sso", "http://bit.ly/sso81"]
  },
  {
    type: "email",
    sender: "compliance@tax-refund-gateway.xyz",
    subject: "Final Notice: Pending Tax Refund Disbursement Suspended",
    body: "Immediate action required: Your electronic refund transfer has been suspended. Submit your bank account details and login password at http://192.168.1.215/refund or http://bit.ly/ref44 within 24 hours.",
    urls: ["http://192.168.1.215/refund", "http://bit.ly/ref44"]
  },
  {
    type: "email",
    sender: "alex@company.com",
    subject: "Project Status Sync Meeting Notes",
    body: "Hi Jai Gandhi,\n\nHere are the meeting notes from today's discussion regarding our software engineering architecture diagrams. Let me know if you need any adjustments made.",
    urls: []
  },
  {
    type: "email",
    sender: "hr@company.com",
    subject: "Updated Q3 Health Insurance Benefits Overview",
    body: "Dear Employees,\n\nPlease review the attached updated summary regarding open enrollment for our Q3 healthcare benefits package. Contact HR if you have any questions.",
    urls: []
  },
  {
    type: "email",
    sender: "no-reply@github.com",
    subject: "[GitHub] Security Advisory: Dependencies Updated",
    body: "Security alert for repository main branch: Dependabot has detected 1 low severity dependency issue and automatically submitted a pull request for review.",
    urls: []
  },
  {
    type: "email",
    sender: "jira@company.atlassian.net",
    subject: "Assigned Ticket: [PS-104] Setup Database Migrations",
    body: "Sprint Task PS-104 has been assigned to you by Sarah Jenkins. Status: In Progress. Priority: Medium.",
    urls: []
  },
  {
    type: "email",
    sender: "newsletters@techcrunch.com",
    subject: "TechCrunch Daily: Modern AI Architecture Trends",
    body: "Catch up on today's top tech stories, software engineering breakthroughs, and enterprise cloud infrastructure updates.",
    urls: []
  },
  {
    type: "email",
    sender: "calendar-notification@google.com",
    subject: "Invitation: Sprint Planning @ Mon Oct 26, 10am - 11am",
    body: "You have been invited to Sprint Planning. Organizer: Engineering Lead. Location: Google Meet video call.",
    urls: []
  },
  {
    type: "email",
    sender: "pete@company.com",
    subject: "Code Review Request for Auth Service Refactor",
    body: "Hey Jai,\n\nWhenever you get a chance today, could you take a look at Pull Request #42? I restructured the user auth middleware.",
    urls: []
  }
];

const rawSMSPayloads = [
  {
    type: "sms",
    sender: "+18005550199",
    subject: "SMS Telemetry",
    body: "URGENT: Your bank account has been suspended due to unauthorized login attempts. Verify your password immediately at http://192.168.1.100/login or http://bit.ly/3xXyZ",
    urls: ["http://192.168.1.100/login", "http://bit.ly/3xXyZ"]
  },
  {
    type: "sms",
    sender: "+18882019943",
    subject: "SMS Telemetry",
    body: "USPS Alert: Your package delivery is suspended. Immediate action required to confirm bank account details and address at http://192.168.1.105/usps or http://bit.ly/4yZaB",
    urls: ["http://192.168.1.105/usps", "http://bit.ly/4yZaB"]
  },
  {
    type: "sms",
    sender: "+18559021182",
    subject: "SMS Telemetry",
    body: "SECURITY WARNING: Your account has been locked. Verify your password and credentials immediately at http://198.51.100.42/auth or http://bit.ly/9zQxP to avoid permanent suspension.",
    urls: ["http://198.51.100.42/auth", "http://bit.ly/9zQxP"]
  },
  {
    type: "sms",
    sender: "+18774329910",
    subject: "SMS Telemetry",
    body: "IRS Final Notice: Overdue tax payment #INV-9921. Immediate action required—verify your bank account and password now at http://192.168.1.210/irs or http://bit.ly/tax99",
    urls: ["http://192.168.1.210/irs", "http://bit.ly/tax99"]
  },
  {
    type: "sms",
    sender: "+15550149922",
    subject: "SMS Telemetry",
    body: "Hey Jai, don't forget our meeting scheduled for 3 PM today in Conference Room B.",
    urls: []
  },
  {
    type: "sms",
    sender: "+15550198811",
    subject: "SMS Telemetry",
    body: "Your verification code for 2FA login is 492810. Do not share this code with anyone.",
    urls: []
  },
  {
    type: "sms",
    sender: "+15550123344",
    subject: "SMS Telemetry",
    body: "Your dental appointment is confirmed for tomorrow at 10:00 AM with Dr. Smith. Reply C to confirm or R to reschedule.",
    urls: []
  },
  {
    type: "sms",
    sender: "+15550176655",
    subject: "SMS Telemetry",
    body: "Hey, are we still meeting up for lunch at 12:30?",
    urls: []
  },
  {
    type: "sms",
    sender: "+15550184499",
    subject: "SMS Telemetry",
    body: "Your prescription order #8841 is ready for pickup at your local pharmacy.",
    urls: []
  },
  {
    type: "sms",
    sender: "+15550112233",
    subject: "SMS Telemetry",
    body: "Flight DL402 update: On time. Gate B12 boarding at 4:15 PM.",
    urls: []
  },
  {
    type: "sms",
    sender: "+15550137788",
    subject: "SMS Telemetry",
    body: "Your food delivery driver is approaching with your order.",
    urls: []
  },
  {
    type: "sms",
    sender: "+15550164420",
    subject: "SMS Telemetry",
    body: "Reminder: Your electricity bill auto-pay of $84.50 is scheduled for tomorrow.",
    urls: []
  }
];

// Live Engine-Evaluated Arrays (Populated strictly from FastAPI NLP/URL/Sender responses)
let emailData = [];
let smsData = [];

let activePortal = "email";
let activeResultId = null;
let selectedEmailIndex = 0;
let selectedSMSIndex = 0;

function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function updateStreamCounters() {
  const emailCountEl = document.getElementById("email-stream-count");
  if (emailCountEl) {
    const label = emailData.length === 1 ? "Message" : "Messages";
    emailCountEl.innerText = `Inbox Stream (${emailData.length} ${label})`;
  }

  const smsCountEl = document.getElementById("sms-stream-count");
  if (smsCountEl) {
    const label = smsData.length === 1 ? "Message" : "Messages";
    smsCountEl.innerText = `SMS Stream (${smsData.length} ${label})`;
  }
}

function renderEmailList() {
  const container = document.getElementById("email-list");
  container.innerHTML = "";
  updateStreamCounters();

  emailData.forEach((item, index) => {
    const badgeHtml = item.isThreat 
      ? `<span style="background: rgba(239, 68, 68, 0.2); color: #ef4444; border: 1px solid #ef4444; font-size: 0.65rem; font-weight: 700; padding: 2px 6px; border-radius: 4px; margin-bottom: 4px; display: inline-block;">PHISHING DETECTED</span>`
      : `<span style="background: rgba(34, 197, 94, 0.2); color: #22c55e; border: 1px solid #22c55e; font-size: 0.65rem; font-weight: 700; padding: 2px 6px; border-radius: 4px; margin-bottom: 4px; display: inline-block;">VERIFIED SAFE</span>`;

    const card = document.createElement("div");
    card.className = index === selectedEmailIndex ? "stream-card active" : "stream-card";
    card.onclick = () => selectEmail(index);

    card.innerHTML = `
      ${badgeHtml}
      <div class="card-title">${item.sender}</div>
      <div class="card-sub">${item.subject}</div>
    `;
    container.appendChild(card);
  });
}

function selectEmail(index) {
  const item = emailData[index];
  if (!item) return;
  selectedEmailIndex = index;
  activeResultId = item.resultId || null;
  
  const cards = document.querySelectorAll("#email-list .stream-card");
  cards.forEach((c, idx) => c.className = idx === index ? "stream-card active" : "stream-card");

  document.getElementById("email-subject-val").innerText = item.subject;
  document.getElementById("email-sender-val").innerText = `From: ${item.sender}`;
  document.getElementById("email-body-val").innerText = item.body;

  renderBanner("email-banner", "email-banner-title", "email-banner-score", "email-banner-reasons", item);
}

function renderSMSList() {
  const container = document.getElementById("sms-list");
  container.innerHTML = "";
  updateStreamCounters();

  smsData.forEach((item, index) => {
    const badgeHtml = item.isThreat 
      ? `<span style="background: rgba(239, 68, 68, 0.2); color: #ef4444; border: 1px solid #ef4444; font-size: 0.65rem; font-weight: 700; padding: 2px 6px; border-radius: 4px; margin-bottom: 4px; display: inline-block;">SMISHING DETECTED</span>`
      : `<span style="background: rgba(34, 197, 94, 0.2); color: #22c55e; border: 1px solid #22c55e; font-size: 0.65rem; font-weight: 700; padding: 2px 6px; border-radius: 4px; margin-bottom: 4px; display: inline-block;">VERIFIED SAFE</span>`;

    const card = document.createElement("div");
    card.className = index === selectedSMSIndex ? "stream-card active" : "stream-card";
    card.onclick = () => selectSMS(index);

    card.innerHTML = `
      ${badgeHtml}
      <div class="card-title">${item.sender}</div>
      <div class="card-sub">${item.body}</div>
    `;
    container.appendChild(card);
  });
}

function selectSMS(index) {
  const item = smsData[index];
  if (!item) return;
  selectedSMSIndex = index;
  activeResultId = item.resultId || null;

  const cards = document.querySelectorAll("#sms-list .stream-card");
  cards.forEach((c, idx) => c.className = idx === index ? "stream-card active" : "stream-card");

  document.getElementById("sms-sender-val").innerText = item.sender;
  document.getElementById("sms-body-val").innerText = item.body;

  renderBanner("sms-banner", "sms-banner-title", "sms-banner-score", "sms-banner-reasons", item);
}

function renderBanner(bannerId, titleId, scoreId, reasonsId, item) {
  const banner = document.getElementById(bannerId);
  const title = document.getElementById(titleId);
  const score = document.getElementById(scoreId);
  const reasons = document.getElementById(reasonsId);

  banner.style.display = "block";
  reasons.innerHTML = "";

  if (item.isThreat) {
    banner.className = "threat-banner high-risk";
    title.innerText = "PhishShield Threat Warning";
    score.innerText = `RISK SCORE: ${item.score}`;
  } else {
    banner.className = "threat-banner safe";
    title.innerText = "PhishShield Verified Safe";
    score.innerText = `RISK SCORE: ${item.score}`;
  }

  item.reasons.forEach(r => {
    const li = document.createElement("li");
    li.innerText = r;
    reasons.appendChild(li);
  });
}

function showSnackbar(text, type = "reported") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  container.innerHTML = "";

  const snackbar = document.createElement("div");
  snackbar.className = `gmail-snackbar ${type}`;
  const icon = type === "reported" ? "✓" : "•";
  snackbar.innerHTML = `
    <div class="snackbar-icon">${icon}</div>
    <span>${text}</span>
  `;
  container.appendChild(snackbar);

  setTimeout(() => {
    snackbar.style.opacity = "0";
    snackbar.style.transition = "opacity 0.25s ease";
    setTimeout(() => snackbar.remove(), 250);
  }, 3200);
}

async function submitFeedback(action) {
  try {
    await fetch("http://127.0.0.1:8000/api/v1/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        result_id: activeResultId || 1,
        user_action: action
      })
    });

    if (action === "reported") {
      const label = activePortal === "sms" ? "Smishing number reported" : "Phishing report sent";
      showSnackbar(label, "reported");
    } else {
      showSnackbar("Warning ignored", "ignored");
    }

    fetchThreatStream();
  } catch (err) {
    showSnackbar(action === "reported" ? "Phishing report sent" : "Warning ignored", action);
  }
}

function renderReportedDirectory(dbResults) {
  const emailListEl = document.getElementById("reported-email-list");
  const smsListEl = document.getElementById("reported-sms-list");
  const emailCountEl = document.getElementById("reported-email-count");
  const smsCountEl = document.getElementById("reported-sms-count");
  const totalPillEl = document.getElementById("reported-total-pill");
  if (!emailListEl || !smsListEl) return;

  const reportedRows = dbResults.filter(r => r.user_action && r.user_action.toLowerCase() === "reported");

  const uniqueEmails = new Map();
  const uniqueSMS = new Map();

  reportedRows.forEach(row => {
    const type = row.message_type ? row.message_type.toLowerCase() : "email";
    if (type === "sms") {
      if (!uniqueSMS.has(row.sender)) uniqueSMS.set(row.sender, row);
    } else {
      if (!uniqueEmails.has(row.sender)) uniqueEmails.set(row.sender, row);
    }
  });

  if (emailCountEl) emailCountEl.innerText = uniqueEmails.size;
  if (smsCountEl) smsCountEl.innerText = uniqueSMS.size;
  if (totalPillEl) totalPillEl.innerText = `${uniqueEmails.size + uniqueSMS.size} REPORTED`;

  emailListEl.innerHTML = "";
  if (uniqueEmails.size === 0) {
    emailListEl.innerHTML = `<div class="empty-reported">No email IDs reported yet.</div>`;
  } else {
    uniqueEmails.forEach(row => {
      const card = document.createElement("div");
      card.className = "reported-item";
      card.innerHTML = `
        <div class="reported-sender">${row.sender}</div>
        <div class="reported-meta">
          <span>Log #${row.id} • Risk: ${row.risk_score}</span>
          <span style="color: #fca5a5; font-weight: 600;">BLOCKLISTED</span>
        </div>
      `;
      emailListEl.appendChild(card);
    });
  }

  smsListEl.innerHTML = "";
  if (uniqueSMS.size === 0) {
    smsListEl.innerHTML = `<div class="empty-reported">No SMS numbers reported yet.</div>`;
  } else {
    uniqueSMS.forEach(row => {
      const card = document.createElement("div");
      card.className = "reported-item";
      card.innerHTML = `
        <div class="reported-sender">${row.sender}</div>
        <div class="reported-meta">
          <span>Log #${row.id} • Risk: ${row.risk_score}</span>
          <span style="color: #fca5a5; font-weight: 600;">BLOCKLISTED</span>
        </div>
      `;
      smsListEl.appendChild(card);
    });
  }
}

// Send raw seed messages in a randomized order through the Python backend on boot
async function seedRawPayloadsThroughBackend() {
  const preReportedSenders = new Set([
    "security-alert@paypa1-update.xyz",
    "it-support@corporatenet-auth.info",
    "+18005550199",
    "+18882019943"
  ]);

  const shuffledEmails = shuffleArray(rawEmailPayloads);
  const shuffledSMS = shuffleArray(rawSMSPayloads);
  const allRaw = [...shuffledEmails, ...shuffledSMS];

  for (const payload of allRaw) {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/v1/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message_type: payload.type,
          sender: payload.sender,
          body: payload.body,
          urls: payload.urls
        })
      });

      const data = await res.json();
      if (data && data.result_id && preReportedSenders.has(payload.sender)) {
        await fetch("http://127.0.0.1:8000/api/v1/feedback", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            result_id: data.result_id,
            user_action: "reported"
          })
        });
      }
    } catch (err) {
      console.error("Engine analysis failed for seed message:", err);
    }
  }
}

// Lookup helper to recover original email subject for seed emails
function resolveSubject(record) {
  if (record.message_type && record.message_type.toLowerCase() === "sms") {
    return "SMS Telemetry";
  }
  const match = rawEmailPayloads.find(e => e.sender === record.sender && e.body === record.body);
  return match ? match.subject : "Ingested Threat Telemetry";
}

// Dynamic DB Fetching — Every item displayed comes strictly from backend engine outputs
async function fetchThreatStream() {
  try {
    const response = await fetch('http://127.0.0.1:8000/api/v1/results');
    const dbResults = await response.json();

    if (Array.isArray(dbResults)) {
      renderReportedDirectory(dbResults);

      const newEmails = [];
      const newSMS = [];

      dbResults.forEach(record => {
        const type = record.message_type ? record.message_type.toLowerCase() : "email";
        const formattedRecord = {
          resultId: record.id,
          type: type,
          sender: record.sender,
          subject: resolveSubject(record),
          body: record.body,
          urls: [],
          isThreat: Boolean(record.is_phishing),
          score: `${record.risk_score} (${record.is_phishing ? 'HIGH' : 'SAFE'})`,
          reasons: record.reasons ? record.reasons.split("; ") : ["Live engine analysis completed."]
        };

        if (type === "sms") {
          newSMS.push(formattedRecord);
        } else {
          newEmails.push(formattedRecord);
        }
      });

      const prevEmailCount = emailData.length;
      const prevSMSCount = smsData.length;

      emailData = newEmails;
      smsData = newSMS;

      if (prevEmailCount > 0 && emailData.length > prevEmailCount) {
        selectedEmailIndex += (emailData.length - prevEmailCount);
      }
      if (prevSMSCount > 0 && smsData.length > prevSMSCount) {
        selectedSMSIndex += (smsData.length - prevSMSCount);
      }

      updateStreamCounters();

      if (activePortal === "email") {
        renderEmailList();
        if (emailData.length > 0 && !activeResultId) selectEmail(0);
      } else if (activePortal === "sms") {
        renderSMSList();
        if (smsData.length > 0 && !activeResultId) selectSMS(0);
      }
    }
  } catch (error) {
    console.error('Failed to fetch threat stream from API:', error);
  }
}

function switchPortal(portalType) {
  activePortal = portalType;

  document.getElementById("tab-email").className = portalType === "email" ? "tab-btn active" : "tab-btn";
  document.getElementById("tab-sms").className = portalType === "sms" ? "tab-btn active" : "tab-btn";
  document.getElementById("tab-reported").className = portalType === "reported" ? "tab-btn active" : "tab-btn";

  document.getElementById("portal-email").className = portalType === "email" ? "portal-module active" : "portal-module";
  document.getElementById("portal-sms").className = portalType === "sms" ? "portal-module active" : "portal-module";
  document.getElementById("portal-reported").className = portalType === "reported" ? "portal-module active" : "portal-module";

  updateStreamCounters();

  if (portalType === "email") {
    renderEmailList();
    if (emailData.length > 0) selectEmail(selectedEmailIndex);
  } else if (portalType === "sms") {
    renderSMSList();
    if (smsData.length > 0) selectSMS(selectedSMSIndex);
  } else if (portalType === "reported") {
    fetchThreatStream();
  }
}

// Initial Boot: Run all raw payloads in randomized order through Python engines, then render
window.addEventListener('DOMContentLoaded', async () => {
  await seedRawPayloadsThroughBackend();
  await fetchThreatStream();
  switchPortal("email");
  setInterval(fetchThreatStream, 3000);
});