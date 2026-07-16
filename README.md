# ZenStats — Weekly Wellness Dashboard

> \*Transform fitness tracker data into personalized health insights with interactive coaching, real-time metrics, and AI-powered recommendations.\*

A **prototype wellness dashboard** built for Samsung Health ecosystem. Designed for office workers and moderately active individuals who want clarity on weekly health patterns without data overload.

\---

## &#x20;Features

* **Weekly Health Summary** — Aggregate metrics for steps, sleep, heart rate, stress, and active minutes with color-coded status indicators
* **Interactive Trend Charts** — Visual analysis of daily patterns (steps, sleep, stress) with PNG chart assets rendered from real data
* **Personalized Coaching Messages** — Three data-grounded coaching tips specific to Emily's weekly performance (not generic advice)
* **Benchmark Comparison** — Your metrics compared against verified health standards (CDC, WHO, NSF) with explanation
* **Live Wellness Coach Chat** — GenAI-powered Gemini API integration for natural, data-grounded responses to user questions about their health
* **Responsive Web UI** — Clean, modern dashboard built with HTML/CSS/JavaScript using Samsung One UI design principles
* **API Key Security** — Sensitive credentials excluded from version control via `.gitignore`

\---

## Technologies Used

|Category|Technology|Purpose|
|-|-|-|
|**Frontend**|HTML5, CSS3, JavaScript (Vanilla)|Interactive SPA dashboard, real-time metric display, chart rendering|
|**Data Format**|JSON|Single contract-first schema for team collaboration|
|**Data Visualization**|Matplotlib (Python)|Weekly trend charts generated from Jupyter notebooks|
|**Data Analysis**|Jupyter Notebook, Python|EDA, data processing, chart generation|
|**AI Integration**|Google Gemini API (2.5 Flash)|Personalized coaching message generation \& wellness coach chatbot|
|**Data Source**|Kaggle Fitness Datasets (real)|Authentic 7-day fitness tracker data|
|**Styling**|CSS3 (variables, flexbox, grid)|Samsung One UI–inspired design system|
|**Version Control**|Git / GitHub|Team collaboration \& contribution tracking|
|**Web Server**|Python `http.server` (development)|Local development environment|

\---

## &#x20;Project Structure

```
wellness\_dashboard/
├── README.md                              # Project documentation
├── .gitignore                             # Excludes API keys \& local config
├── data/
│   ├── raw/                               # Source datasets (Kaggle)
│   │   ├── fitbit\_fitness\_tracker\_data.zip
│   │   └── sleep\_health\_lifestyle.zip
│   └── processed/                         # Cleaned \& validated data
│       ├── emily\_data\_REAL.json           # Raw weekly data (unprocessed)
│       ├── emily\_wellness\_final.json      # Processed final dataset
│       └── emily\_wellness\_final.md        # Data summary in markdown
├── docs/
│   └── wellness\_benchmarks.md             # Health standards (CDC, WHO, NSF, AASM)
├── charts/
│   └── emily\_data\_charts.ipynb            # Jupyter notebook — data exploration \& chart generation
├── dashboard/
│   ├── index.html                         # Main SPA (complete UI with embedded styles)
│   ├── emily\_data.json                    # Live data source (loaded dynamically)
│   ├── config.js                          # \[Gitignored] Gemini API key config
│   └── assets/
│       ├── emily\_daily\_steps.png          # Steps trend chart (rendered from notebook)
│       ├── emily\_daily\_sleep.png          # Sleep hours chart (rendered from notebook)
│       └── emily\_stress\_trend.png         # Stress score trend chart (rendered from notebook)
├── presentation/
│   └── coaching\_messages.md               # Final coaching copy \& insights
└── notebooks/                             # \[For future use] Additional analysis notebooks
```

\---

## Emily Park — Sample User Data

**Profile:** 29-year-old moderately active office worker | Week of July 8–14, 2024

|Day|Steps|Sleep (h)|Resting HR (bpm)|Stress (0–100)|Active Min|
|-|-|-|-|-|-|
|**Monday**|6,234|6.2|62.5|55|28|
|**Tuesday**|7,156|5.8|64.2|**72** ⚠️|32|
|**Wednesday**|6,890|7.1|63.1|48|30|
|**Thursday**|8,342|7.3|61.8|42|36|
|**Friday**|9,567|8.2|60.2|38|41|
|**Saturday**|**10,234** ✅|**8.5** ✅|**58.9** ✅|**35** ✅|44|
|**Sunday**|7,823|7.0|62.1|52|34|

### Weekly Summary Metrics

|Metric|Value|Benchmark|Status|
|-|-|-|-|
|**Avg Steps/Day**|8,035|7,000–9,000+|✅ On Track|
|**Avg Sleep**|7.16 h|7–9 hours|✅ Healthy|
|**Avg Resting HR**|61.83 bpm|60–100 bpm|✅ Normal|
|**Total Active Minutes**|245 min|≥150 min/week|✅ Exceeds target|
|**Peak Stress Day**|Tuesday (72)|<50 for calm|⚠️ Elevated|
|**Lowest Stress**|Saturday (35)|—|✅ Great|

\---

## &#x20;Data Contract (JSON Schema)

The dashboard enforces a strict data contract for team collaboration:

```json
{
  "user": {
    "name": "Emily Park",
    "age": 29,
    "week\_of": "2024-07-08"
  },
  "daily\_data": \[
    {
      "date": "YYYY-MM-DD",
      "day": "DayName",
      "steps": 0,
      "sleep\_hours": 0.0,
      "resting\_heart\_rate": 0.0,
      "stress\_score": 0,
      "active\_minutes": 0
    }
    // ... 7 days total
  ],
  "weekly\_summary": {
    "avg\_steps": 0.0,
    "avg\_sleep\_hours": 0.0,
    "avg\_resting\_heart\_rate": 0.0,
    "total\_active\_minutes": 0,
    "highest\_stress\_day": "DayName"
  },
  "benchmarks": {
    "recommended\_steps": 0,
    "recommended\_sleep\_hours": 0.0,
    "source": "CDC / WHO / NSF Guidelines"
  },
  "coaching\_messages": \[
    {
      "message": "Personalized insight tied to real data...",
      "based\_on": "Specific metric or pattern from Emily's week"
    },
    // ... 3 total messages
  ]
}
```

\---

## Coaching Messages (Data-Grounded)

Each message references actual metrics from Emily's week — no generic advice:

### 1\. Peak Performance Pattern

> "Your steps climbed steadily all week — you peaked at 10,234 on Saturday! Try to keep that weekend energy going into Monday."
>
> \*\*Based on:\*\* Saturday's 10,234 steps (weekly high)

### 2\. Sleep-Stress Connection

> "Tuesday was a tough night with only 5.8 hours of sleep, and your stress spiked to 72 the same day. A consistent wind-down routine could help on busy weeknights."
>
> \*\*Based on:\*\* Tuesday's 5.8 hrs sleep \& stress score of 72 (direct correlation)

### 3\. Sleep Progress

> "Great job hitting 7+ hours of sleep on four nights this week! You're close to the recommended 8 hours — even small gains here pay off in energy and focus."
>
> \*\*Based on:\*\* Weekly avg sleep: 7.16 hrs (target: 8 hrs per NSF guidelines)

\---

## AI Integration (Gemini API)

### Live Wellness Coach

The dashboard includes an interactive **Wellness Coach** feature powered by Google Gemini 2.5 Flash API:

* **Purpose:** Users can ask natural language questions about their health data (e.g., "Why was my stress so high Tuesday?" or "How can I improve my sleep?")
* **Grounding:** The LLM is strictly prompted to respond using **only Emily's actual weekly data**. It rejects questions on untracked metrics (weight, blood pressure) to prevent hallucination.
* **API Endpoint:** Client-side POST to `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API\_KEY}`
* **Security Note:** API key is stored in `dashboard/config.js` (gitignored). For production, calls should route through a secure backend proxy.

### Prompt Strategy

The system uses **grounding instructions** to keep responses data-accurate:

```
You are a health coaching assistant for Emily Park, a 29-year-old office worker.
Answer questions ONLY based on her real weekly data (provided below).
If asked about metrics not in this dataset (e.g., weight, blood pressure), clearly say
you don't have that data rather than guessing.
Keep responses concise, supportive, and actionable.
```

\---

## Setup \& Local Execution

### Prerequisites

* **Browser:** Any modern browser (Chrome, Firefox, Safari, Edge)
* **Gemini API Key:** Free tier from [Google AI Studio](https://aistudio.google.com/app/apikey)
* **Python 3** (for running local web server)
* **Optional:** Jupyter Notebook (if you want to regenerate charts)

### 1\. Clone the Repository

```bash
git clone https://github.com/jaiswalkanishk07/wellness\_dashboard.git
cd wellness\_dashboard
```

### 2\. Set Up Gemini API Key

Create `dashboard/config.js` with your API key:

```javascript
// dashboard/config.js (NEVER commit this file)
const API\_KEY = "your-gemini-api-key-here";
```

**Note:** This file is gitignored for security. Do not share your key.

### 3\. Start a Local Web Server

Navigate to the dashboard directory and run a simple HTTP server:

```bash
cd dashboard
python -m http.server 8080
```

If you're on Python 2 (not recommended), use:

```bash
python -m SimpleHTTPServer 8080
```

### 4\. Open the Dashboard

Open your browser and go to:

```
http://localhost:8080/index.html
```

You should see:

* Emily's profile header
* Three metric tiles (steps, sleep, stress)
* Three trend charts (steps, sleep, stress)
* Three personalized coaching messages
* A "Wellness Coach" chat interface at the bottom

\---

## Data Sourcing \& Methodology

### Where the Data Comes From

* **Source:** Real Kaggle fitness datasets (fitbit\_fitness\_tracker\_data.zip, sleep\_health\_lifestyle.zip)
* **Processing:** Python + Jupyter Notebook (emily\_data\_charts.ipynb) filtered and cleaned the raw data
* **Sample User:** "Emily Park" was created by filtering for a realistic 7-day span with:

  * Office worker activity pattern (weekday vs. weekend contrast)
  * One bad-sleep night (Tuesday: 5.8 hrs, stress spike to 72)
  * One peak wellness day (Saturday: 10,234 steps, 8.5 hrs sleep, stress 35)
  * Authentic patterns (sleep correlates with next-day activity)

### Why Real Data Over Generated Data?

* ✅ Real datasets have authentic patterns that synthetic data misses
* ✅ Patterns like "good sleep → more activity next day" are naturally present
* ✅ Product insights come from real messiness, not perfection
* ✅ More defensible for Samsung review and MS/PhD applications

### Health Benchmarks (Verified)

All recommendations are from official, peer-reviewed sources:

|Metric|Recommendation|Primary Source(s)|
|-|-|-|
|**Daily Steps**|7,000–9,000+ steps (NO universal 10K)|CDC, WHO, peer-reviewed research|
|**Sleep**|7–9 hours/night (adults 18–64)|National Sleep Foundation, American Academy of Sleep Medicine|
|**Weekly Activity**|≥150 min moderate or ≥75 min vigorous|WHO Physical Activity Guidelines|
|**Resting Heart Rate**|60–100 bpm (varies by fitness)|ACC/AHA, Garmin/Fitbit validation studies|

See `docs/wellness\_benchmarks.md` for full details and sources.

\---

## Key Project Insights

### Sleep → Activity Correlation

When Emily slept ≥7 hours, the next day she consistently logged 8,000+ steps. When sleep dropped below 6 hours (Tuesday), activity and mood suffered. This real pattern demonstrates the value of sleep consistency.

### Stress Recovery Arc

* **Tuesday (Worst):** 72 stress score, 5.8h sleep, high HR (64.2 bpm)
* **Wednesday–Friday:** Steady recovery
* **Saturday (Best):** 35 stress score, 8.5h sleep, lowest HR (58.9 bpm)

A 37-point stress swing shows how manageable stress becomes with sleep \& activity.

### The 5-Day Improvement Streak (Tue→Sat)

Emily showed measurable improvement across **all three key metrics** in just five days:

* **Steps:** 7,156 → 10,234 (+43%)
* **Sleep:** 5.8h → 8.5h (+47%)
* **Stress:** 72 → 35 (−51%)

This consistency signals self-awareness and discipline—exactly the kind of pattern a wellness coach should celebrate.

\---

## Responsible AI \& Fact-Checking

This project demonstrates **responsible GenAI use** (Samsung Module Day 4):

1. **Verification First**

   * All health claims checked against CDC, WHO, NIH official guidelines
   * Rejected generic GenAI benchmark claims (e.g., "10,000 steps for all adults")
   * Verified actual step recommendation: 7,000–9,000+ (age \& lifestyle dependent)
2. **Data-Grounded Coaching**

   * Each coaching message ties to a specific metric or pattern from Emily's week
   * Rejected generic templates ("great job staying active!")
   * Rewrote to reference real numbers and real insights
3. **Hallucination Prevention**

   * Gemini Coach prompt includes explicit guardrails to reject untracked metrics
   * Coached to answer "I don't have that data" rather than guess
4. **Transparency**

   * All benchmarks cite sources on the dashboard
   * Coaching messages include "Based on" attribution to specific data points

\---

## Current Status \& Contributing

### What's Complete ✅

* ✅ HTML/CSS/JavaScript dashboard UI
* ✅ Emily's 7-day real dataset (emily\_data.json)
* ✅ Three personalized coaching messages
* ✅ Wellness benchmarks documentation
* ✅ Trend chart assets (PNG from Jupyter)
* ✅ Gemini API integration (live coach chat)
* ✅ Data contract (JSON schema)

### Known Limitations ⚠️

* Currently supports single user (Emily Park) — multi-user backend not yet built
* Charts are static PNG assets — not interactive/responsive to data changes
* Client-side API key visible in browser (suitable for prototyping only, not production)
* No persistent data storage (refresh loses any coach chat history)

### How to Contribute

1. **Fork** the repository
2. **Create a feature branch:** `git checkout -b feature/your-feature`
3. **Commit changes:** `git commit -m "Add: description of changes"`
4. **Push:** `git push origin feature/your-feature`
5. **Open a Pull Request** with a clear description of what you changed and why

**Contribution ideas:**

* Make trend charts interactive (Plotly.js, Chart.js)
* Add more user samples beyond Emily
* Build a Python/Flask backend for multi-user support
* Improve mobile responsiveness
* Add export (PDF weekly reports)
* Implement persistent chat history

\---

## Documentation

* **`README.md`** — This file; project overview \& setup
* **`docs/wellness\_benchmarks.md`** — Health standards with sources (CDC, WHO, NSF, AASM)
* **`presentation/coaching\_messages.md`** — Coaching copy \& insights
* **`data/processed/emily\_wellness\_final.md`** — Data summary with patterns
* **`charts/emily\_data\_charts.ipynb`** — Jupyter notebook with EDA \& chart generation code

\---

## Contact \& Attribution

**Project Repository:**  
[github.com/jaiswalkanishk07/wellness\_dashboard](https://github.com/jaiswalkanishk07/wellness_dashboard)

**Built as Part of:**  
Samsung GenAI Module |Mini Project (PJ2)  
July 2024

**Team:**

Short presentation version:



1)Rithika R — Data \& Research Lead



Researched wearable health-tracking formats

Prepared Emily's weekly wellness dataset

Performed initial EDA and extracted insights



2\)Kanishk Jaiswal — Metrics \& Visualization Lead



Calculated weekly health metrics

Created data visualizations and trend charts



3\)Aryaman Narain Pandey — Benchmarks \& Coaching Lead



Researched wellness benchmarks

Developed personalized AI coaching messages



4\)Mayank Singh — Dashboard Developer



Built the interactive wellness dashboard

Integrated charts and health summaries into UI**Data Sources:**

* Kaggle Fitness Tracker Datasets
* CDC Physical Activity Guidelines
* WHO Health Recommendations
* National Sleep Foundation
* American Academy of Sleep Medicine

\---

## License

This project is provided as-is for educational and prototyping purposes.  
See repository for full license details.

\---

**Last Updated:** July 16, 2024  
**Status:** Working Prototype | Samsung GenAI Module Complete

