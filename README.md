# Weekly Wellness Dashboard — Samsung Health Prototype

This repository contains a prototype wellness dashboard for **Samsung Health**, designed to visualize weekly tracker data and provide personalized, interactive AI coaching.

The dashboard displays weekly health metrics, trend charts, and coaching insights for a sample user, **Emily Park (29, moderately active office worker)**, for the week of **July 8–14, 2024**.

---

## 🚀 Key Features

1. **Emily's Week Overview**: Core metrics displaying weekly averages for daily steps, sleep hours, and stress score.
2. **Interactive Daily Trend Charts**: Visualizations for steps, sleep, and stress with automatic SVG drawing fallbacks.
3. **Personalized Coaching Messages**: Static coaching tips generated directly from the user's weekly highlights.
4. **Live Wellness Coach Chat (GenAI)**: An interactive query interface powered by the Gemini API. Users can ask questions about their health stats and receive natural, data-grounded responses.
5. **Configured API Key Security**: Excludes the API key configuration file from version control to prevent accidental leaks.

---

## 📂 Project Structure

```
├── data/
│   ├── mock/                  # Original raw narratives and mock exploration scripts
│   └── processed/             # Cleaned and processed wellness data JSON/MD
├── docs/
│   └── wellness_benchmarks.md # Health benchmarks compiled from WHO, CDC, etc.
├── charts/                    # Visualizations generated from data
├── presentation/
│   └── coaching_messages.md   # Written coaching guides & copy assets
├── dashboard/
│   ├── assets/                # Rendered PNG trend charts
│   ├── config.js              # [Gitignored] API key configurations
│   ├── emily_data.json        # Main JSON data source loaded dynamically
│   └── index.html             # The dashboard single-page web app
├── README.md                  # This file
└── .gitignore                 # Excludes local configuration and secrets
```

---

## 📊 Emily's Week Data (July 8–14, 2024)

| Date | Day | Steps | Sleep (hours) | Resting HR (bpm) | Stress (0–100) | Active Minutes |
|---|---|---|---|---|---|---|
| 2024-07-08 | Monday | 6,234 | 6.2 | 62.5 | 55 | 28 |
| 2024-07-09 | Tuesday | 7,156 | 5.8 | 64.2 | 72 | 32 |
| 2024-07-10 | Wednesday | 6,890 | 7.1 | 63.1 | 48 | 30 |
| 2024-07-11 | Thursday | 8,342 | 7.3 | 61.8 | 42 | 36 |
| 2024-07-12 | Friday | 9,567 | 8.2 | 60.2 | 38 | 41 |
| 2024-07-13 | Saturday | 10,234 | 8.5 | 58.9 | 35 | 44 |
| 2024-07-14 | Sunday | 7,823 | 7.0 | 62.1 | 52 | 34 |

### Weekly Summary Metrics (Validated)
* **Average steps/day**: 8,035.1 (Target: 10,000 steps/day)
* **Average sleep duration**: 7.16 hours (Target: 8.0 hours/night)
* **Average resting heart rate**: 61.83 bpm
* **Total active minutes**: 245 minutes (Target: at least 150 min/week)
* **Peak stress day**: Tuesday (Stress score of 72)
* **Lowest stress day**: Saturday (Stress score of 35)

---

## 💬 Live AI Coach Integration

The **Wellness Coach** query interface uses the Gemini API to respond to user questions. 

- **Grounding Instructions**: The LLM is strictly prompted to act as a wellness coach, using **only** Emily's real daily/weekly data to construct responses. It is instructed to reject answering questions on untracked metrics (e.g., blood pressure, weight) to avoid hallucinating.
- **API Call Format**:
  Uses a client-side POST request to:
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`
- **Security Precaution**: Because client-side API keys are visible in the browser, the key is defined in `dashboard/config.js` and gitignored. For a production launch, the calls should route through a secure backend proxy server.

---

## ⚙️ Setup & Local Execution

Follow these steps to run the prototype locally:

### 1. Configure the API Key
Create a `config.js` file inside the `dashboard` directory if it does not already exist, and add your Google Gemini API key:
```javascript
// dashboard/config.js
const API_KEY = "YOUR_GEMINI_API_KEY_HERE";
```
*Note: Make sure not to change the variable name as it is loaded globally by `index.html`.*

### 2. Start a Local Web Server
Because the dashboard dynamically loads `emily_data.json` via a browser `fetch()` request, opening the HTML file directly via `file://` may trigger CORS restrictions. Run a simple local server to browse the application:

```bash
# Navigate to the dashboard directory
cd dashboard

# Start a local server (using Python 3)
python -m http.server 8080
```

### 3. Open the App
Go to your browser and navigate to:
[http://localhost:8080/index.html](http://localhost:8080/index.html)

---

## 📐 Data Contract (JSON Schema)
The dashboard imports data strictly adhering to this contract:
```json
{
  "user": {
    "name": "Emily Park",
    "age": 29,
    "week_of": "2024-07-08"
  },
  "daily_data": [
    {
      "date": "YYYY-MM-DD",
      "day": "DayName",
      "steps": 0,
      "sleep_hours": 0.0,
      "resting_heart_rate": 0.0,
      "stress_score": 0,
      "active_minutes": 0
    }
  ],
  "weekly_summary": {
    "avg_steps": 0.0,
    "avg_sleep_hours": 0.0,
    "avg_resting_heart_rate": 0.0,
    "total_active_minutes": 0,
    "highest_stress_day": "DayName"
  },
  "benchmarks": {
    "recommended_steps": 0,
    "recommended_sleep_hours": 0.0,
    "source": "WHO / CDC Guidelines"
  },
  "coaching_messages": [
    {
      "message": "Message text...",
      "based_on": "Data point reference..."
    }
  ]
}
```
