import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { FiEdit, FiTrash2, FiPlus } from 'react-icons/fi';

const ManageCourses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        try {
            const res = await api.get('/courses');
            setCourses(res.data.courses);
            setLoading(false);
        } catch (error) {
            console.error('Error:', error);
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this course?')) return;

        try {
            await api.delete(`/courses/${id}`);
            fetchCourses();
        } catch (error) {
            alert('Failed to delete course');
        }
    };

    if (loading) return <div className="loading-container"><div className="spinner"></div></div>;

    return (
        <div className="container fade-in">
            <div className="dashboard-header">
                <div>
                    <h1>Manage Courses</h1>
                    <p className="dashboard-subtitle">Create and manage all courses</p>
                </div>
                <Link to="/admin/courses/new" className="btn btn-primary">
                    <FiPlus />
                    New Course
                </Link>
            </div>

            <div className="grid grid-2">
                {courses.map((course) => (
                    <div key={course._id} className="card">
                        <div className="flex justify-between items-start" style={{ marginBottom: '1rem' }}>
                            <div style={{ flex: 1 }}>
                                <h3>{course.title}</h3>
                                <p style={{ color: 'var(--text-secondary)', margin: '0.5rem 0' }}>
                                    {course.description}
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-sm" style={{ marginBottom: '1rem' }}>
                            <span className="badge badge-primary">{course.category}</span>
                            <span className={`badge badge-${course.difficulty}`}>{course.difficulty}</span>
                            <span className="badge badge-secondary">{course.lessons?.length || 0} lessons</span>
                            <span className="badge badge-success">{course.enrolledCount} enrolled</span>
                        </div>

                        <div className="flex gap-sm">
                            <Link
                                to={`/admin/courses/edit/${course._id}`}
                                className="btn btn-secondary btn-sm"
                            >
                                <FiEdit />
                                Edit
                            </Link>
                            <button
                                onClick={() => handleDelete(course._id)}
                                className="btn btn-danger btn-sm"
                            >
                                <FiTrash2 />
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {courses.length === 0 && (
                <div className="empty-state card">
                    <h3>No courses yet</h3>
                    <p>Create your first course to get started</p>
                    <Link to="/admin/courses/new" className="btn btn-primary">
                        <FiPlus />
                        Create Course
                    </Link>
                </div>
            )}
        </div>
    );
};

export default ManageCourses;
