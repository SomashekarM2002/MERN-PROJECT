import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { FiBook, FiTrendingUp } from 'react-icons/fi';

const MyProgress = () => {
    const [progress, setProgress] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProgress();
    }, []);

    const fetchProgress = async () => {
        try {
            const res = await api.get('/progress/my-progress');
            setProgress(res.data.progress);
            setStats(res.data.stats);
            setLoading(false);
        } catch (error) {
            console.error('Error:', error);
            setLoading(false);
        }
    };

    if (loading) return <div className="loading-container"><div className="spinner"></div></div>;

    return (
        <div className="container fade-in">
            <h1 style={{ marginBottom: '2rem' }}>My Progress</h1>

            {stats && (
                <div className="stats-grid" style={{ marginBottom: '3rem' }}>
                    <div className="card glass">
                        <h4>Courses Enrolled</h4>
                        <p style={{ fontSize: 'var(--font-size-3xl)', fontWeight: '800', color: 'var(--primary-light)' }}>
                            {stats.totalCoursesEnrolled}
                        </p>
                    </div>
                    <div className="card glass">
                        <h4>Avg. Progress</h4>
                        <p style={{ fontSize: 'var(--font-size-3xl)', fontWeight: '800', color: 'var(--success)' }}>
                            {Math.round(stats.averageProgress)}%
                        </p>
                    </div>
                    <div className="card glass">
                        <h4>Avg. Score</h4>
                        <p style={{ fontSize: 'var(--font-size-3xl)', fontWeight: '800', color: 'var(--warning)' }}>
                            {Math.round(stats.averageScore)}%
                        </p>
                    </div>
                    <div className="card glass">
                        <h4>Quizzes Taken</h4>
                        <p style={{ fontSize: 'var(--font-size-3xl)', fontWeight: '800', color: 'var(--secondary)' }}>
                            {stats.totalQuizzesTaken}
                        </p>
                    </div>
                </div>
            )}

            <h2 style={{ marginBottom: '1.5rem' }}>Course Progress</h2>
            <div className="grid grid-2">
                {progress.map((item) => (
                    <Link key={item._id} to={`/student/course/${item.course._id}`} className="card">
                        <h3>{item.course.title}</h3>
                        <p style={{ color: 'var(--text-secondary)', margin: '0.5rem 0' }}>{item.course.description}</p>

                        <div className="flex gap-md" style={{ margin: '1rem 0' }}>
                            <span className={`badge badge-${item.currentDifficulty}`}>{item.currentDifficulty}</span>
                            <span className="badge badge-primary">{item.course.category}</span>
                        </div>

                        <div style={{ marginBottom: '1rem' }}>
                            <div className="flex justify-between" style={{ marginBottom: '0.5rem' }}>
                                <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-muted)' }}>Progress</span>
                                <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: '700' }}>{item.overallProgress}%</span>
                            </div>
                            <div className="progress-bar">
                                <div className="progress-fill" style={{ width: `${item.overallProgress}%` }}></div>
                            </div>
                        </div>

                        <div className="flex justify-between">
                            <div>
                                <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)', margin: 0 }}>Avg. Score</p>
                                <p style={{ fontWeight: '700', color: 'var(--primary-light)', margin: 0 }}>{item.averageScore}%</p>
                            </div>
                            <div>
                                <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)', margin: 0 }}>Quizzes</p>
                                <p style={{ fontWeight: '700', color: 'var(--primary-light)', margin: 0 }}>{item.quizAttempts.length}</p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default MyProgress;
