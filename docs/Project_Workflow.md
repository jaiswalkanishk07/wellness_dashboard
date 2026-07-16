# ZenStats — Project Workflow

## Overview

The ZenStats wellness dashboard transforms raw fitness tracker data into personalized health insights with interactive visualizations and AI-powered coaching.

---

## Data Flow

```
┌─────────────────────────────────────────────────────────────┐
│                      INPUT: Raw Fitness Data               │
│              (Kaggle Datasets: Fitbit, Sleep Health)        │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                   STEP 1: Data Cleaning                     │
│  Person A: Source & validate 7-day sample for Emily Park    │
│  - Filter for office worker pattern                         │
│  - Ensure weekday vs weekend contrast                       │
│  - Validate one bad-sleep night + one high-stress day      │
└──────────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│          STEP 2: Data Analysis & EDA (Exploratory)         │
│       Person A: Analyze patterns in cleaned dataset         │
│  - Identify best & worst stress days                        │
│  - Discover sleep ↔ activity correlations                   │
│  - Extract weekly insights ("proud of" moment)              │
│  Output: insights.json, patterns documented                 │
└──────────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│       STEP 3: Metrics Calculation (Aggregation)             │
│        Person B: Compute weekly summary statistics          │
│  - Average steps/day → 8,035                                │
│  - Average sleep duration → 7.16 hours                      │
│  - Average resting heart rate → 61.83 bpm                   │
│  - Total active minutes → 245 min                           │
│  - Highest stress day → Tuesday                             │
│  Output: emily_data.json (weekly_summary section)           │
└──────────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│        STEP 4: Data Visualization (Matplotlib)              │
│           Person B: Generate trend charts                   │
│  - Daily Steps (line chart): Mon 6,234 → Sat 10,234         │
│  - Daily Sleep (bar chart): Tue 5.8h (low) → Sat 8.5h (high)│
│  - Stress Trend (line chart): Tue 72 → Sat 35              │
│  Output: PNG chart assets (dashboard/assets/)               │
└──────────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│    STEP 5: Benchmark Research & Verification                │
│        Person C: Research health standards                  │
│  - WHO & CDC step recommendations: 7,000–9,000+             │
│  - NSF sleep guidelines: 7–9 hours for adults               │
│  - Verify Emily's metrics against benchmarks                │
│  Output: wellness_benchmarks.md (with sources)              │
└──────────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│   STEP 6: Personalized Coaching Message Generation          │
│          Person C: Write data-grounded coaching             │
│  - Message 1: Reference Saturday's peak (10,234 steps)      │
│  - Message 2: Reference Tuesday's sleep crash (5.8h, 72 stress)
│  - Message 3: Reference progress (7h+ sleep on 4 nights)    │
│  NOT generic advice, but tied to actual metrics             │
│  Output: coaching_messages.md, emily_data.json section      │
└──────────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│        STEP 7: Dashboard Development (HTML/CSS/JS)          │
│          Person D: Build interactive dashboard UI           │
│  Input files loaded:                                        │
│  - emily_data.json (all metrics & coaching)                 │
│  - dashboard/assets/*.png (charts)                          │
│  - Dashboard renders:                                       │
│    • Header (Emily Park, week overview)                     │
│    • 3 metric tiles (steps, sleep, stress)                  │
│    • 3 trend charts (PNG images)                            │
│    • 3 personalized coaching messages                       │
│    • Wellness Coach chat interface (bottom)                 │
│  Output: index.html (fully functional SPA)                  │
└──────────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│       STEP 8: AI Integration (Gemini API)                   │
│        Person D: Connect live wellness coach chat           │
│  - User asks question (e.g., "Why was stress high Tue?")   │
│  - JavaScript sends query + Emily's data to Gemini API     │
│  - Gemini responds grounded in real metrics                 │
│  - Response displayed in chat (real-time)                   │
│  Security: API key in gitignored config.js                  │
└──────────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│         OUTPUT: Live Wellness Dashboard                     │
│              http://localhost:8080/index.html               │
│  - Interactive health summary                               │
│  - Data-backed insights                                     │
│  - AI-powered coaching                                      │
└─────────────────────────────────────────────────────────────┘
```

---

## Team Roles & Responsibilities

| Person | Role | Steps Owned | Deliverables |
|--------|------|-------------|--------------|
| **Person A** | Data & Research Lead | 2, 3, 4 | Emily's dataset, EDA insights, patterns |
| **Person B** | Metrics & Visualization | 5, 6 | Weekly stats, matplotlib charts |
| **Person C** | Benchmarks & Coaching | 7, 8 | Wellness benchmarks, 3 coaching messages |
| **Person D** | Dashboard Developer | 9 | HTML/CSS dashboard, Gemini integration |

---

## Development Workflow

### Phase 1: Data Preparation (Days 1–2)
- **Person A:** Source Kaggle datasets, clean Emily's 7-day data, validate patterns
- **Deliverable:** `data/processed/emily_data_REAL.json`

### Phase 2: Analysis & Visualization (Days 2–3)
- **Person B:** Calculate metrics, generate 3 matplotlib charts
- **Deliverable:** Weekly stats + 3 PNG assets

### Phase 3: Research & Coaching (Days 3–4)
- **Person C:** Research benchmarks, write 3 personalized coaching messages
- **Deliverable:** `docs/wellness_benchmarks.md`, `presentation/coaching_messages.md`

### Phase 4: Dashboard & AI Integration (Days 4–5)
- **Person D:** Build HTML/CSS dashboard, integrate Gemini API
- **Deliverable:** `dashboard/index.html` (fully functional)

### Phase 5: Documentation & Polish (Days 5–6)
- **All:** Finalize README, improve code quality, ensure security (API keys gitignored)
- **Deliverable:** Complete, production-ready prototype

---

## Data Contract (JSON Schema)

All components communicate via a strict JSON contract:

**File:** `dashboard/emily_data.json`

```json
{
  "user": {
    "name": "Emily Park",
    "age": 29,
    "week_of": "2024-07-08"
  },
  "daily_data": [
    {
      "date": "2024-07-08",
      "day": "Monday",
      "steps": 6234,
      "sleep_hours": 6.2,
      "resting_heart_rate": 62.5,
      "stress_score": 55,
      "active_minutes": 28
    }
    // ... 6 more days
  ],
  "weekly_summary": {
    "avg_steps": 8035.1,
    "avg_sleep_hours": 7.16,
    "avg_resting_heart_rate": 61.83,
    "total_active_minutes": 245,
    "highest_stress_day": "Tuesday"
  },
  "benchmarks": {
    "recommended_steps": "7000-9000+",
    "recommended_sleep_hours": "7-9",
    "source": "CDC/WHO/NSF Guidelines"
  },
  "coaching_messages": [
    {
      "message": "Your steps climbed steadily...",
      "based_on": "Saturday's 10,234 steps"
    },
    // ... 2 more messages
  ]
}
```

**Why this contract matters:**
- Each person can work independently without waiting for others
- Dashboard knows exactly what to expect from data
- Changes are tracked and coordinated via JSON schema
- Zero merge conflicts if everyone respects the contract

---

## Testing the Workflow Locally

### 1. Load the Dashboard
```bash
cd dashboard
python -m http.server 8080
```

### 2. Verify Data Loads
Open browser → http://localhost:8080/index.html

You should see:
- ✅ Emily Park's name and week
- ✅ 3 metric tiles with numbers
- ✅ 3 trend charts (PNG images)
- ✅ 3 coaching messages

### 3. Test AI Coach
Type a question in the chat:
- "Why was my stress high on Tuesday?"
- "How can I improve my sleep?"

Gemini API responds with data-grounded answers.

### 4. Check Data Contract
Open `dashboard/emily_data.json` in your editor.
Verify all sections are complete.

---

## Known Limitations & Future Improvements

### Current Scope (PJ2)
- ✅ Single user (Emily Park)
- ✅ One week of data (July 8–14, 2024)
- ✅ Static charts (PNG assets)
- ✅ Client-side API key (browser visible)

### Future Enhancements
- [ ] Multi-user support (user authentication)
- [ ] Monthly trends (rolling data windows)
- [ ] Interactive charts (Plotly.js, Chart.js)
- [ ] Backend API proxy (secure Gemini calls)
- [ ] Wearable sync (Fitbit, Apple Health APIs)
- [ ] Export reports (PDF weekly summaries)
- [ ] Persistent coach chat history

---

## Deployment Checklist

Before presenting to Samsung:

- [ ] All data in `emily_data.json` is accurate
- [ ] All 3 charts display correctly
- [ ] All 3 coaching messages are personalized (not generic)
- [ ] Gemini API key is in `config.js` (gitignored)
- [ ] Dashboard loads without CORS errors
- [ ] AI Coach responds to 2–3 test questions
- [ ] README is complete with setup instructions
- [ ] Benchmarks are sourced and verified (CDC, WHO, NSF)
- [ ] No API keys are committed to Git

---

## Summary

The ZenStats workflow is a **data-driven pipeline** where:

1. **Raw data** flows through cleaning & analysis
2. **Metrics** are computed and benchmarked
3. **Insights** are synthesized into coaching messages
4. **Dashboard** visualizes everything in one place
5. **AI** answers user questions grounded in real data

Each team member owns one phase. Communication happens via the JSON contract and documented benchmarks. The result is a cohesive, evidence-based wellness tool.
