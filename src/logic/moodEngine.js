/**
 * Advanced Mood Calculation Model
 * 
 * Formula:
 * Mood = (Base * 0.3) + (SleepFactor * 0.25) + (ActivityFactor * 0.25) + (WeatherFactor * 0.2)
 * 
 * All factors normalized to 0-100 scale.
 */

export const calculateMood = (profile, dailyInput) => {
    // 1. Weather Impact (20% weight)
    // Map the current weather string to the user's preference score (1-10) -> normalize to 0-100
    const weatherScore = (profile.weatherPreferences[dailyInput.weather] || 5) * 10;

    // 2. Sleep Impact (25% weight)
    // Deviation from required sleep. Penalty for over or under sleeping.
    const sleepDiff = dailyInput.sleepHours - profile.requiredSleep;
    // Simple penalty model: -10 points for every hour missing/excess (clamped)
    let sleepScore = 100 - (Math.abs(sleepDiff) * 15);
    sleepScore = Math.max(0, Math.min(100, sleepScore));

    // 3. Activity Balance (25% weight)
    // Weighted average of time spent vs enjoyment.
    // We assume 24h day. High enjoyment activities boost score.
    // Hours * Enjoyment (0-10)
    const occPoints = dailyInput.hours.occupation * profile.enjoyment.occupation;
    const socPoints = dailyInput.hours.social * profile.enjoyment.social;
    const alnPoints = dailyInput.hours.alone * profile.enjoyment.alone;

    const totalRecordedHours = dailyInput.hours.occupation + dailyInput.hours.social + dailyInput.hours.alone;
    const maxPossiblePoints = totalRecordedHours * 10; // If every hour was 10/10 enjoyment

    let activityScore = 50; // Default largely neutral
    if (maxPossiblePoints > 0) {
        activityScore = ((occPoints + socPoints + alnPoints) / maxPossiblePoints) * 100;
    }

    // 4. Base Entropy (Just for "Scientific" flair - random slight variation)
    const entropy = (Math.random() * 4) - 2;

    // Weighted Total
    const totalScore = (
        (weatherScore * 0.20) +
        (sleepScore * 0.40) + // Sleep is critical
        (activityScore * 0.40)
    ) + entropy;

    return {
        total: Math.round(Math.max(0, Math.min(100, totalScore))),
        breakdown: {
            weather: Math.round(weatherScore),
            sleep: Math.round(sleepScore),
            activity: Math.round(activityScore)
        }
    };
};
