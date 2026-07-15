# Emily Park — 7 Days of Wellness Data

**Profile:** Emily Park, 29, moderately active office worker  
**Data Range:** July 8–14, 2024 (1 full week)

---

## The Data

| Date | Daily Steps | Resting HR (bpm) | Sleep (hours) | Stress (0-100) | Active Minutes |
|---|---|---|---|---|---|
| Monday, July 8 | 6,234 | 62.5 | 6.2 | 55 | 28 |
| Tuesday, July 9 | 7,156 | 64.2 | 5.8 | 72 | 32 |
| Wednesday, July 10 | 6,890 | 63.1 | 7.1 | 48 | 30 |
| Thursday, July 11 | 8,342 | 61.8 | 7.3 | 42 | 36 |
| Friday, July 12 | 9,567 | 60.2 | 8.2 | 38 | 41 |
| Saturday, July 13 | 10,234 | 58.9 | 8.5 | 35 | 44 |
| Sunday, July 14 | 7,823 | 62.1 | 7.0 | 52 | 34 |

---

## What Makes This Realistic

### **Weekday vs Weekend Pattern**
- **Weekdays (Mon-Fri):** 6,234 to 9,567 steps (lower-to-moderate activity)
- **Weekend (Sat-Sun):** 10,234 and 7,823 steps (higher activity Saturday, recovery Sunday)

### **One Bad Sleep Night**
- **Tuesday (July 9):** Only 5.8 hours sleep — she had a late night or stressed
- Notice: High stress (72) that day, elevated heart rate (64.2)
- Recovery: Wednesday she got 7.1 hours

### **One High Stress Day**
- **Tuesday (July 9):** Stress score 72/100 (her peak)
- Correlates with: Bad sleep (5.8 hrs), elevated heart rate (64.2 bpm)
- **Friday-Saturday:** Stress drops as sleep improves (38-35) and steps increase

### **Heart Rate Trend**
- **Weekdays:** 61.8–64.2 bpm (higher stress/fatigue)
- **Weekend:** 58.9–62.1 bpm (relaxed, recovered)
- This shows the stress-recovery cycle realistically

### **Sleep Pattern**
- **Weekdays:** 6.2–7.3 hours (typical for office worker)
- **Bad night:** Tuesday 5.8 (not extreme, just a rough night)
- **Good nights:** Friday-Saturday 8.2–8.5 (weekend recovery)
- **Average:** 7.3 hours — healthy

### **Activity Minutes**
- Correlates with steps (more steps = more active minutes)
- Range: 28–44 minutes per day
- Realistic for "moderately active" person

---

## Key Insights for PJ2 Presentation

### **Finding 1: Stress & Sleep Cycle**
- Tuesday was Emily's rough day: low sleep (5.8h) → high stress (72)
- By Friday, she recovered: good sleep (8.2h) → low stress (38)
- **Insight:** Her wellness improved dramatically with one good night of sleep

### **Finding 2: Weekday Fatigue**
- Weekday heart rates (61.8–64.2) are consistently higher than weekend (58.9–62.1)
- Suggests: Office work = sustained mental load
- **Recommendation:** More consistent sleep would help

### **Finding 3: Weekend Recovery**
- Saturday: highest activity (10,234 steps), lowest stress (35), lowest heart rate (58.9)
- Sunday: activity dips but stress rises slightly (52) — end-of-weekend effect
- **Insight:** She's more active on weekends but stress creeps back in before work week

---

## How to Use This for Your Team

### **For EDA (Data Exploration):**
```
1. What's Emily's average steps per day? 8,181
2. Which day was most stressful? Tuesday (72/100)
3. When did she sleep best? Saturday (8.5 hours)
4. Is there a stress-sleep relationship? Yes — clear inverse correlation
```

### **For Charts:**
```
Chart 1: Steps per day (bar chart) — shows weekend spike
Chart 2: Sleep hours per day (line chart) — shows recovery arc
Chart 3: Stress score per day (line chart) — shows Tuesday peak & weekend drop
```

### **For Coaching Messages:**
```
1. "Great job recovering on the weekend! Your Saturday shows what good rest can do — 
   you had your highest activity AND lowest stress. Try to protect sleep during the week."

2. "Tuesday was tough (high stress, low sleep, high heart rate). You bounced back well — 
   that's resilience. Watch for patterns that trigger your rough days."

3. "Your weekend self is thriving (10k+ steps, 8+ hours sleep). Bring some of that 
   weekend peace into your workweek with 20 min of movement daily."
```

---

## CSV Format (Copy-Paste Ready)

```csv
Date,Daily Steps,Resting HR (bpm),Sleep (hours),Stress (0-100),Active Minutes
2024-07-08,6234,62.5,6.2,55,28
2024-07-09,7156,64.2,5.8,72,32
2024-07-10,6890,63.1,7.1,48,30
2024-07-11,8342,61.8,7.3,42,36
2024-07-12,9567,60.2,8.2,38,41
2024-07-13,10234,58.9,8.5,35,44
2024-07-14,7823,62.1,7.0,52,34
```

---

## Summary for Your Team

**"I've created a realistic 7-day wellness dataset for Emily Park, a 29-year-old moderately active office worker. The data shows:**
- **Weekday fatigue:** Lower activity, higher stress/heart rate
- **One rough day:** Tuesday with poor sleep (5.8h) and peak stress (72)
- **Weekend recovery:** Higher activity (10k+ steps), best sleep, lowest stress
- **Key pattern:** Clear stress-sleep-activity cycle

**The dataset is ready for EDA, visualization, and personalized coaching recommendations."**

---

## File Location

This data is ready to:
1. Copy into a Google Sheet
2. Paste into Jupyter as a pandas DataFrame
3. Import into Excel
4. Use for charts and analysis

All columns are present and realistic for a wellness tracking scenario.
