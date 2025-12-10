import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { FiUsers, FiTrendingUp, FiAward } from 'react-icons/fi';

const Analytics = () => {
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAnalytics();
    }, []);

    const fetchAnalytics = async () => {
        try {
            const res = await api.get('/progress/analytics');
            setAnalytics(res.data.analytics);
            setLoading(false);
        } catch (error) {
            console.error('Error:', error);
            setLoading(false);
        }
    };

    if (loading) return <div className="loading-container"><div className="spinner"></div></div>;
    if (!analytics) return <div className="container"><h2>No analytics available</h2></div>;

    return (
        <div className="container fade-in">
            <h1 style={{ marginBottom: '2rem' }}>Analytics Dashboard</h1>

            <h2 style={{ marginBottom: '1rem' }}>Overview</h2>
            <div className="stats-grid" style={{ marginBottom: '3rem' }}>
                <div className="card glass">
                    <div className="flex items-center gap-md">
                        <FiUsers style={{ fontSize: '2rem', color: 'var(--primary-light)' }} />
                        <div>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Total Students</p>
                            <h3>{analytics.overview.totalStudents}</h3>
                        </div>
                    </div>
                </div>

                <div className="card glass">
                    <div className="flex items-center gap-md">
                        <FiAward style={{ fontSize: '2rem', color: 'var(--success)' }} />
                        <div>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Total Courses</p>
                            <h3>{analytics.overview.totalCourses}</h3>
                        </div>
                    </div>
                </div>

                <div className="card glass">
                    <div className="flex items-center gap-md">
                        <FiTrendingUp style={{ fontSize: '2rem', color: 'var(--warning)' }} />
                        <div>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Total Enrollments</p>
                            <h3>{analytics.overview.totalEnrollments}</h3>
                        </div>
                    </div>
                </div>

                <div className="card glass">
                    <div className="flex items-center gap-md">
                        <FiTrendingUp style={{ fontSize: '2rem', color: 'var(--secondary)' }} />
                        <div>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Avg. Courses/Student</p>
                            <h3>{analytics.overview.averageCoursesPerStudent}</h3>
                        </div>
                    </div>
                </div>
            </div>

            <h2 style={{ marginBottom: '1rem' }}>Performance Metrics</h2>
            <div className="grid grid-3" style={{ marginBottom: '3rem' }}>
                <div className="card glass">
                    <h4>Average Progress</h4>
                    <p style={{ fontSize: 'var(--font-size-3xl)', fontWeight: '800', color: 'var(--success)', margin: '1rem 0' }}>
                        {analytics.performance.averageProgress}%
                    </p>
                    <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${analytics.performance.averageProgress}%` }}></div>
                    </div>
                </div>

                <div className="card glass">
                    <h4>Average Score</h4>
                    <p style={{ fontSize: 'var(--font-size-3xl)', fontWeight: '800', color: 'var(--warning)', margin: '1rem 0' }}>
                        {analytics.performance.averageScore}%
                    </p>
                    <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${analytics.performance.averageScore}%` }}></div>
                    </div>
                </div>

                <div className="card glass">
                    <h4>Total Quiz Attempts</h4>
                    <p style={{ fontSize: 'var(--font-size-3xl)', fontWeight: '800', color: 'var(--primary-light)', margin: '1rem 0' }}>
                        {analytics.performance.totalQuizAttempts}
                    </p>
                </div>
            </div>

            <h2 style={{ marginBottom: '1rem' }}>Difficulty Distribution</h2>
            <div className="grid grid-3" style={{ marginBottom: '3rem' }}>
                <div className="card">
                    <div className="flex justify-between items-center">
                        <h4>Easy</h4>
                        <span className="badge badge-easy">
                            {analytics.difficultyDistribution.easy} students
                        </span>
                    </div>
                </div>

                <div className="card">
                    <div className="flex justify-between items-center">
                        <h4>Medium</h4>
                        <span className="badge badge-medium">
                            {analytics.difficultyDistribution.medium} students
                        </span>
                    </div>
                </div>

                <div className="card">
                    <div className="flex justify-between items-center">
                        <h4>Hard</h4>
                        <span className="badge badge-hard">
                            {analytics.difficultyDistribution.hard} students
                        </span>
                    </div>
                </div>
            </div>

            <h2 style={{ marginBottom: '1rem' }}>Recent Activity</h2>
            <div className="card">
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid var(--border-color)' }}>
                                <th style={{ padding: '1rem', textAlign: 'left' }}>Student</th>
                                <th style={{ padding: '1rem', textAlign: 'left' }}>Course</th>
                                <th style={{ padding: '1rem', textAlign: 'center' }}>Progress</th>
                                <th style={{ padding: '1rem', textAlign: 'center' }}>Avg. Score</th>
                                <th style={{ padding: '1rem', textAlign: 'center' }}>Difficulty</th>
                            </tr>
                        </thead>
                        <tbody>
                            {analytics.recentActivity.map((item, idx) => (
                                <tr key={idx} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                    <td style={{ padding: '1rem' }}>{item.student?.name || 'N/A'}</td>
                                    <td style={{ padding: '1rem' }}>{item.course?.title || 'N/A'}</td>
                                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                                        <span className="badge badge-success">{item.overallProgress}%</span>
                                    </td>
                                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                                        <span className="badge badge-warning">{item.averageScore}%</span>
                                    </td>
                                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                                        <span className={`badge badge-${item.currentDifficulty}`}>
                                            {item.currentDifficulty}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
