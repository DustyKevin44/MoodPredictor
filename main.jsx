import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { DEFAULT_USER_PROFILE, DAILY_LOGS_MOCK, WEATHER_OPTIONS } from './src/data/mockData.js';
import { calculateMood } from './src/logic/moodEngine.js';

function DashboardView({ prediction }) {
    if (!prediction) return <div>Loading Model...</div>;

    const getMoodColor = (score) => {
        if (score >= 80) return '#22c55e'; // Green
        if (score >= 50) return '#eab308'; // Yellow
        return '#ef4444'; // Red
    };

    const moodColor = getMoodColor(prediction.total);

    return (
        <div style={{ textAlign: 'center' }}>
            <div className="glass-panel" style={{ display: 'inline-block', minWidth: '300px', position: 'relative', overflow: "hidden" }}>

                <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                    background: `radial-gradient(circle at 50% 50%, ${moodColor}22 0%, transparent 70%)`
                }} />

                <h2 style={{ position: 'relative', color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase' }}>
                    Predicted Mood Score
                </h2>

                <div style={{ position: 'relative', fontSize: '5rem', fontWeight: 'bold', color: moodColor, margin: '1rem 0', textShadow: `0 0 30px ${moodColor}66` }}>
                    {prediction.total}
                </div>

                <div style={{ position: 'relative', display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                    <Badge label="Weather" score={prediction.breakdown.weather} />
                    <Badge label="Sleep" score={prediction.breakdown.sleep} />
                    <Badge label="Activity" score={prediction.breakdown.activity} />
                </div>
            </div>
        </div>
    );
}

function Badge({ label, score }) {
    return (
        <div style={{
            background: `rgba(255,255,255,0.05)`,
            padding: '0.5rem',
            borderRadius: '0.5rem',
            flex: 1
        }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{label}</div>
            <div style={{ fontWeight: 'bold', color: score > 50 ? '#fff' : '#aaa' }}>{score}</div>
        </div>
    )
}

function App() {
    const [activeTab, setActiveTab] = useState('dashboard'); // dashboard | input | profile
    const [profile, setProfile] = useState(DEFAULT_USER_PROFILE);

    // Daily Input State
    const [currentInput, setCurrentInput] = useState({
        weather: 'sunny',
        sleepHours: 7,
        hours: {
            occupation: 8,
            social: 2,
            alone: 4
        }
    });

    const [prediction, setPrediction] = useState(null);

    // Recalculate whenever inputs change (Reactive/Real-time)
    useEffect(() => {
        const result = calculateMood(profile, currentInput);
        setPrediction(result);
    }, [profile, currentInput]);

    const handleHourChange = (type, val) => {
        setCurrentInput(prev => ({
            ...prev,
            hours: { ...prev.hours, [type]: Number(val) }
        }));
    };

    return (
        <div>
            <nav style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h1 style={{ margin: 0, fontSize: '1.5rem' }}>Mood<span style={{ color: 'var(--primary)' }}>Predictor</span></h1>

                <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(30,41,59,0.5)', padding: '0.25rem', borderRadius: '0.5rem' }}>
                    {['dashboard', 'input', 'profile'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            style={{
                                background: activeTab === tab ? 'var(--primary)' : 'transparent',
                                color: activeTab === tab ? 'white' : 'var(--text-muted)',
                                border: 'none',
                                padding: '0.5rem 1rem',
                                borderRadius: '0.25rem',
                                textTransform: 'capitalize',
                                cursor: 'pointer'
                            }}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </nav>

            <main>
                {activeTab === 'dashboard' && (
                    <DashboardView prediction={prediction} />
                )}

                {activeTab === 'input' && (
                    <div className="glass-panel" style={{ maxWidth: '600px', margin: '0 auto' }}>
                        <h2>Daily Parameters</h2>

                        <div className="form-group">
                            <label>Weather Condition</label>
                            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                                {WEATHER_OPTIONS.map(w => (
                                    <button
                                        key={w}
                                        onClick={() => setCurrentInput(p => ({ ...p, weather: w }))}
                                        style={{
                                            flex: 1,
                                            padding: '0.5rem',
                                            border: '1px solid var(--glass-border)',
                                            background: currentInput.weather === w ? 'var(--primary)' : 'transparent',
                                            color: 'white',
                                            borderRadius: '0.25rem',
                                            cursor: 'pointer',
                                            textTransform: 'capitalize'
                                        }}
                                    >
                                        {w}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="form-group" style={{ marginTop: '1.5rem' }}>
                            <label>Sleep (Hours): <span style={{ color: 'var(--accent)' }}>{currentInput.sleepHours}h</span></label>
                            <input
                                type="range" min="0" max="14" step="0.5"
                                value={currentInput.sleepHours}
                                onChange={(e) => setCurrentInput(p => ({ ...p, sleepHours: Number(e.target.value) }))}
                                style={{ width: '100%', marginTop: '0.5rem' }}
                            />
                        </div>

                        <div className="form-group" style={{ marginTop: '1.5rem' }}>
                            <label>Activity Distribution</label>
                            <div style={{ marginTop: '0.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Occupation</label>
                                    <input type="number" min="1" max="10" value={currentInput.hours.occupation}
                                        onChange={(e) => handleHourChange('occupation', e.target.value)}
                                        className="glass-input"
                                    />
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Social</label>
                                    <input type="number" min="1" max="10" value={currentInput.hours.social}
                                        onChange={(e) => handleHourChange('social', e.target.value)}
                                        className="glass-input"
                                    />
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Alone</label>
                                    <input type="number" min="1" max="10" value={currentInput.hours.alone}
                                        onChange={(e) => handleHourChange('alone', e.target.value)}
                                        className="glass-input"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'profile' && (
                    <div className="glass-panel" style={{ maxWidth: '600px', margin: '0 auto' }}>
                        <h2>User Profile Model</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Adjust your baseline preferences to calibrate the model.</p>

                        <div style={{ marginBottom: '1rem' }}>
                            <label>Required Sleep</label>
                            <input
                                type="number"
                                value={profile.requiredSleep}
                                onChange={(e) => setProfile(p => ({ ...p, requiredSleep: Number(e.target.value) }))}
                                className="glass-input"
                                style={{ marginLeft: '1rem', width: '60px' }}
                            />
                        </div>

                        <div className="form-group" style={{ marginTop: '1.5rem' }}>
                            <label>Enjoyment Ratings (1-10)</label>
                            <div style={{ marginTop: '0.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Occupation</label>
                                    <input type="number"
                                        min="1" max="10"
                                        value={profile.enjoyment.occupation}
                                        onChange={(e) => setProfile(prev => ({
                                            ...prev,
                                            enjoyment: { ...prev.enjoyment, occupation: Number(e.target.value) }
                                        }))}
                                        className="glass-input"
                                    />
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Social</label>
                                    <input type="number"
                                        min="1" max="10"
                                        value={profile.enjoyment.social}
                                        onChange={(e) => setProfile(prev => ({
                                            ...prev,
                                            enjoyment: { ...prev.enjoyment, social: Number(e.target.value) }
                                        }))}
                                        className="glass-input"
                                    />
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Alone</label>
                                    <input type="number"
                                        min="1" max="10"
                                        value={profile.enjoyment.alone}
                                        onChange={(e) => setProfile(prev => ({
                                            ...prev,
                                            enjoyment: { ...prev.enjoyment, alone: Number(e.target.value) }
                                        }))}
                                        className="glass-input"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);
