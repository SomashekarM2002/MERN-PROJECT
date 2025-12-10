import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import { FiBook, FiTrendingUp, FiAward, FiClock } from 'react-icons/fi';
import './StudentDashboard.css';

const StudentDashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState(null);
    const [recentCourses, setRecentCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const [progressRes, coursesRes] = await Promise.all([
                api.get('/progress/my-progress'),
                api.get('/courses')
            ]);

            setStats(progressRes.data.stats);
            const progress = progressRes.data.progress;

            // Get recent courses
            const recent = progress
                .sort((a, b) => new Date(b.lastAccessed) - new Date(a.lastAccessed))
                .slice(0, 4);
            setRecentCourses(recent);

            setLoading(false);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className="container dashboard-container fade-in">
            <div className="dashboard-header">
                <div>
                    <h1 className="dashboard-title">Welcome back, {user.name}! 👋</h1>
                    <p className="dashboard-subtitle">Continue your learning journey</p>
                </div>
                <Link to="/student/courses" className="btn btn-primary">
                    <FiBook />
                    Browse Courses
                </Link>
            </div>

            <div className="stats-grid">
                <div className="stat-card card glass">
                    <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #6366f1 0%, #818cf8 100%)' }}>
                        <FiBook />
                    </div>
                    <div className="stat-content">
                        <div className="stat-value">{stats?.totalCoursesEnrolled || 0}</div>
                        <div className="stat-label">Courses Enrolled</div>
                    </div>
                </div>

                <div className="stat-card card glass">
                    <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)' }}>
                        <FiTrendingUp />
                    </div>
                    <div className="stat-content">
                        <div className="stat-value">{Math.round(stats?.averageProgress || 0)}%</div>
                        <div className="stat-label">Avg. Progress</div>
                    </div>
                </div>

                <div className="stat-card card glass">
                    <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)' }}>
                        <FiAward />
                    </div>
                    <div className="stat-content">
                        <div className="stat-value">{Math.round(stats?.averageScore || 0)}%</div>
                        <div className="stat-label">Avg. Score</div>
                    </div>
                </div>

                <div className="stat-card card glass">
                    <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #ec4899 0%, #f472b6 100%)' }}>
                        <FiClock />
                    </div>
                    <div className="stat-content">
                        <div className="stat-value">{stats?.totalQuizzesTaken || 0}</div>
                        <div className="stat-label">Quizzes Taken</div>
                    </div>
                </div>
            </div>

            <div className="dashboard-section">
                <div className="section-header">
                    <h2>Recent Courses</h2>
                    <Link to="/student/courses" className="view-all-link">View All →</Link>
                </div>

                {recentCourses.length === 0 ? (
                    <div className="empty-state card">
                        <FiBook className="empty-icon" />
                        <h3>No courses yet</h3>
                        <p>Start learning by enrolling in a course</p>
                        <Link to="/student/courses" className="btn btn-primary">
                            Browse Courses
                        </Link>
                    </div>
                ) : (
                    <div className="courses-grid grid grid-2">
                        {recentCourses.map((item) => (
                            <Link
                                key={item._id}
                                to={`/student/course/${item.course._id}`}
                                className="course-card card"
                            >
                                <div className="course-header">
                                    <h3 className="course-title">{item.course.title}</h3>
                                    <span className={`badge badge-${item.currentDifficulty}`}>
                                        {item.currentDifficulty}
                                    </span>
                                </div>
                                <p className="course-description">{item.course.description}</p>

                                <div className="course-stats">
                                    <div className="course-stat">
                                        <span className="stat-label">Progress</span>
                                        <span className="stat-value">{item.overallProgress}%</span>
                                    </div>
                                    <div className="course-stat">
                                        <span className="stat-label">Avg. Score</span>
                                        <span className="stat-value">{item.averageScore}%</span>
                                    </div>
                                </div>

                                <div className="progress-bar">
                                    <div
                                        className="progress-fill"
                                        style={{ width: `${item.overallProgress}%` }}
                                    ></div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default StudentDashboard;
