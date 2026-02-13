import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { GraduationCap, Mail, Lock, User } from 'lucide-react';

const Auth = () => {
    const navigate = useNavigate();
    const { user, setUser } = useAppContext();
    const [isLogin, setIsLogin] = useState(true);

    const handleRoleToggle = () => {
        // Toggle role logic remains same
        const newRole = user.role === 'student' ? 'teacher' : 'student';
        const newName = newRole === 'student' ? 'Alex Johnson' : 'Prof. Sarah Wilson';
        setUser({ ...user, role: newRole, name: newName });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);

        if (!isLogin) {
            const name = formData.get('name');
            if (name) {
                setUser(prev => ({ ...prev, name: name }));
            }
        }

        navigate(`/app/${user.role}`);
    };

    return (
        <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
            {/* Left Side - Illustration */}
            <div className="animate-gradient" style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                flexDirection: 'column',
                padding: '3rem',
                position: 'relative',
                minWidth: '300px'
            }}>
                <div className="animate-float" style={{ textAlign: 'center' }}>
                    <GraduationCap size={120} style={{ marginBottom: '2rem' }} />
                    <h1 style={{ fontSize: '3rem', color: 'white' }}>Unlock Your Potential</h1>
                    <p style={{ fontSize: '1.25rem', opacity: 0.9, marginTop: '1rem', maxWidth: '400px' }}>
                        Join thousands of students mastering complex topics in less time with AI.
                    </p>
                </div>

                {/* Pattern overlay */}
                <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundImage: 'radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)',
                    backgroundSize: '30px 30px', opacity: 0.3
                }} />
            </div>

            {/* Right Side - Form */}
            <div style={{
                flex: 1,
                background: 'var(--color-surface)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '2rem'
            }}>
                <div style={{ width: '100%', maxWidth: '400px' }}>
                    <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
                        <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
                            {isLogin ? 'Welcome Back' : 'Create Account'}
                        </h2>
                        <p style={{ color: 'var(--color-text-secondary)' }}>
                            Please enter your details to continue
                        </p>
                    </div>

                    {/* Role Toggle for Demo */}
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
                        <div style={{
                            background: 'var(--color-background)',
                            padding: '0.25rem', borderRadius: 'var(--radius-md)',
                            display: 'flex', gap: '0.5rem'
                        }}>
                            <button
                                onClick={() => user.role !== 'student' && handleRoleToggle()}
                                style={{
                                    padding: '0.5rem 1.5rem',
                                    borderRadius: 'calc(var(--radius-md) - 2px)',
                                    background: user.role === 'student' ? 'white' : 'transparent',
                                    boxShadow: user.role === 'student' ? 'var(--shadow-sm)' : 'none',
                                    fontWeight: user.role === 'student' ? 600 : 400,
                                    transition: 'all 0.2s'
                                }}>
                                Student
                            </button>
                            <button
                                onClick={() => user.role !== 'teacher' && handleRoleToggle()}
                                style={{
                                    padding: '0.5rem 1.5rem',
                                    borderRadius: 'calc(var(--radius-md) - 2px)',
                                    background: user.role === 'teacher' ? 'white' : 'transparent',
                                    boxShadow: user.role === 'teacher' ? 'var(--shadow-sm)' : 'none',
                                    fontWeight: user.role === 'teacher' ? 600 : 400,
                                    transition: 'all 0.2s'
                                }}>
                                Teacher
                            </button>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        {!isLogin && (
                            <div className="input-group animate-fade-in">
                                <label className="input-label">Full Name</label>
                                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                                    <User size={18} style={{ position: 'absolute', left: '12px', color: 'var(--color-text-light)' }} />
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="John Doe"
                                        className="input-field"
                                        style={{ paddingLeft: '40px', width: '100%' }}
                                        required
                                    />
                                </div>
                            </div>
                        )}

                        <div className="input-group">
                            <label className="input-label">Email Address</label>
                            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                                <Mail size={18} style={{ position: 'absolute', left: '12px', color: 'var(--color-text-light)' }} />
                                <input type="email" name="email" placeholder="you@example.com" className="input-field" style={{ paddingLeft: '40px', width: '100%' }} defaultValue={user.email} />
                            </div>
                        </div>

                        <div className="input-group">
                            <label className="input-label">Password</label>
                            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                                <Lock size={18} style={{ position: 'absolute', left: '12px', color: 'var(--color-text-light)' }} />
                                <input type="password" placeholder="••••••••" className="input-field" style={{ paddingLeft: '40px', width: '100%' }} />
                            </div>
                        </div>

                        <Button type="submit" className="btn-full" style={{ marginTop: '1rem' }}>
                            {isLogin ? 'Sign In' : 'Sign Up'}
                        </Button>
                    </form>

                    <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem' }}>
                        <span style={{ color: 'var(--color-text-secondary)' }}>
                            {isLogin ? "Don't have an account? " : "Already have an account? "}
                        </span>
                        <button
                            onClick={() => setIsLogin(!isLogin)}
                            style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                            {isLogin ? 'Sign Up' : 'Sign In'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Auth;
