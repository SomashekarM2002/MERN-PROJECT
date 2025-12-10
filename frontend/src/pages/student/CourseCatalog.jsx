import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { FiBook, FiSearch } from 'react-icons/fi';

const CourseCatalog = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState({ category: '', difficulty: '' });

    useEffect(() => {
        fetchCourses();
    }, [filter]);

    const fetchCourses = async () => {
        try {
            const params = new URLSearchParams();
            if (filter.category) params.append('category', filter.category);
            if (filter.difficulty) params.append('difficulty', filter.difficulty);
            if (search) params.append('search', search);

            const res = await api.get(`/courses?${params}`);
            setCourses(res.data.courses);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching courses:', error);
            setLoading(false);
        }
    };

    const handleEnroll = async (courseId) => {
        try {
            await api.post(`/courses/${courseId}/enroll`);
            alert('Successfully enrolled!');
            fetchCourses();
        } catch (error) {
            alert(error.response?.data?.message || 'Enrollment failed');
        }
    };

    if (loading) {
        return <div className="loading-container"><div className="spinner"></div></div>;
    }

    return (
        <div className="container fade-in">
            <div className="dashboard-header">
                <div>
                    <h1>Course Catalog</h1>
                    <p className="dashboard-subtitle">Explore and enroll in courses</p>
                </div>
            </div>

            <div className="filters card glass" style={{ marginBottom: '2rem', padding: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Search</label>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="Search courses..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Category</label>
                        <select className="form-select" value={filter.category} onChange={(e) => setFilter({ ...filter, category: e.target.value })}>
                            <option value="">All Categories</option>
                            <option value="Programming">Programming</option>
                            <option value="Mathematics">Mathematics</option>
                            <option value="Science">Science</option>
                            <option value="Languages">Languages</option>
                        </select>
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Difficulty</label>
                        <select className="form-select" value={filter.difficulty} onChange={(e) => setFilter({ ...filter, difficulty: e.target.value })}>
                            <option value="">All Levels</option>
                            <option value="beginner">Beginner</option>
                            <option value="intermediate">Intermediate</option>
                            <option value="advanced">Advanced</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="grid grid-3">
                {courses.map((course) => (
                    <div key={course._id} className="card">
                        <h3>{course.title}</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>{course.description}</p>
                        <div className="flex gap-sm" style={{ marginTop: '1rem' }}>
                            <span className="badge badge-primary">{course.category}</span>
                            <span className={`badge badge-${course.difficulty}`}>{course.difficulty}</span>
                        </div>
                        <div className="flex gap-sm" style={{ marginTop: '1.5rem' }}>
                            <Link to={`/student/course/${course._id}`} className="btn btn-primary btn-sm">
                                View Course
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CourseCatalog;
