export interface DailyEntry {
  date: string;
  day: string;
  steps: number;
  sleep_hours: number;
  resting_heart_rate: number;
  stress_score: number;
  active_minutes: number;
}

export interface EmilyData {
  user: { name: string; age: number; week_of: string };
  daily_data: DailyEntry[];
  weekly_summary: {
    avg_steps: number;
    avg_sleep_hours: number;
    avg_resting_heart_rate: number;
    total_active_minutes: number;
    highest_stress_day: string;
  };
  benchmarks: {
    recommended_steps: number;
    recommended_sleep_hours: number;
    source: string;
  };
  coaching_messages: Array<{ message: string; based_on: string }>;
}

export const emilyData: EmilyData = {
  user: { name: 'Emily Park', age: 29, week_of: '2024-07-08' },
  daily_data: [
    { date: '2024-07-08', day: 'Mon', steps: 6234,  sleep_hours: 6.2, resting_heart_rate: 62.5, stress_score: 55, active_minutes: 28 },
    { date: '2024-07-09', day: 'Tue', steps: 7156,  sleep_hours: 5.8, resting_heart_rate: 64.2, stress_score: 72, active_minutes: 32 },
    { date: '2024-07-10', day: 'Wed', steps: 6890,  sleep_hours: 7.1, resting_heart_rate: 63.1, stress_score: 48, active_minutes: 30 },
    { date: '2024-07-11', day: 'Thu', steps: 8342,  sleep_hours: 7.3, resting_heart_rate: 61.8, stress_score: 42, active_minutes: 36 },
    { date: '2024-07-12', day: 'Fri', steps: 9567,  sleep_hours: 8.2, resting_heart_rate: 60.2, stress_score: 38, active_minutes: 41 },
    { date: '2024-07-13', day: 'Sat', steps: 10234, sleep_hours: 8.5, resting_heart_rate: 58.9, stress_score: 35, active_minutes: 44 },
    { date: '2024-07-14', day: 'Sun', steps: 7823,  sleep_hours: 7.0, resting_heart_rate: 62.1, stress_score: 52, active_minutes: 34 },
  ],
  weekly_summary: {
    avg_steps: 8035,
    avg_sleep_hours: 7.16,
    avg_resting_heart_rate: 61.83,
    total_active_minutes: 245,
    highest_stress_day: 'Tuesday',
  },
  benchmarks: {
    recommended_steps: 10000,
    recommended_sleep_hours: 8.0,
    source: 'WHO / CDC Guidelines',
  },
  coaching_messages: [
    {
      message: "Your steps climbed steadily all week — you peaked at 10,234 on Saturday! Try to keep that weekend energy going into Monday.",
      based_on: "Saturday's 10,234 steps (weekly high)",
    },
    {
      message: "Tuesday was a tough night with only 5.8 hours of sleep, and your stress spiked to 72 the same day. A consistent wind-down routine could help on busy weeknights.",
      based_on: "Tuesday's 5.8 hrs sleep & stress score of 72",
    },
    {
      message: "Great job hitting 7+ hours of sleep on four nights this week! You're close to the recommended 8 hours — even small gains here pay off in energy and focus.",
      based_on: 'Weekly avg sleep: 7.16 hrs (target: 8 hrs)',
    },
  ],
};
