import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Plus, BookOpen, Clock, Award, Upload } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Modal } from '../components/ui/Modal';
import { Skeleton } from '../components/ui/Skeleton';

const StudentDashboard = () => {
    const { user, courses, uploadCourse } = useAppContext();
    const navigate = useNavigate();
    const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(true);

    // Simulate loading
    React.useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);

    // Mock Data for Chart
    const data = [
        { name: 'Day 1', score: 65 },
        { name: 'Day 5', score: 70 },
        { name: 'Day 10', score: 75 },
        { name: 'Day 15', score: 72 },
        { name: 'Day 20', score: 80 },
        { name: 'Day 25', score: 85 },
        { name: 'Today', score: 88 },
    ];

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleUpload = async () => {
        if (!file) return;
        setIsUploading(true);
        try {
            const newCourse = await uploadCourse(file);
            setIsUploadModalOpen(false);
            setFile(null);
            navigate(`/app/courses`); // Ideally navigate to the new course details
        } catch (error) {
            console.error("Upload failed", error);
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="dashboard">
            <div className="flex-center" style={{ justifyContent: 'space-between', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Welcome back, {user.name.split(' ')[0]}! 👋</h1>
                    <p style={{ color: 'var(--color-text-secondary)' }}>You have 5 tasks due today.</p>
                </div>
                <div className="flex-center" style={{ gap: '1rem' }}>
                    <Card style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Award size={20} color="var(--color-warning)" />
                        <span style={{ fontWeight: 600 }}>{user.streak} Day Streak</span>
                    </Card>
                    <Button
                        onClick={() => setIsUploadModalOpen(true)}
                        style={{
                            padding: '0.75rem 1.5rem',
                            boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)',
                            background: 'linear-gradient(135deg, #2563EB 0%, #4F46E5 100%)'
                        }}
                    >
                        <Plus size={20} /> <span style={{ fontWeight: 600 }}>New Course</span>
                    </Button>
                </div>
            </div>

            <div className="dashboard-grid">
                {/* Stats Row */}
                {loading ? (
                    <>
                        <Card className="col-quarter stat-card"><Skeleton width="40px" height="40px" borderRadius="8px" /><div style={{ width: '100%' }}><Skeleton width="40%" height="24px" style={{ marginBottom: '0.5rem' }} /><Skeleton width="70%" height="16px" /></div></Card>
                        <Card className="col-quarter stat-card"><Skeleton width="40px" height="40px" borderRadius="8px" /><div style={{ width: '100%' }}><Skeleton width="40%" height="24px" style={{ marginBottom: '0.5rem' }} /><Skeleton width="70%" height="16px" /></div></Card>
                        <Card className="col-quarter stat-card"><Skeleton width="40px" height="40px" borderRadius="8px" /><div style={{ width: '100%' }}><Skeleton width="40%" height="24px" style={{ marginBottom: '0.5rem' }} /><Skeleton width="70%" height="16px" /></div></Card>
                        <Card className="col-quarter stat-card"><Skeleton width="40px" height="40px" borderRadius="8px" /><div style={{ width: '100%' }}><Skeleton width="40%" height="24px" style={{ marginBottom: '0.5rem' }} /><Skeleton width="70%" height="16px" /></div></Card>
                    </>
                ) : (
                    <>
                        <Card className="col-quarter stat-card">
                            <div className="stat-icon" style={{ background: 'rgba(37,99,235,0.1)' }}><BookOpen size={24} /></div>
                            <div>
                                <div className="stat-value">{courses.length}</div>
                                <div className="stat-label">Courses Enrolled</div>
                            </div>
                        </Card>
                        <Card className="col-quarter stat-card">
                            <div className="stat-icon" style={{ background: 'rgba(16,185,129,0.1)', color: 'var(--color-success)' }}><Award size={24} /></div>
                            <div>
                                <div className="stat-value">78%</div>
                                <div className="stat-label">Avg. Score</div>
                            </div>
                        </Card>
                        <Card className="col-quarter stat-card">
                            <div className="stat-icon" style={{ background: 'rgba(245,158,11,0.1)', color: 'var(--color-warning)' }}><Clock size={24} /></div>
                            <div>
                                <div className="stat-value">6.5h</div>
                                <div className="stat-label">Time Spent</div>
                            </div>
                        </Card>
                        <Card className="col-quarter stat-card" style={{ background: 'var(--gradient-primary)', color: 'white' }}>
                            <div>
                                <div className="stat-value" style={{ color: 'white' }}>High</div>
                                <div className="stat-label" style={{ color: 'rgba(255,255,255,0.8)' }}>Learning Pace</div>
                            </div>
                        </Card>
                    </>
                )}

                {/* Due Reviews */}
                <div className="col-half">
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Today's Reviews</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {courses.map(course => (
                            <Card key={course.id} className="hover-lift" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{ width: '48px', height: '48px', borderRadius: '8px', overflow: 'hidden' }}>
                                        <img src={course.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: '1rem' }}>{course.title}</h4>
                                        <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                                            <Clock size={12} /> {course.lastAccessed}
                                        </div>
                                    </div>
                                </div>
                                <Badge variant="blue">3 Cards Due</Badge>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Progress Chart */}
                <div className="col-half">
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Learning Progress</h2>
                    <Card style={{ height: '300px', padding: '1rem' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-lg)' }}
                                />
                                <Line type="monotone" dataKey="score" stroke="var(--color-primary)" strokeWidth={3} dot={{ r: 4, fill: 'var(--color-primary)' }} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </Card>
                </div>

                {/* Topic Mastery (Weak Spots) */}
                <div className="col-full">
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Topic Mastery & Weak Spots</h2>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        <Card style={{ flex: 1, minWidth: '300px', padding: '1.5rem', background: 'linear-gradient(135deg, #FFF0F0 0%, #FFF 100%)', border: '1px solid #FECaca' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                <div style={{ padding: '0.75rem', background: '#FEE2E2', borderRadius: '50%', color: '#EF4444' }}>
                                    <Award size={24} />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.125rem', color: '#B91C1C' }}>Needs Focus</h3>
                                    <p style={{ fontSize: '0.875rem', color: '#7F1D1D' }}>Gradient Descent</p>
                                </div>
                            </div>
                            <ProgressBar value={45} color="#EF4444" style={{ marginBottom: '0.5rem' }} />
                            <p style={{ fontSize: '0.75rem', textAlign: 'right', color: '#7F1D1D' }}>45% Mastery</p>
                        </Card>
                        <Card style={{ flex: 1, minWidth: '300px', padding: '1.5rem', background: 'linear-gradient(135deg, #F0FDF4 0%, #FFF 100%)', border: '1px solid #BBF7D0' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                <div style={{ padding: '0.75rem', background: '#DCFCE7', borderRadius: '50%', color: '#10B981' }}>
                                    <Award size={24} />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.125rem', color: '#047857' }}>Strongest Topic</h3>
                                    <p style={{ fontSize: '0.875rem', color: '#064E3B' }}>Python Syntax</p>
                                </div>
                            </div>
                            <ProgressBar value={92} color="#10B981" style={{ marginBottom: '0.5rem' }} />
                            <p style={{ fontSize: '0.75rem', textAlign: 'right', color: '#064E3B' }}>92% Mastery</p>
                        </Card>
                    </div>
                </div>

                {/* Your Courses Grid */}
                <div className="col-full">
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Your Courses</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                        {/* New Course CTA Card */}
                        <div
                            onClick={() => setIsUploadModalOpen(true)}
                            style={{
                                height: '280px',
                                border: '2px dashed var(--color-primary)',
                                borderRadius: 'var(--radius-lg)',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                userSelect: 'none',
                                background: 'rgba(37, 99, 235, 0.05)',
                                transition: 'all 0.2s'
                            }}
                            className="hover-lift"
                        >
                            <div style={{
                                width: '64px', height: '64px', borderRadius: '50%',
                                background: 'var(--color-surface)',
                                boxShadow: 'var(--shadow-md)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: 'var(--color-primary)', marginBottom: '1rem'
                            }}>
                                <Plus size={32} />
                            </div>
                            <h3 style={{ fontSize: '1.125rem', color: 'var(--color-primary)', marginBottom: '0.5rem' }}>Add New Course</h3>
                            <p style={{ color: 'var(--color-text-secondary)', textAlign: 'center', maxWidth: '80%', fontSize: '0.875rem' }}>
                                Upload a PDF to generate a personalized study plan and quiz.
                            </p>
                        </div>
                        {courses.map(course => (
                            <Card key={course.id}>
                                <div style={{ height: '140px', borderRadius: 'var(--radius-md)', overflow: 'hidden', marginBottom: '1rem' }}>
                                    <img src={course.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <h3 style={{ fontSize: '1.125rem' }}>{course.title}</h3>
                                    <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-primary)' }}>{course.progress}%</span>
                                </div>
                                <ProgressBar value={course.progress} style={{ marginBottom: '1rem' }} />
                                <div className="flex-center" style={{ justifyContent: 'space-between' }}>
                                    <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>{course.completedModules}/{course.totalModules} Modules</span>
                                    <Button variant="secondary" onClick={() => navigate(`/app/course/${course.id}`)} style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>Continue</Button>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>

            {/* Upload Modal */}
            <Modal
                isOpen={isUploadModalOpen}
                onClose={() => setIsUploadModalOpen(false)}
                title="Create New Course"
            >
                <div
                    className={`drop-zone ${file ? 'active' : ''}`}
                    onClick={() => document.getElementById('file-upload').click()}
                >
                    <input
                        type="file"
                        id="file-upload"
                        style={{ display: 'none' }}
                        onChange={handleFileChange}
                        accept=".pdf,.doc,.docx,.txt"
                    />
                    <div className="flex-center" style={{ flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(37,99,235,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
                            <Upload size={32} />
                        </div>
                        {file ? (
                            <div>
                                <p style={{ fontWeight: 600 }}>{file.name}</p>
                                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                                    {(file.size / 1024 / 1024).toFixed(2)} MB
                                </p>
                            </div>
                        ) : (
                            <div>
                                <p style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Click or drag file to upload</p>
                                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                                    PDF, DOCX, or TXT (Max 10MB)
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                    <Button variant="ghost" onClick={() => setIsUploadModalOpen(false)}>Cancel</Button>
                    <Button
                        onClick={handleUpload}
                        disabled={!file || isUploading}
                        style={{ opacity: !file || isUploading ? 0.7 : 1 }}
                    >
                        {isUploading ? 'Generating Course...' : 'Generate Course'}
                    </Button>
                </div>
            </Modal>
        </div>
    );
};

export default StudentDashboard;
