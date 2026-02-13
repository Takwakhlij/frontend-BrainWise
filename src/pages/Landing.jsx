import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Brain, Zap, Clock, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

const Landing = () => {
    return (
        <div className="landing-page" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            {/* Navbar */}
            <nav className="flex-center" style={{ justifyContent: 'space-between', padding: '1.5rem 2rem' }}>
                <div className="flex-center" style={{ gap: '0.5rem', fontWeight: '700', fontSize: '1.5rem', color: 'var(--color-primary)' }}>
                    <Brain size={32} />
                    <span>BrainWise</span>
                </div>
                <div className="flex-center" style={{ gap: '1rem' }}>
                    <Button variant="ghost">Features</Button>
                    <Button variant="ghost">How it works</Button>
                    <Link to="/auth">
                        <Button>Get Started</Button>
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="flex-center" style={{
                flex: 1,
                flexDirection: 'column',
                textAlign: 'center',
                padding: '4rem 2rem',
                background: 'var(--gradient-bg)',
                overflow: 'hidden',
                position: 'relative'
            }}>
                {/* Background Particles (Simulated) */}
                <div style={{ position: 'absolute', width: '300px', height: '300px', background: 'var(--color-secondary-light)', opacity: 0.1, borderRadius: '50%', top: '-10%', left: '-5%', filter: 'blur(80px)' }} />
                <div style={{ position: 'absolute', width: '400px', height: '400px', background: 'var(--color-primary)', opacity: 0.1, borderRadius: '50%', bottom: '-10%', right: '-5%', filter: 'blur(100px)' }} />

                <div className="animate-fade-in" style={{ maxWidth: '800px', zIndex: 1 }}>
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', lineHeight: 1.1 }}>
                        Learn Smarter with <br />
                        <span className="text-gradient">AI That Remembers</span>
                    </h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--color-text-secondary)', marginBottom: '2.5rem' }}>
                        Transform your study materials into personalized quizzes and learning paths.
                        Master any subject with our spaced repetition algorithm.
                    </p>
                    <div className="flex-center" style={{ gap: '1rem' }}>
                        <Link to="/auth">
                            <Button style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
                                Get Started Free <ArrowRight size={20} />
                            </Button>
                        </Link>
                        <Button variant="secondary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
                            Watch Demo
                        </Button>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section style={{ padding: '5rem 2rem', background: 'var(--color-surface)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        <FeatureCard
                            icon={<Zap size={32} color="var(--color-warning)" />}
                            title="AI Quiz Generator"
                            description="Upload any PDF or notes. Our AI instantly creates challenging quizzes to test your knowledge."
                        />
                        <FeatureCard
                            icon={<Brain size={32} color="var(--color-primary)" />}
                            title="Smart Analytics"
                            description="Track your mastery level for every topic. Identify weak spots and focus where it matters."
                        />
                        <FeatureCard
                            icon={<Clock size={32} color="var(--color-secondary)" />}
                            title="Never Forget"
                            description="Scientifically proven spaced repetition ensures you review information at the perfect moment."
                        />
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section style={{ padding: '5rem 2rem', background: 'var(--color-background)' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>How It Works</h2>
                    <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '2rem' }}>
                        <Step number="1" title="Upload Content" desc="Upload your course PDF or notes." />
                        <Step number="2" title="AI Processing" desc="AI generates a structured learning path." />
                        <Step number="3" title="Master It" desc="Practice with spaced repetition quizzes." />
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, description }) => (
    <Card className="hover-lift" style={{ padding: '2rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>{icon}</div>
        <h3 style={{ marginBottom: '0.75rem', fontSize: '1.25rem' }}>{title}</h3>
        <p style={{ color: 'var(--color-text-secondary)' }}>{description}</p>
    </Card>
);

const Step = ({ number, title, desc }) => (
    <div style={{ flex: 1, minWidth: '250px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div className="flex-center" style={{
            width: '60px', height: '60px',
            borderRadius: '50%', background: 'var(--color-primary)',
            color: 'white', fontWeight: 'bold', fontSize: '1.5rem',
            marginBottom: '1.5rem'
        }}>
            {number}
        </div>
        <h3 style={{ marginBottom: '0.5rem' }}>{title}</h3>
        <p style={{ color: 'var(--color-text-secondary)' }}>{desc}</p>
    </div>
);

export default Landing;
