export const DEFAULT_USER_PROFILE = {
    username: "Dusty",
    requiredSleep: 8, // hours
    weatherPreferences: {
        sunny: 10,
        cloudy: 5,
        rainy: -5,
        stormy: -10
    },
    enjoyment: {
        occupation: 5, // 1-10
        social: 5,
        alone: 5
    }
};

export const DAILY_LOGS_MOCK = [
    {
        date: "2025-12-10",
        weather: "rainy",
        sleepHours: 6.5,
        hours: {
            occupation: 8,
            social: 0,
            alone: 4
        },
        calculatedMood: 42
    },
    {
        date: "2025-12-09",
        weather: "sunny",
        sleepHours: 8,
        hours: {
            occupation: 6,
            social: 4,
            alone: 2
        },
        calculatedMood: 88
    }
];

export const WEATHER_OPTIONS = ['sunny', 'cloudy', 'rainy', 'stormy'];
