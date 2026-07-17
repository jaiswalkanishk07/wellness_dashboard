# ZenStats — Next-Gen AI Wellness Dashboard

> *Transform fitness tracker data into personalized health insights with interactive coaching, real-time metrics, and AI-powered recommendations.*

A **prototype wellness dashboard** built for office workers and moderately active individuals who want clarity on weekly health patterns without data overload. Originally built with vanilla HTML/JS, the project is now **completely rebuilt** using a modern React, Next.js, and Tailwind CSS stack!

---

## Key Features

* **Interactive Trend Charts** — Visual analysis of daily patterns (steps, sleep, stress) with dynamic tooltips and responsive layouts powered by Recharts (replacing old static PNGs).
* **Wellness DNA & Fingerprint** — A custom multi-axis radar chart and Day Flow Timeline bubbles that give you a 5-dimensional overview of your health profile.
* **Weekly Health Summary** — Aggregate metrics for steps, sleep, heart rate, stress, and active minutes with color-coded status indicators.
* **Personalized AI Coaching Messages** — Three data-grounded coaching tips specific to the user's weekly performance, generated instantly using Groq.
* **Live Wellness Coach Chat** — Real-time AI chat powered by `llama-3.3-70b-versatile` (via Groq) for natural, data-grounded responses to user questions about their health.
* **Animated Page Transitions** — A custom-built, anatomically articulated SVG running loader transition between the landing page and the dashboard.
* **Dark/Light Mode** — Seamless theme toggling using `next-themes`.

---

## Technologies Used

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | [Next.js 16 (App Router)](https://nextjs.org) | Core application architecture, server-side rendering, and API routes |
| **UI Library** | [React 19](https://react.dev/) | Component-based interactive UI |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) & Vanilla CSS | Utility-first styling and custom keyframe animations |
| **Data Visualization**| [Recharts](https://recharts.org/) & Custom SVG | Dynamic, interactive charts (Bar, Area, Radar) replacing static images |
| **AI Integration** | [Groq SDK](https://groq.com/) (`llama-3.3-70b-versatile`) | Ultra-fast personalized coaching message generation & wellness coach chatbot |
| **Language** | [TypeScript](https://www.typescriptlang.org/) | Type-safe code throughout the application |
| **Icons & Typography**| Lucide React, `next/font` (Outfit) | Clean, modern iconography and typography |

---

## Project Structure

```
wellness_dashboard/
├── dashboard-next/                        # Next.js Application Root (Current App)
│   ├── app/                               # App Router (Pages, Layouts, API Routes)
│   │   ├── api/                           # Groq API endpoints (chat, coaching)
│   │   ├── dashboard/                     # Main dashboard page
│   │   └── page.tsx                       # Landing page with animated transition
│   ├── components/                        # Reusable React Components
│   │   ├── charts/                        # Recharts (Sleep, Stress, Steps, Radar)
│   │   ├── dashboard/                     # Stat cards, Coaching section, Chat UI
│   │   └── running-loader.tsx             # Custom CSS-animated skeleton loader
│   ├── lib/                               # Utilities, Data, and Prompts
│   │   ├── data.ts                        # Static user dataset (Emily Park)
│   │   ├── gemini-prompt.ts               # Groq System Prompts and Guardrails
│   │   └── wellness-score.ts              # Wellness DNA normalization logic
│   └── public/                            # Static assets
└── README.md                              # Project documentation
```

---

## Emily Park — Sample User Data

**Profile:** 29-year-old moderately active office worker | Week of July 8–14, 2024

| Day | Steps | Sleep (h) | Resting HR (bpm) | Stress (0–100) | Active Min |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Monday** | 6,234 | 6.2 | 62.5 | 55 | 28 |
| **Tuesday** | 7,156 | 5.8 | 64.2 | **72** | 32 |
| **Wednesday**| 6,890 | 7.1 | 63.1 | 48 | 30 |
| **Thursday** | 8,342 | 7.3 | 61.8 | 42 | 36 |
| **Friday** | 9,567 | 8.2 | 60.2 | 38 | 41 |
| **Saturday** | **10,234** | **8.5** | **58.9** | **35** | 44 |
| **Sunday** | 7,823 | 7.0 | 62.1 | 52 | 34 |

---

## AI Integration (Groq & Llama 3)

### Live Wellness Coach
The dashboard includes an interactive **Wellness Coach** powered by the **Groq API** running `llama-3.3-70b-versatile`:
* **Purpose:** Users can ask natural language questions about their health data.
* **Grounding:** The LLM is strictly prompted to respond using **only Emily's actual weekly data**. It rejects questions on untracked metrics (weight, blood pressure) to prevent hallucination.
* **API Route:** API calls are securely handled server-side via Next.js Route Handlers (`/api/chat` and `/api/coaching`), hiding the API key from the client.

### Responsible AI Guardrails
1. **Zero Hallucination:** The model is instructed to never invent data.
2. **Strict Medical Guardrail:** No diagnosis, prescription, or medical/dietary advice.
3. **Unbiased:** Makes no assumptions regarding age, gender, or unstated lifestyle habits.

---

## Setup & Local Execution

### Prerequisites
* **Node.js** (v18+ recommended)
* **Groq API Key:** Available from the [Groq Console](https://console.groq.com/)

### 1. Clone the Repository
```bash
git clone https://github.com/jaiswalkanishk07/wellness_dashboard.git
cd wellness_dashboard/dashboard-next
```

### 2. Set Up Environment Variables
Create a `.env.local` file in the `dashboard-next` directory:
```env
# dashboard-next/.env.local
GROQ_API_KEY="your_groq_api_key_here"
```
*(Note: `.env.local` is gitignored. Never commit your API key.)*

### 3. Install Dependencies & Run
```bash
npm install
npm run dev
```

### 4. Open the Dashboard
Open your browser and navigate to `http://localhost:3000`. You will be greeted by the landing page and can smoothly transition into the live dashboard.

---

## Data Sourcing & Methodology

* **Source:** Real Kaggle fitness datasets.
* **Why Real Data?** Authentic datasets contain genuine patterns (e.g., poor sleep correlating directly with lower activity and higher stress the next day) that synthetic data often misses.
* **Health Benchmarks:**
  * **Daily Steps:** 7,000–9,000+ steps (CDC, WHO)
  * **Sleep:** 7–9 hours/night (National Sleep Foundation)
  * **Weekly Activity:** ≥150 min moderate (WHO)

---

## Team & Attribution

**Project Repository:**  
[github.com/jaiswalkanishk07/wellness_dashboard](https://github.com/jaiswalkanishk07/wellness_dashboard)

*Originally built as part of the Samsung GenAI Module Mini Project (July 2024). Modernized into a full Next.js/React web application in 2026.*

**Original Team:**
* **Rithika R** — Data & Research Lead
* **Kanishk Jaiswal** — Metrics & Visualization Lead
* **Aryaman Narain Pandey** — Benchmarks & Coaching Lead
* **Mayank Singh** — Dashboard Developer

---

**License:** This project is provided as-is for educational and prototyping purposes.
