import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { FiEdit, FiTrash2, FiPlus } from 'react-icons/fi';

const ManageQuizzes = () => {
    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchQuizzes();
    }, []);

    const fetchQuizzes = async () => {
        try {
            // Get all courses first, then get quizzes for each
            const coursesRes = await api.get('/courses');
            const courses = coursesRes.data.courses;

            let allQuizzes = [];
            for (const course of courses) {
                try {
                    const quizzesRes = await api.get(`/quizzes/course/${course._id}`);
                    const quizzesWithCourse = quizzesRes.data.quizzes.map(q => ({
                        ...q,
                        courseName: course.title
                    }));
                    allQuizzes = [...allQuizzes, ...quizzesWithCourse];
                } catch (err) {
                    console.log('No quizzes for course:', course.title);
                }
            }

            setQuizzes(allQuizzes);
            setLoading(false);
        } catch (error) {
            console.error('Error:', error);
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this quiz?')) return;

        try {
            await api.delete(`/quizzes/${id}`);
            fetchQuizzes();
        } catch (error) {
            alert('Failed to delete quiz');
        }
    };

    if (loading) return <div className="loading-container"><div className="spinner"></div></div>;

    return (
        <div className="container fade-in">
            <div className="dashboard-header">
                <div>
                    <h1>Manage Quizzes</h1>
                    <p className="dashboard-subtitle">Create and manage all quizzes</p>
                </div>
                <Link to="/admin/quizzes/new" className="btn btn-primary">
                    <FiPlus />
                    New Quiz
                </Link>
            </div>

            <div className="grid grid-2">
                {quizzes.map((quiz) => (
                    <div key={quiz._id} className="card">
                        <h3>{quiz.title}</h3>
                        <p style={{ color: 'var(--text-secondary)', margin: '0.5rem 0' }}>
                            {quiz.description}
                        </p>
                        <p style={{ color: 'var(--text-muted)', fontSize: 'var(--font-size-sm)', margin: '0.5rem 0' }}>
                            Course: {quiz.courseName}
                        </p>

                        <div className="flex gap-sm" style={{ margin: '1rem 0' }}>
                            <span className={`badge badge-${quiz.difficulty}`}>{quiz.difficulty}</span>
                            <span className="badge badge-secondary">{quiz.questions?.length || 0} questions</span>
                            <span className="badge badge-primary">{quiz.timeLimit} mins</span>
                        </div>

                        <div className="flex gap-sm">
                            <Link
                                to={`/admin/quizzes/edit/${quiz._id}`}
                                className="btn btn-secondary btn-sm"
                            >
                                <FiEdit />
                                Edit
                            </Link>
                            <button
                                onClick={() => handleDelete(quiz._id)}
                                className="btn btn-danger btn-sm"
                            >
                                <FiTrash2 />
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {quizzes.length === 0 && (
                <div className="empty-state card">
                    <h3>No quizzes yet</h3>
                    <p>Create your first quiz to get started</p>
                    <Link to="/admin/quizzes/new" className="btn btn-primary">
                        <FiPlus />
                        Create Quiz
                    </Link>
                </div>
            )}
        </div>
    );
};

export default ManageQuizzes;
