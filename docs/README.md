# PJ2 — Wellness Dashboard (Samsung Health context)

Final Mini Project for a GenAI Module (Chapters 1–4: Generative AI fundamentals, prompt engineering, foundation models/platforms, AI ethics & reliability). This README is a full-context handoff document — read it in place of re-deriving the project from scratch.

---

## 1. Project Brief

**Scenario:** Prototype a Samsung Health feature — a weekly wellness dashboard turning raw fitness-tracker data into a friendly summary with coaching advice, for one sample user (Emily Park, 29, moderately active office worker).

**Outcome:** Interactive dashboard — 1 week of health metrics, 3 charts, personalized coaching messages.

**Official 5-stage workflow (per brief, applies to all project topics):**
1. Introduction and project definition
2. Data engineering and analysis
3. AI solution design
4. Prototype implementation (output development)
5. Short presentation + instructor feedback

**Evaluation:** Mini Project 80% + Presentation 20%. Ungraded standalone component of the course; 90% attendance required; no separate certificate.

**Tools (per brief):** Google Gemini (primary), Jupyter Notebook + Anaconda (environment), optional fallback ChatGPT/Claude (text) or Stable Diffusion (image).

---

## 2. Team & Role Split

| Role | Person | Owns |
|---|---|---|
| Data & Research Lead | A | Steps 2, 3, 4 |
| Metrics & Visualization | B | Steps 5, 6 |
| Benchmarks & Coaching Copy | C | Steps 7, 8 |
| Dashboard Developer | D | Step 9 |
| All | — | Step 1 (setup), Step 10 (presentation) |

**Dependency chain:** A's dataset → B's stats/charts → C's coaching messages (needs B's stats) → D's dashboard (needs B's charts + C's messages). C's benchmark research (Step 7) has no data dependency and can run anytime. This was de-risked with a **contract-first approach**: a locked JSON schema (below) that everyone builds against using mock data before real data lands, so no one is blocked waiting on another's output.

---

## 3. Data Schema (Locked Contract)

```json
{
  "user": { "name": "", "age": 0, "week_of": "" },
  "daily_data": [
    { "date": "", "day": "", "steps": 0, "sleep_hours": 0, "resting_heart_rate": 0, "stress_score": 0, "active_minutes": 0 }
  ],
  "weekly_summary": {
    "avg_steps": 0, "avg_sleep_hours": 0, "avg_resting_heart_rate": 0,
    "total_active_minutes": 0, "highest_stress_day": ""
  },
  "benchmarks": { "recommended_steps": 0, "recommended_sleep_hours": 0, "source": "" },
  "coaching_messages": [ { "message": "", "based_on": "" } ]
}
```

Ownership: A writes `daily_data`. B writes `weekly_summary` + charts. C writes `benchmarks` + `coaching_messages`. D consumes the whole schema for the dashboard. **Schema is locked — no field renames/additions without a group decision.**

---

## 4. Verified Dataset — Emily Park, July 8–14, 2024

| Date | Day | Steps | Sleep (h) | Resting HR (bpm) | Stress (0–100) | Active Min |
|---|---|---|---|---|---|---|
| 2024-07-08 | Monday | 6,234 | 6.2 | 62.5 | 55 | 28 |
| 2024-07-09 | Tuesday | 7,156 | 5.8 | 64.2 | 72 | 32 |
| 2024-07-10 | Wednesday | 6,890 | 7.1 | 63.1 | 48 | 30 |
| 2024-07-11 | Thursday | 8,342 | 7.3 | 61.8 | 42 | 36 |
| 2024-07-12 | Friday | 9,567 | 8.2 | 60.2 | 38 | 41 |
| 2024-07-13 | Saturday | 10,234 | 8.5 | 58.9 | 35 | 44 |
| 2024-07-14 | Sunday | 7,823 | 7.0 | 62.1 | 52 | 34 |

**Weekly summary (computed directly from the rows above, not from A's original narrative — see §6 corrections):**

| Metric | Value |
|---|---|
| Avg steps/day | 8,035.1 |
| Avg sleep | 7.16 h |
| Avg resting HR | 61.83 bpm |
| Total active minutes | 245 |
| Highest stress day | Tuesday (72) |
| Lowest stress day | Saturday (35) |

Charts generated (Anaconda/Jupyter, matplotlib): `chart_steps.png` (line), `chart_sleep.png` (bar), `chart_stress.png` (line) — per Step 6 spec (steps=line, sleep=bar, third=choice).

---

## 5. Repo / Folder Structure

```
data/raw/                    (A's original export)
data/mock/emily_data_MOCK.json
data/processed/emily_data_REAL.json
data/processed/emily_wellness_final.md
notebooks/
charts/                      (B's PNGs)
dashboard/                   (D's build, incl. assets/)
docs/                        (kickoff_checklist.md, benchmarks_sources.md)
presentation/
```

**Git status:** GitHub repo created and cloned locally. `README.md` pushed to `main`. Working on `develop` branch. Folder structure created via `mkdir`. Files placed into folders. **Staging/commit not yet done** — `git add` + first commit on `develop` is still an open step.

---

## 6. Key Decisions & Process Deviations (for Step 10's "honest correction" note)

1. **Dataset sourcing deviation:** Brief's Step 3 specifies generating data via a Gemini prompt for a fictional persona. Team instead used a **real, Kaggle-sourced dataset, filtered** to fit the Emily Park persona — a deliberate choice for better realism (data generation was explicitly optional per the module brief, which states GenAI-generation is one path since "Samsung hasn't handed you a real database").
2. **Arithmetic errors caught in A's original summary doc:** claimed avg steps = 8,181 (actual: 8,035.1) and avg sleep = 7.3h (actual: 7.16h — 7.3 was actually just Thursday's single-day value, mislabeled as the week's average). Corrected via direct computation from the raw rows. The raw daily rows themselves were validated as sound (weekday/weekend contrast, one bad-sleep night, one high-stress day, plausible ranges) — only A's derived summary stats were wrong.
3. **Chart-type deviation caught:** A's doc suggested steps=bar/sleep=line, which contradicts the actual Step 6 spec (steps=line/sleep=bar). Built to the spec, not A's doc.
4. **Step 7 methodology (finalized):** Direct prompting + manual source verification for benchmark numbers — **RAG was considered and rejected** as disproportionate for grounding 2–3 static, well-known facts (steps/sleep recommendations rarely change; RAG's infra cost isn't justified here).
5. **Model/tooling for text tasks — pending resolution:** Team finalized "Gemini (per brief)" as the documented model, but separately clarified that in practice, the team fed **full project context directly to Claude** rather than running the brief's quoted "" prompts as isolated, context-free instructions to Gemini. This is a second methodology deviation from the brief's literal isolated-prompt approach. **How to document this (Gemini for the record vs. Claude as actual execution tool vs. both) is still an open decision** — flag this for the team before finalizing Step 10's presentation.
6. **Fine-tuning considered and rejected:** Team explored fine-tuning an open-weight model to avoid API dependency; rejected due to lack of training data, compute, and timeline fit for a multi-day mini-project. Settled on Gemini (API-based), no fine-tuning, no local hosting.

---

## 7. Step-by-Step Completion Status

| # | Step | Owner | Status |
|---|---|---|---|
| 1 | Anaconda + Jupyter setup | All | ✅ Done |
| 2 | Skim wearable-app landscape (Samsung Health/Fitbit/Apple Health) | A | ❌ Not started |
| 3 | Generate + sanity-check dataset | A | ⚠️ Partial — data validated, but sourced from Kaggle (documented deviation, not Gemini-generated) |
| 4 | EDA (best/worst stress day, sleep→next-day-steps correlation, "proud of" moment) | A | ⚠️ Partial — best/worst stress day done; correlation and "proud of" moment not yet done |
| 5 | Weekly summary metrics | B | ✅ Done |
| 6 | 3 charts | B | ✅ Done |
| 7 | Benchmark research + verification | C | ❌ Not started (method agreed: direct prompt + manual check) |
| 8 | Coaching messages | C | ❌ Not started |
| 9 | Dashboard build + QA | D | ❌ Not started — blocked on dashboard stack choice (plain HTML/CSS/JS vs React — still undecided) and Person C's hand-off |
| 10 | Presentation | All | ❌ Not started |

---

## 8. Open Items

- Dashboard tech stack decision (Person D)
- How to document the Gemini-vs-Claude methodology point (§6, item 5)
- Step 7 & 8 execution (Person C)
- Step 2 and remainder of Step 4 (Person A)
- Git staging + first commit on `develop`
- Deadlines/checkpoint times and comms-rule specifics (still blank in `docs/kickoff_checklist.md`)
