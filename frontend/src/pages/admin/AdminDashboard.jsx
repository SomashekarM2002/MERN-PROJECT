import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import { FiBook, FiUsers, FiFileText, FiTrendingUp } from 'react-icons/fi';

const AdminDashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const [coursesRes, analyticsRes] = await Promise.all([
                api.get('/courses'),
                api.get('/progress/analytics')
            ]);

            const courses = coursesRes.data.courses;
            const analytics = analyticsRes.data.analytics;

            setStats({
                totalCourses: courses.length,
                totalStudents: analytics.overview.totalStudents,
                totalEnrollments: analytics.overview.totalEnrollments,
                avgProgress: analytics.performance.averageProgress,
                avgScore: analytics.performance.averageScore,
                totalQuizAttempts: analytics.performance.totalQuizAttempts
            });

            setLoading(false);
        } catch (error) {
            console.error('Error:', error);
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="loading-container"><div className="spinner"></div></div>;
    }

    return (
        <div className="container dashboard-container fade-in">
            <div className="dashboard-header">
                <div>
                    <h1 className="dashboard-title">Admin Dashboard</h1>
                    <p className="dashboard-subtitle">Welcome, {user.name}</p>
                </div>
                <div className="flex gap-md">
                    <Link to="/admin/courses/new" className="btn btn-primary">
                        <FiBook />
                        New Course
                    </Link>
                    <Link to="/admin/quizzes/new" className="btn btn-secondary">
                        <FiFileText />
                        New Quiz
                    </Link>
                </div>
            </div>

            <div className="stats-grid">
                <div className="stat-card card glass">
                    <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #6366f1 0%, #818cf8 100%)' }}>
                        <FiBook />
                    </div>
                    <div className="stat-content">
                        <div className="stat-value">{stats?.totalCourses || 0}</div>
                        <div className="stat-label">Total Courses</div>
                    </div>
                </div>

                <div className="stat-card card glass">
                    <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)' }}>
                        <FiUsers />
                    </div>
                    <div className="stat-content">
                        <div className="stat-value">{stats?.totalStudents || 0}</div>
                        <div className="stat-label">Total Students</div>
                    </div>
                </div>

                <div className="stat-card card glass">
                    <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)' }}>
                        <FiFileText />
                    </div>
                    <div className="stat-content">
                        <div className="stat-value">{stats?.totalEnrollments || 0}</div>
                        <div className="stat-label">Total Enrollments</div>
                    </div>
                </div>

                <div className="stat-card card glass">
                    <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #ec4899 0%, #f472b6 100%)' }}>
                        <FiTrendingUp />
                    </div>
                    <div className="stat-content">
                        <div className="stat-value">{stats?.avgProgress || 0}%</div>
                        <div className="stat-label">Avg. Progress</div>
                    </div>
                </div>
            </div>

            <div className="grid grid-2" style={{ marginTop: '2rem' }}>
                <Link to="/admin/courses" className="card" style={{ textDecoration: 'none' }}>
                    <div className="flex items-center gap-md">
                        <div style={{ fontSize: '3rem' }}>📚</div>
                        <div>
                            <h3>Manage Courses</h3>
                            <p style={{ color: 'var(--text-muted)', margin: '0.5rem 0' }}>
                                Create, edit, and manage all courses
                            </p>
                        </div>
                    </div>
                </Link>

                <Link to="/admin/quizzes" className="card" style={{ textDecoration: 'none' }}>
                    <div className="flex items-center gap-md">
                        <div style={{ fontSize: '3rem' }}>📝</div>
                        <div>
                            <h3>Manage Quizzes</h3>
                            <p style={{ color: 'var(--text-muted)', margin: '0.5rem 0' }}>
                                Create, edit, and manage all quizzes
                            </p>
                        </div>
                    </div>
                </Link>

                <Link to="/admin/analytics" className="card" style={{ textDecoration: 'none' }}>
                    <div className="flex items-center gap-md">
                        <div style={{ fontSize: '3rem' }}>📊</div>
                        <div>
                            <h3>Analytics</h3>
                            <p style={{ color: 'var(--text-muted)', margin: '0.5rem 0' }}>
                                View detailed student performance analytics
                            </p>
                        </div>
                    </div>
                </Link>

                <div className="card glass">
                    <div className="flex items-center gap-md">
                        <div style={{ fontSize: '3rem' }}>🎯</div>
                        <div>
                            <h3>Performance Metrics</h3>
                            <p style={{ color: 'var(--text-muted)', margin: '0.5rem 0' }}>
                                Avg. Score: <strong style={{ color: 'var(--primary-light)' }}>{stats?.avgScore || 0}%</strong>
                            </p>
                            <p style={{ color: 'var(--text-muted)', margin: 0 }}>
                                Quiz Attempts: <strong style={{ color: 'var(--primary-light)' }}>{stats?.totalQuizAttempts || 0}</strong>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
