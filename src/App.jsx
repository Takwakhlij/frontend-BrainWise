import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import { Layout } from './components/layout/Layout';
import ErrorBoundary from './components/ui/ErrorBoundary';

// Pages
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import StudentDashboard from './pages/StudentDashboard';
import CourseView from './pages/CourseView';
import Quiz from './pages/Quiz';
import TeacherDashboard from './pages/TeacherDashboard';
import Analytics from './pages/Analytics';
import Chatbot from './pages/Chatbot';

const DashboardRedirect = () => {
  const { user } = useAppContext();
  return <Navigate to={`/app/${user.role}`} replace />;
};

function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/auth" element={<Auth />} />

            <Route path="/app" element={<Layout />}>
              <Route index element={<DashboardRedirect />} />
              <Route path="student" element={<StudentDashboard />} />
              <Route path="courses" element={<StudentDashboard />} />
              <Route path="course/:id" element={<CourseView />} />
              <Route path="quiz/:courseId/:moduleId" element={<Quiz />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="chat" element={<Chatbot />} />

              <Route path="teacher" element={<TeacherDashboard />} />
              {/* Quiz Generator route could reuse TeacherDashboard or be separate */}
              <Route path="quiz-generator" element={<TeacherDashboard />} />
            </Route>
          </Routes>
        </ErrorBoundary>
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;
