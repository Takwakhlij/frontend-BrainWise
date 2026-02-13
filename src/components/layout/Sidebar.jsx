import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, BookOpen, BarChart2, MessageSquare, LogOut, GraduationCap, FileQuestion } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

export const Sidebar = () => {
    const { user, logout } = useAppContext();
    const navigate = useNavigate();
    const isStudent = user.role === 'student';

    const handleLogout = () => {
        logout();
        navigate('/auth');
    };

    const navItems = isStudent ? [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/app/student' },
        { icon: BookOpen, label: 'My Courses', path: '/app/courses' },
        { icon: BarChart2, label: 'Analytics', path: '/app/analytics' },
        { icon: MessageSquare, label: 'AI Tutor', path: '/app/chat' },
    ] : [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/app/teacher' },
        { icon: FileQuestion, label: 'Quiz Generator', path: '/app/quiz-generator' },
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="logo">
                    <GraduationCap size={28} />
                    <span>BrainWise</span>
                </div>
            </div>

            <nav className="sidebar-nav">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                    </NavLink>
                ))}

                <div style={{ marginTop: 'auto' }}>
                    <button
                        onClick={handleLogout}
                        className="nav-item nav-item-danger"
                        style={{ width: '100%', border: 'none', background: 'none', cursor: 'pointer' }}
                    >
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </div>
            </nav>
        </aside>
    );
};
