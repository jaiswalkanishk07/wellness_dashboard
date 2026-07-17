import type { DailyEntry } from '@/lib/data';

export interface DayScore {
  day: string;
  steps: number;
  sleep: number;
  lowStress: number;
  activity: number;
  heartRate: number;
  total: number;
}

const STEP_GOAL = 10000;
const SLEEP_GOAL = 8;
const ACTIVITY_GOAL = 40;
const IDEAL_HR = 60;
const HR_RANGE = 20; // 60-80 bpm is good

function clamp(v: number) { return Math.min(100, Math.max(0, v)); }

export function computeDayScore(d: DailyEntry): DayScore {
  const steps    = clamp((d.steps / STEP_GOAL) * 100);
  const sleep    = clamp((d.sleep_hours / SLEEP_GOAL) * 100);
  const lowStress = clamp(100 - d.stress_score); // lower stress = higher score
  const activity = clamp((d.active_minutes / ACTIVITY_GOAL) * 100);
  const heartRate = clamp(((IDEAL_HR + HR_RANGE - d.resting_heart_rate) / HR_RANGE) * 100);
  const total    = Math.round((steps + sleep + lowStress + activity + heartRate) / 5);
  return { day: d.day, steps, sleep, lowStress, activity, heartRate, total };
}

export function scoreColor(score: number): string {
  if (score >= 75) return '#0d9488'; // teal-600
  if (score >= 55) return '#f59e0b'; // amber-500
  return '#f43f5e'; // rose-500
}

export function scoreBg(score: number): string {
  if (score >= 75) return '#f0fdf4';
  if (score >= 55) return '#fffbeb';
  return '#fff1f2';
}

export function scoreLabel(score: number): string {
  if (score >= 80) return 'Excellent';
  if (score >= 65) return 'Good';
  if (score >= 50) return 'Average';
  return 'Rough day';
}
