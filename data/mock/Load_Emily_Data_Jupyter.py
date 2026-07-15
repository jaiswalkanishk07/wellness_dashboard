# Copy this entire block into a Jupyter cell and run it

import pandas as pd

# Emily Park's 7-day wellness data
emily_data = {
    'Date': ['2024-07-08', '2024-07-09', '2024-07-10', '2024-07-11', 
             '2024-07-12', '2024-07-13', '2024-07-14'],
    'Daily Steps': [6234, 7156, 6890, 8342, 9567, 10234, 7823],
    'Resting HR (bpm)': [62.5, 64.2, 63.1, 61.8, 60.2, 58.9, 62.1],
    'Sleep (hours)': [6.2, 5.8, 7.1, 7.3, 8.2, 8.5, 7.0],
    'Stress (0-100)': [55, 72, 48, 42, 38, 35, 52],
    'Active Minutes': [28, 32, 30, 36, 41, 44, 34]
}

# Create DataFrame
emily = pd.DataFrame(emily_data)

# Display
print("=== EMILY PARK'S 7-DAY WELLNESS DATA ===\n")
print(emily.to_string(index=False))

# Summary statistics
print("\n=== WEEKLY SUMMARY ===")
print(f"Avg Steps: {emily['Daily Steps'].mean():.0f}")
print(f"Avg Sleep: {emily['Sleep (hours)'].mean():.1f} hours")
print(f"Avg Resting HR: {emily['Resting HR (bpm)'].mean():.1f} bpm")
print(f"Avg Stress: {emily['Stress (0-100)'].mean():.0f}/100")
print(f"Total Active Minutes: {emily['Active Minutes'].sum()}")

# Save to CSV
emily.to_csv('emily_park_week.csv', index=False)
print("\n✓ Saved to emily_park_week.csv")

# Data exploration
print("\n=== KEY FINDINGS ===")
worst_sleep_day = emily.loc[emily['Sleep (hours)'].idxmin()]
best_sleep_day = emily.loc[emily['Sleep (hours)'].idxmax()]
highest_stress_day = emily.loc[emily['Stress (0-100)'].idxmax()]
highest_steps_day = emily.loc[emily['Daily Steps'].idxmax()]

print(f"Worst sleep: {worst_sleep_day['Date']} ({worst_sleep_day['Sleep (hours)']}h, stress {worst_sleep_day['Stress (0-100)']})")
print(f"Best sleep: {best_sleep_day['Date']} ({best_sleep_day['Sleep (hours)']}h, stress {best_sleep_day['Stress (0-100)']})")
print(f"Highest stress: {highest_stress_day['Date']} (stress {highest_stress_day['Stress (0-100)']}, sleep {highest_stress_day['Sleep (hours)']}h)")
print(f"Most active: {highest_steps_day['Date']} ({highest_steps_day['Daily Steps']} steps)")
