# ZenStats — System Architecture

## Overview

ZenStats is a **data-driven web application** that visualizes weekly wellness metrics and delivers AI-powered coaching. The architecture consists of three main layers: **Data**, **Visualization**, and **AI**.

---

## System Architecture Diagram

```
┌──────────────────────────────────────────────────────────────────┐
│                     CLIENT LAYER (Browser)                       │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐     │
│  │ index.html (Single-Page Application)                    │     │
│  │ • Renders health metrics (steps, sleep, stress)         │     │
│  │ • Displays 3 trend charts (PNG images)                  │     │
│  │ • Shows 3 personalized coaching messages                │     │
│  │ • Interactive Wellness Coach chat interface             │     │
│  │ • Uses Inter font (Samsung-style UI)                    │     │
│  └──────────────────┬──────────────────────────────────────┘     │
│                     │                                             │
│                     ▼ (fetch)                                     │
│  ┌─────────────────────────────────────────────────────────┐     │
│  │ emily_data.json (Data Source)                           │     │
│  │ • User profile (Emily Park, age 29)                     │     │
│  │ • 7 daily records (steps, sleep, HR, stress, active)    │     │
│  │ • Weekly summary metrics                                │     │
│  │ • Health benchmarks (CDC, WHO verified)                 │     │
│  │ • 3 personalized coaching messages                      │     │
│  └──────────────────┬──────────────────────────────────────┘     │
│                     │                                             │
│                     ▼ (fetch)                                     │
│  ┌─────────────────────────────────────────────────────────┐     │
│  │ Trend Charts (PNG assets)                               │     │
│  │ • emily_daily_steps.png (line chart)                    │     │
│  │ • emily_daily_sleep.png (bar chart)                     │     │
│  │ • emily_stress_trend.png (line chart)                   │     │
│  └─────────────────────────────────────────────────────────┘     │
│                     │                                             │
│                     ▼ (POST request)                              │
│  ┌─────────────────────────────────────────────────────────┐     │
│  │ Gemini API (AI Coach)                                   │     │
│  │ • User query: "Why was stress high on Tuesday?"         │     │
│  │ • Prompt includes Emily's actual data                   │     │
│  │ • Grounding prevents hallucination                      │     │
│  │ • API Key: stored in config.js (gitignored)             │     │
│  └──────────────────┬──────────────────────────────────────┘     │
│                     │                                             │
│                     ▼ (JSON response)                             │
│  ┌─────────────────────────────────────────────────────────┐     │
│  │ AI Coach Response                                       │     │
│  │ "Tuesday's 5.8 hours of sleep + 72 stress..."          │     │
│  └─────────────────────────────────────────────────────────┘     │
└──────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────┐
│                   PROCESSING LAYER (Backend)                     │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐     │
│  │ Python + Jupyter Notebook (Data Pipeline)               │     │
│  │ • emily_data_charts.ipynb                               │     │
│  │ • Input: Raw Kaggle datasets (Fitbit, Sleep Health)     │     │
│  │ • Processing:                                           │     │
│  │   - Data cleaning & filtering                           │     │
│  │   - Weekly metric aggregation                           │     │
│  │   - Chart generation (Matplotlib)                       │     │
│  │ • Output: PNG assets + processed JSON                   │     │
│  └──────────────────┬──────────────────────────────────────┘     │
│                     │                                             │
│                     ▼                                             │
│  ┌─────────────────────────────────────────────────────────┐     │
│  │ Data Validation & Benchmarking                          │     │
│  │ • Verify Emily's metrics against CDC/WHO/NSF standards  │     │
│  │ • Calculate % progress toward recommendations           │     │
│  │ • Generate insights (best/worst days, correlations)     │     │
│  │ • Document sources for transparency                     │     │
│  └─────────────────────────────────────────────────────────┘     │
└──────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────┐
│                    DATA LAYER (Storage)                          │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐     │
│  │ Raw Data Sources                                        │     │
│  │ • data/raw/fitbit_fitness_tracker_data.zip              │     │
│  │ • data/raw/sleep_health_lifestyle.zip                   │     │
│  │ (Kaggle datasets: ~48 MB)                               │     │
│  └──────────────────┬──────────────────────────────────────┘     │
│                     │                                             │
│                     ▼ (clean + filter)                            │
│  ┌─────────────────────────────────────────────────────────┐     │
│  │ Processed Data                                          │     │
│  │ • data/processed/emily_data_REAL.json (unprocessed)     │     │
│  │ • data/processed/emily_wellness_final.json (final)      │     │
│  │ • data/processed/emily_wellness_final.md (summary)      │     │
│  └──────────────────┬──────────────────────────────────────┘     │
│                     │                                             │
│                     ▼ (load for dashboard)                        │
│  ┌─────────────────────────────────────────────────────────┐     │
│  │ Documentation & References                              │     │
│  │ • docs/wellness_benchmarks.md (health standards)         │     │
│  │ • presentation/coaching_messages.md (coaching copy)      │     │
│  └─────────────────────────────────────────────────────────┘     │
└──────────────────────────────────────────────────────────────────┘
```

---

## Component Breakdown

### 1. **Frontend (Client Layer)**

**Technology:** HTML5, CSS3, JavaScript (Vanilla)

**File:** `dashboard/index.html` (Single-Page Application)

**Features:**
- Responsive layout (desktop & tablet optimized)
- Samsung One UI design system (teal, indigo, coral accent colors)
- Inter font for typography
- CSS Grid & Flexbox for layout
- Embedded styles (no external CSS file needed)

**Key Sections:**

| Section | Content | Source |
|---------|---------|--------|
| Header | Emily Park profile, week overview | emily_data.json |
| Metrics Tiles | Steps, Sleep, Stress with status | emily_data.json |
| Charts | 3 trend visualizations | PNG assets + CSS |
| Coaching Messages | Personalized insights | emily_data.json |
| AI Coach | Chat interface | Gemini API (real-time) |

**Data Loading:**
```javascript
fetch('emily_data.json')
  .then(res => res.json())
  .then(data => {
    // Render metrics, charts, coaching
    // Bind Gemini API for AI coach
  })
```

---

### 2. **Data Layer (Processing)**

**Technology:** Python, Jupyter Notebook, Matplotlib

**File:** `charts/emily_data_charts.ipynb`

**Input:**
- Raw Kaggle datasets (Fitbit, Sleep Health ZIP files)

**Processing Steps:**
1. Load & explore raw data
2. Filter for 7-day sample (Emily Park, July 8–14)
3. Validate patterns (weekday/weekend, one low-sleep night, one peak day)
4. Calculate weekly metrics (avg steps, sleep, HR, stress, active minutes)
5. Generate 3 matplotlib charts

**Output:**
- `emily_data.json` (dashboard data source)
- 3 PNG chart assets (steps, sleep, stress)
- Processed data files (processed/)

**Key Metrics Calculated:**

```python
# Weekly Summary
avg_steps = sum(daily_steps) / 7 = 8,035.1
avg_sleep = sum(daily_sleep) / 7 = 7.16 hours
avg_resting_hr = sum(daily_hr) / 7 = 61.83 bpm
total_active_minutes = sum(daily_active) = 245 min
highest_stress_day = max(daily_stress) = Tuesday (72)
```

---

### 3. **Benchmarking & Verification Layer**

**File:** `docs/wellness_benchmarks.md`

**Verified Standards:**

| Metric | Recommendation | Source |
|--------|---|---|
| Daily Steps | 7,000–9,000+ | CDC, WHO research |
| Sleep | 7–9 hours | National Sleep Foundation, AASM |
| Weekly Activity | ≥150 min moderate | WHO Physical Activity Guidelines |
| Resting HR | 60–100 bpm | ACC/AHA, Fitbit validation |

**Why Benchmarking Matters:**
- Prevents hallucination (Day 4 Responsible AI)
- Grounds coaching in evidence
- Transparent to users (sources cited)

---

### 4. **AI Integration Layer (Gemini API)**

**Technology:** Google Gemini 2.5 Flash API

**Endpoint:**
```
https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent
```

**Request Format:**
```javascript
const response = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{
        parts: [{
          text: `You are a wellness coach. Emily's data: [actual metrics]. User asks: "${userQuery}". Answer based only on her data.`
        }]
      }],
      safetySettings: [...]
    })
  }
);
```

**Grounding Strategy:**
- **System Prompt:** "Use ONLY Emily's real weekly data. Reject questions on untracked metrics (weight, blood pressure)."
- **Data Context:** All 7 days + benchmarks included in prompt
- **Response:** Natural language answer tied to specific metrics

**Example:**
```
User: "Why was my stress so high on Tuesday?"
Gemini Response: "Tuesday, you had only 5.8 hours of sleep and your stress spiked to 72. 
When you sleep less than 7 hours, stress levels typically increase due to reduced recovery time. 
By Friday, you recovered with 8.2 hours and stress dropped to 38."
```

**Security:**
- API Key stored in `dashboard/config.js` (gitignored)
- For production: route calls through a backend proxy
- Client-side keys are visible in browser (not suitable for production)

---

## Data Flow Example

### Scenario: User asks "How can I improve my sleep?"

```
1. User types question in chat
   └─> "How can I improve my sleep?"

2. JavaScript event listener captures input
   └─> Validates question, shows loading state

3. Fetch request to Gemini API
   └─> Includes Emily's data: avg 7.16h, Tue crash (5.8h), benchmarks (7–9h)

4. Gemini processes with grounding
   └─> System: "Use only Emily's data"
   └─> Data: "Emily slept 5.8h on Tue (stress 72), recovered by Sat (8.5h, stress 35)"
   └─> User query: "How can I improve sleep?"

5. API returns response
   └─> "You had a tough Tuesday night with only 5.8 hours. 
         Notice that by Friday–Saturday, when you got 8.2–8.5 hours, 
         your stress dropped significantly. Try a consistent bedtime routine..."

6. Response rendered in chat
   └─> Displays with timestamp, attribution to "Wellness Coach"

7. Chat history saved in memory (until refresh)
```

---

## File Organization

```
wellness_dashboard/
├── dashboard/
│   ├── index.html                    ← SPA (all UI + styling)
│   ├── emily_data.json               ← JSON data contract
│   ├── config.js                     ← API key (gitignored)
│   └── assets/
│       ├── emily_daily_steps.png     ← Matplotlib chart
│       ├── emily_daily_sleep.png     ← Matplotlib chart
│       └── emily_stress_trend.png    ← Matplotlib chart
│
├── charts/
│   └── emily_data_charts.ipynb       ← Data pipeline
│
├── data/
│   ├── raw/                          ← Source Kaggle datasets
│   └── processed/                    ← Cleaned data
│
├── docs/
│   └── wellness_benchmarks.md        ← Health standards + sources
│
├── presentation/
│   └── coaching_messages.md          ← Coaching copy
│
└── README.md                         ← Project guide
```

---

## Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | HTML5 | Semantic markup |
| | CSS3 | Responsive styling |
| | JavaScript (ES6+) | Interactivity & API calls |
| **Visualization** | Matplotlib (Python) | Chart generation |
| | PNG | Static chart assets |
| **Data** | JSON | Schema for team collaboration |
| | CSV (raw) | Source format from Kaggle |
| **AI** | Gemini API 2.5 Flash | Wellness coach chatbot |
| **Fonts** | Inter (Google Fonts) | Modern, readable typography |
| **Design System** | Samsung One UI | Color palette & components |
| **Version Control** | Git/GitHub | Team collaboration |
| **Development** | Jupyter Notebook | Data exploration |
| | Python 3 | Data processing |

---

## Design Decisions

### 1. **Why Static PNG Charts Instead of Interactive?**
- ✅ Simpler deployment (no external library dependencies)
- ✅ Faster initial load time
- ✅ Full control over appearance via Matplotlib
- ⚠️ Not responsive to new data without regenerating
- **Future:** Switch to Plotly.js or Chart.js for interactivity

### 2. **Why Client-Side Gemini API?**
- ✅ No backend needed (easier for prototype)
- ✅ Real-time coaching responses
- ✅ Works without deployment complexity
- ⚠️ API key visible in browser (not production-safe)
- **Production:** Proxy through secure backend

### 3. **Why JSON Data Contract?**
- ✅ Strict schema prevents breakage
- ✅ Allows team to work independently
- ✅ Clear communication between components
- ✅ Easy to test & validate

### 4. **Why Matplotlib Over Plotly?**
- ✅ Python-native, easy for data scientists
- ✅ PNG output is lightweight
- ✅ No client-side JavaScript needed
- ⚠️ Charts aren't interactive
- **Tradeoff:** Simplicity vs. interactivity

---

## Performance Considerations

### Load Time
```
Initial: HTML loads (inline CSS) → ~50 KB
         emily_data.json → ~4 KB
         3 PNGs → ~150 KB
         Total: ~200 KB (fast)
AI Coach: Gemini API call → 1–3 seconds (network dependent)
```

### Optimizations Made
- ✅ Embedded CSS (no extra HTTP requests)
- ✅ PNG compression for charts
- ✅ Async data loading (fetch)
- ✅ Lazy font loading (Google Fonts)

### Future Optimizations
- [ ] Code splitting for large dashboards
- [ ] Service workers for offline support
- [ ] Chart caching / pre-rendering
- [ ] Progressive image loading

---

## Security & Privacy

### Current State (Development)
- ⚠️ API key in browser (visible in DevTools)
- ✅ API key not in Git (config.js gitignored)
- ✅ No user authentication (single-user prototype)
- ✅ No sensitive data stored

### Production Recommendations
- [ ] Move Gemini API calls to backend
- [ ] Use environment variables for API key
- [ ] Add authentication (Google Sign-In, Auth0)
- [ ] Encrypt data at rest & in transit
- [ ] Rate limiting on API calls
- [ ] HTTPS only (no HTTP)

---

## Extensibility & Future Enhancements

### Phase 2: Multi-User Support
```
Current: Single user (Emily)
Future:  User login → Individual dashboard
         Data: CSV file per user OR database
         Architecture: Add Node.js/Flask backend
```

### Phase 3: Wearable Integration
```
Current: Manual JSON data
Future:  Fitbit API → Real-time sync
         Apple HealthKit → iOS integration
         Google Fit → Android support
```

### Phase 4: Advanced Analytics
```
Current: Week view
Future:  Month/year trends
         Predictive insights (ML model)
         Comparative analytics (friends)
         Export reports (PDF)
```

---

## Summary

ZenStats is built on a **three-layer architecture**:

1. **Frontend:** Simple, responsive HTML/CSS dashboard
2. **Data:** Real Kaggle datasets processed via Python + Jupyter
3. **AI:** Gemini API for grounded, data-aware coaching

The system is **modular** (each component can be replaced) and **documented** (JSON schema ensures team coordination). It's a working prototype suitable for evaluation, with a clear path to production.
