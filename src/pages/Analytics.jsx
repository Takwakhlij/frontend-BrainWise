import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, LabelList } from 'recharts';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { TrendingUp, Brain, AlertTriangle } from 'lucide-react';

const Analytics = () => {
    // Mock Data
    const performanceData = [
        { name: 'ML Basics', score: 85 },
        { name: 'Python', score: 78 },
        { name: 'Statistics', score: 92 },
        { name: 'Neural Nets', score: 65 },
    ];

    return (
        <div className="dashboard-grid">
            <div className="col-full">
                <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Analytics Dashboard</h1>
                <p style={{ color: 'var(--color-text-secondary)' }}>Track your learning progress and mastery.</p>
            </div>

            {/* KPI Cards */}
            <Card className="col-third" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '1rem', background: 'rgba(37,99,235,0.1)', borderRadius: '50%', color: 'var(--color-primary)' }}>
                    <TrendingUp size={24} />
                </div>
                <div>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>78%</h3>
                    <p style={{ color: 'var(--color-text-secondary)' }}>Overall Score</p>
                </div>
            </Card>
            <Card className="col-third" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '1rem', background: 'rgba(16,185,129,0.1)', borderRadius: '50%', color: 'var(--color-success)' }}>
                    <Brain size={24} />
                </div>
                <div>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>85%</h3>
                    <p style={{ color: 'var(--color-text-secondary)' }}>Retention Rate</p>
                </div>
            </Card>
            <Card className="col-third" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '1rem', background: 'rgba(239,68,68,0.1)', borderRadius: '50%', color: 'var(--color-danger)' }}>
                    <AlertTriangle size={24} />
                </div>
                <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Neural Networks</h3>
                    <p style={{ color: 'var(--color-text-secondary)' }}>Weakest Topic</p>
                </div>
            </Card>

            {/* Performance Bar Chart */}
            <Card className="col-half" style={{ height: '400px', padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Performance by Course</h3>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={performanceData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                        <XAxis type="number" domain={[0, 100]} hide />
                        <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 12 }} />
                        <Tooltip cursor={{ fill: 'transparent' }} />
                        <Bar dataKey="score" fill="var(--color-primary)" radius={[0, 4, 4, 0]} barSize={20}>
                            <LabelList dataKey="score" position="right" />
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </Card>

            {/* Knowledge Mastery Map (Mock Bubble Chart using circles) */}
            <Card className="col-half" style={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Knowledge Mastery Map</h3>
                <div style={{ flex: 1, position: 'relative', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', background: 'var(--color-background)' }}>
                    {/* Simulated Bubbles */}
                    <div style={{
                        position: 'absolute', top: '20%', left: '20%',
                        width: '80px', height: '80px', borderRadius: '50%',
                        background: 'rgba(37,99,235,0.8)', color: 'white',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '0.75rem', textAlign: 'center'
                    }}>ML Basics</div>
                    <div style={{
                        position: 'absolute', top: '50%', left: '60%',
                        width: '100px', height: '100px', borderRadius: '50%',
                        background: 'rgba(124,58,237,0.8)', color: 'white',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '0.875rem', textAlign: 'center'
                    }}>Python</div>
                    <div style={{
                        position: 'absolute', top: '60%', left: '30%',
                        width: '60px', height: '60px', borderRadius: '50%',
                        background: 'rgba(239,68,68,0.8)', color: 'white',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '0.75rem', textAlign: 'center'
                    }}>NN</div>
                </div>
            </Card>
        </div>
    );
};

export default Analytics;
