import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Auth Pages
import Login from './pages/Login';
import Register from './pages/Register';

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard';
import CourseCatalog from './pages/student/CourseCatalog';
import CourseView from './pages/student/CourseView';
import TakeQuiz from './pages/student/TakeQuiz';
import QuizResults from './pages/student/QuizResults';
import MyProgress from './pages/student/MyProgress';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageCourses from './pages/admin/ManageCourses';
import CourseForm from './pages/admin/CourseForm';
import ManageQuizzes from './pages/admin/ManageQuizzes';
import QuizForm from './pages/admin/QuizForm';
import Analytics from './pages/admin/Analytics';

import './index.css';

function AppRoutes() {
    const { isAuthenticated, isAdmin } = useAuth();

    return (
        <>
            {isAuthenticated() && <Navbar />}
            <Routes>
                {/* Public Routes */}
                <Route
                    path="/login"
                    element={isAuthenticated() ? <Navigate to={isAdmin() ? "/admin/dashboard" : "/student/dashboard"} /> : <Login />}
                />
                <Route
                    path="/register"
                    element={isAuthenticated() ? <Navigate to={isAdmin() ? "/admin/dashboard" : "/student/dashboard"} /> : <Register />}
                />

                {/* Student Routes */}
                <Route
                    path="/student/dashboard"
                    element={
                        <ProtectedRoute>
                            <StudentDashboard />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/student/courses"
                    element={
                        <ProtectedRoute>
                            <CourseCatalog />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/student/course/:id"
                    element={
                        <ProtectedRoute>
                            <CourseView />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/student/quiz/:id"
                    element={
                        <ProtectedRoute>
                            <TakeQuiz />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/student/quiz/:id/results"
                    element={
                        <ProtectedRoute>
                            <QuizResults />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/student/progress"
                    element={
                        <ProtectedRoute>
                            <MyProgress />
                        </ProtectedRoute>
                    }
                />

                {/* Admin Routes */}
                <Route
                    path="/admin/dashboard"
                    element={
                        <ProtectedRoute requireAdmin>
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/courses"
                    element={
                        <ProtectedRoute requireAdmin>
                            <ManageCourses />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/courses/new"
                    element={
                        <ProtectedRoute requireAdmin>
                            <CourseForm />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/courses/edit/:id"
                    element={
                        <ProtectedRoute requireAdmin>
                            <CourseForm />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/quizzes"
                    element={
                        <ProtectedRoute requireAdmin>
                            <ManageQuizzes />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/quizzes/new"
                    element={
                        <ProtectedRoute requireAdmin>
                            <QuizForm />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/quizzes/edit/:id"
                    element={
                        <ProtectedRoute requireAdmin>
                            <QuizForm />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/analytics"
                    element={
                        <ProtectedRoute requireAdmin>
                            <Analytics />
                        </ProtectedRoute>
                    }
                />

                {/* Default Route */}
                <Route
                    path="/"
                    element={
                        isAuthenticated()
                            ? <Navigate to={isAdmin() ? "/admin/dashboard" : "/student/dashboard"} />
                            : <Navigate to="/login" />
                    }
                />
            </Routes>
        </>
    );
}

function App() {
    return (
        <Router>
            <AuthProvider>
                <AppRoutes />
            </AuthProvider>
        </Router>
    );
}

export default App;
