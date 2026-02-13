import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Badge } from '../components/ui/Badge';
import { CheckCircle, Circle, Play, Lock, Calendar, ChevronDown, ChevronRight } from 'lucide-react';

const CourseView = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { courses } = useAppContext();
    const course = courses.find(c => c.id === parseInt(id));

    // Mock Modules Data (since we don't have it in context fully)
    const modules = [
        { id: 1, title: 'Introduction & Basics', duration: '15 min', status: 'completed', score: 90 },
        { id: 2, title: 'Key Concepts', duration: '20 min', status: 'In Progress', score: null },
        { id: 3, title: 'Advanced Topics', duration: '45 min', status: 'locked', score: null },
        { id: 4, title: 'Final Assessment', duration: '30 min', status: 'locked', score: null },
    ];

    if (!course) {
        return <div className="container" style={{ padding: '2rem' }}>Course not found</div>;
    }

    return (
        <div className="container" style={{ paddingBottom: '2rem' }}>
            {/* Header */}
            <div style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div>
                        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{course.title}</h1>
                        <p style={{ color: 'var(--color-text-secondary)' }}>Generated from your upload • {course.totalModules} Modules</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <span style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--color-primary)' }}>{course.progress}%</span>
                        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>Overall Progress</p>
                    </div>
                </div>
                <ProgressBar value={course.progress} height="12px" />
            </div>

            <div className="dashboard-grid">
                {/* Modules List */}
                <div className="col-half" style={{ gridColumn: 'span 8' }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Course Modules</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {modules.map((module, index) => (
                            <Card key={module.id} className="hover-lift" style={{ padding: '0', overflow: 'hidden' }}>
                                <div style={{
                                    padding: '1.25rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    opacity: module.status === 'locked' ? 0.6 : 1,
                                    background: module.status === 'completed' ? 'rgba(16,185,129,0.05)' : 'white'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{
                                            width: '32px', height: '32px', borderRadius: '50%',
                                            background: module.status === 'completed' ? 'var(--color-success)' : 'var(--color-border)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            color: 'white'
                                        }}>
                                            {module.status === 'completed' ? <CheckCircle size={18} /> : module.status === 'locked' ? <Lock size={16} /> : <Play size={16} fill="white" />}
                                        </div>
                                        <div>
                                            <h3 style={{ fontSize: '1.125rem' }}>{module.title}</h3>
                                            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>{module.duration} • Quiz</p>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        {module.status === 'completed' && <Badge variant="green">Score: {module.score}%</Badge>}
                                        <Button
                                            variant={module.status === 'locked' ? 'secondary' : 'primary'}
                                            disabled={module.status === 'locked'}
                                            onClick={() => navigate(`/app/quiz/${course.id}/${module.id}`)}
                                        >
                                            {module.status === 'completed' ? 'Review' : 'Start'}
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Spaced Repetition Timeline */}
                <div className="col-third" style={{ gridColumn: 'span 4' }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Smart Review</h2>
                    <Card>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ position: 'relative', paddingLeft: '1.5rem', borderLeft: '2px solid var(--color-border)' }}>
                                <div style={{ position: 'absolute', left: '-6px', top: '0', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--color-danger)' }} />
                                <h4 style={{ fontSize: '1rem' }}>Today</h4>
                                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>3 cards due</p>
                                <Button variant="secondary" style={{ width: '100%', fontSize: '0.875rem', padding: '0.5rem' }}>Review Now</Button>
                            </div>

                            <div style={{ position: 'relative', paddingLeft: '1.5rem', borderLeft: '2px solid var(--color-border)' }}>
                                <div style={{ position: 'absolute', left: '-6px', top: '0', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--color-warning)' }} />
                                <h4 style={{ fontSize: '1rem' }}>Tomorrow</h4>
                                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>5 cards scheduled</p>
                            </div>

                            <div style={{ position: 'relative', paddingLeft: '1.5rem', borderLeft: '2px solid var(--color-border)' }}>
                                <div style={{ position: 'absolute', left: '-6px', top: '0', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--color-success)' }} />
                                <h4 style={{ fontSize: '1rem' }}>In 3 Days</h4>
                                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>12 cards scheduled</p>
                            </div>
                        </div>
                    </Card>

                    <Card style={{ marginTop: '1.5rem', background: 'var(--gradient-primary)', color: 'white' }}>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Mastery Level</h3>
                        <p style={{ opacity: 0.9, marginBottom: '1rem' }}>You are mastering this topic faster than 85% of students.</p>
                        <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '0.5rem' }}>
                            <Badge style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>Top 15%</Badge>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default CourseView;
