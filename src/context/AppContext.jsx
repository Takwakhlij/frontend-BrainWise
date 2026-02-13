import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    // Load user from localStorage if available
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('brainwise_user');
        return savedUser ? JSON.parse(savedUser) : {
            name: 'Alex Johnson',
            email: 'alex@student.com',
            role: 'student', // 'student' | 'teacher'
            avatar: 'https://ui-avatars.com/api/?name=Alex+Johnson&background=2563EB&color=fff',
            streak: 12
        };
    });

    // Save user to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem('brainwise_user', JSON.stringify(user));
    }, [user]);

    const [courses, setCourses] = useState([
        {
            id: 1,
            title: 'Machine Learning Basics',
            progress: 70,
            totalModules: 10,
            completedModules: 7,
            score: 85,
            lastAccessed: '2 mins ago',
            image: 'https://placehold.co/600x400/2563EB/FFFFFF?text=ML'
        },
        {
            id: 2,
            title: 'Python for Data Science',
            progress: 45,
            totalModules: 12,
            completedModules: 5,
            score: 78,
            lastAccessed: '2 hours ago',
            image: 'https://placehold.co/600x400/7C3AED/FFFFFF?text=Python'
        }
    ]);

    const toggleRole = () => {
        setUser(prev => ({
            ...prev,
            role: prev.role === 'student' ? 'teacher' : 'student',
            name: prev.role === 'student' ? 'Prof. Sarah Wilson' : 'Alex Johnson',
            email: prev.role === 'student' ? 'sarah@university.edu' : 'alex@student.com'
        }));
    };

    const uploadCourse = async (file) => {
        // Simulate API call / Logic
        return new Promise((resolve) => {
            setTimeout(() => {
                const newCourse = {
                    id: courses.length + 1,
                    title: file.name.replace(/\.[^/.]+$/, ""),
                    progress: 0,
                    totalModules: 5,
                    completedModules: 0,
                    score: 0,
                    lastAccessed: 'Just now',
                    image: `https://placehold.co/600x400/10B981/FFFFFF?text=${file.name.substring(0, 3)}`
                };
                setCourses([newCourse, ...courses]);
                resolve(newCourse);
            }, 1500);
        });
    };

    const updateCourseProgress = (courseId, scoreIncrement) => {
        setCourses(prev => prev.map(c => {
            if (c.id === courseId) {
                return {
                    ...c,
                    progress: Math.min(100, c.progress + 10),
                    completedModules: Math.min(c.totalModules, c.completedModules + 1),
                    score: Math.round((c.score * c.completedModules + scoreIncrement) / (c.completedModules + 1))
                };
            }
            return c;
        }));
    };

    const logout = () => {
        localStorage.removeItem('brainwise_user');
        setUser({
            name: 'Alex Johnson',
            email: 'alex@student.com',
            role: 'student',
            avatar: 'https://ui-avatars.com/api/?name=Alex+Johnson&background=2563EB&color=fff',
            streak: 12
        });
    };

    return (
        <AppContext.Provider value={{ user, setUser, toggleRole, courses, uploadCourse, updateCourseProgress, logout }}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => useContext(AppContext);
