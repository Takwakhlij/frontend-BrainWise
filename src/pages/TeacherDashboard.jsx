import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Users, AlertCircle, FilePlus, ChevronRight, BarChart } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const TeacherDashboard = () => {
    const { courses } = useAppContext();
    const [activeTab, setActiveTab] = useState('overview');

    // Mock Students Data
    const students = [
        { id: 1, name: 'Alex Johnson', atRisk: false, avgScore: 85, completedCourses: 2 },
        { id: 2, name: 'Maria Garcia', atRisk: true, avgScore: 62, completedCourses: 1 },
        { id: 3, name: 'James Smith', atRisk: false, avgScore: 92, completedCourses: 4 },
        { id: 4, name: 'Sarah Lee', atRisk: true, avgScore: 58, completedCourses: 0 },
    ];

    return (
        <div className="dashboard-grid">
            <div className="col-full" style={{ marginBottom: '1rem' }}>
                <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Teacher Dashboard</h1>
                <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--color-border)' }}>
                    <button
                        onClick={() => setActiveTab('overview')}
                        style={{ padding: '0.75rem 1rem', borderBottom: activeTab === 'overview' ? '2px solid var(--color-primary)' : 'none', color: activeTab === 'overview' ? 'var(--color-primary)' : 'var(--color-text-secondary)', cursor: 'pointer', fontWeight: 600, background: 'none', border: 'none', borderBottom: activeTab === 'overview' ? '2px solid var(--color-primary)' : '2px solid transparent' }}
                    >Class Overview</button>
                    <button
                        onClick={() => setActiveTab('generator')}
                        style={{ padding: '0.75rem 1rem', borderBottom: activeTab === 'generator' ? '2px solid var(--color-primary)' : 'none', color: activeTab === 'generator' ? 'var(--color-primary)' : 'var(--color-text-secondary)', cursor: 'pointer', fontWeight: 600, background: 'none', border: 'none', borderBottom: activeTab === 'generator' ? '2px solid var(--color-primary)' : '2px solid transparent' }}
                    >Quiz Generator</button>
                </div>
            </div>

            {activeTab === 'overview' ? (
                <>
                    {/* At Risk Alert */}
                    <div className="col-full">
                        <Card style={{ background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.2)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ color: 'var(--color-danger)' }}><AlertCircle size={24} /></div>
                            <div>
                                <h3 style={{ fontSize: '1.125rem', color: 'var(--color-danger)' }}>ACTION REQUIRED</h3>
                                <p style={{ color: 'var(--color-text-secondary)' }}>2 students are falling behind in "Neural Networks".</p>
                            </div>
                            <Button variant="ghost" style={{ marginLeft: 'auto', color: 'var(--color-danger)', borderColor: 'var(--color-danger)', border: '1px solid' }}>View Report</Button>
                        </Card>
                    </div>

                    {/* Class List */}
                    <div className="col-half">
                        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Student Performance</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {students.map(student => (
                                <Card key={student.id} className="hover-lift" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--color-background)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>
                                            {student.name.charAt(0)}
                                        </div>
                                        <div>
                                            <h4 style={{ fontSize: '1rem' }}>{student.name}</h4>
                                            {student.atRisk && <span style={{ fontSize: '0.75rem', color: 'var(--color-danger)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><AlertCircle size={12} /> At Risk</span>}
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <span style={{ fontWeight: 700, color: student.avgScore < 70 ? 'var(--color-danger)' : 'var(--color-success)' }}>{student.avgScore}%</span>
                                        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>Avg. Score</p>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>

                    {/* Student Engagement Chart */}
                    <div className="col-half">
                        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Student Engagement</h2>
                        <Card style={{ height: '300px', padding: '1rem' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={[
                                    { name: 'Mon', active: 12 },
                                    { name: 'Tue', active: 18 },
                                    { name: 'Wed', active: 15 },
                                    { name: 'Thu', active: 22 },
                                    { name: 'Fri', active: 25 },
                                    { name: 'Sat', active: 10 },
                                    { name: 'Sun', active: 8 },
                                ]}>
                                    <defs>
                                        <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.8} />
                                            <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} />
                                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-lg)' }} />
                                    <Area type="monotone" dataKey="active" stroke="var(--color-primary)" fillOpacity={1} fill="url(#colorActive)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </Card>
                    </div>
                </>
            ) : (
                <div className="col-full" style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <Card style={{ padding: '2rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                            <div style={{ padding: '1rem', background: 'rgba(37,99,235,0.1)', borderRadius: 'var(--radius-md)', color: 'var(--color-primary)' }}>
                                <FilePlus size={32} />
                            </div>
                            <div>
                                <h2 style={{ fontSize: '1.5rem' }}>AI Quiz Generator</h2>
                                <p style={{ color: 'var(--color-text-secondary)' }}>Create custom quizzes for your students in seconds.</p>
                            </div>
                        </div>

                        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div className="input-group">
                                <label className="input-label">Select Course</label>
                                <div style={{ position: 'relative' }}>
                                    <select className="input-field" style={{ width: '100%', appearance: 'none' }}>
                                        <option>Machine Learning Basics</option>
                                        <option>Python for Data Science</option>
                                    </select>
                                    <ChevronRight size={20} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%) rotate(90deg)', pointerEvents: 'none', color: 'var(--color-text-secondary)' }} />
                                </div>
                            </div>

                            <div className="input-group">
                                <label className="input-label">Topic / Concept</label>
                                <input type="text" className="input-field" placeholder="e.g. Backpropagation" />
                            </div>

                            <div style={{ display: 'flex', gap: '1.5rem' }}>
                                <div className="input-group" style={{ flex: 1 }}>
                                    <label className="input-label">Difficulty</label>
                                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                                        <Button type="button" variant="secondary" style={{ flex: 1 }}>Easy</Button>
                                        <Button type="button" variant="primary" style={{ flex: 1 }}>Medium</Button>
                                        <Button type="button" variant="secondary" style={{ flex: 1 }}>Hard</Button>
                                    </div>
                                </div>
                                <div className="input-group" style={{ flex: 1 }}>
                                    <label className="input-label">Question Count</label>
                                    <input type="range" min="5" max="50" defaultValue="10" style={{ width: '100%', marginTop: '0.5rem' }} />
                                    <div style={{ textAlign: 'center', marginTop: '0.5rem', fontWeight: 600 }}>10 Qs</div>
                                </div>
                            </div>

                            <Button className="btn-full" style={{ marginTop: '1rem' }}>Generate Quiz</Button>
                        </form>
                    </Card>
                </div>
            )}
        </div>
    );
};

export default TeacherDashboard;
