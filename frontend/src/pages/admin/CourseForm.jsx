import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import { FiPlus, FiTrash2 } from 'react-icons/fi';

const CourseForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = !!id;

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'Programming',
        difficulty: 'beginner',
        lessons: []
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isEdit) {
            fetchCourse();
        }
    }, [id]);

    const fetchCourse = async () => {
        try {
            const res = await api.get(`/courses/${id}`);
            setFormData(res.data.course);
        } catch (error) {
            alert('Failed to fetch course');
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const addLesson = () => {
        setFormData({
            ...formData,
            lessons: [
                ...formData.lessons,
                { title: '', content: '', order: formData.lessons.length + 1, duration: '10 mins' }
            ]
        });
    };

    const updateLesson = (index, field, value) => {
        const newLessons = [...formData.lessons];
        newLessons[index][field] = value;
        setFormData({ ...formData, lessons: newLessons });
    };

    const removeLesson = (index) => {
        const newLessons = formData.lessons.filter((_, i) => i !== index);
        const reorderedLessons = newLessons.map((lesson, idx) => ({
            ...lesson,
            order: idx + 1
        }));
        setFormData({ ...formData, lessons: reorderedLessons });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (isEdit) {
                await api.put(`/courses/${id}`, formData);
                alert('Course updated successfully!');
            } else {
                await api.post('/courses', formData);
                alert('Course created successfully!');
            }
            navigate('/admin/courses');
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to save course');
            setLoading(false);
        }
    };

    return (
        <div className="container fade-in">
            <h1>{isEdit ? 'Edit Course' : 'Create New Course'}</h1>

            <form onSubmit={handleSubmit} className="card" style={{ marginTop: '2rem' }}>
                <div className="form-group">
                    <label className="form-label">Course Title</label>
                    <input
                        type="text"
                        name="title"
                        className="form-input"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Description</label>
                    <textarea
                        name="description"
                        className="form-textarea"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="grid grid-2">
                    <div className="form-group">
                        <label className="form-label">Category</label>
                        <select name="category" className="form-select" value={formData.category} onChange={handleChange}>
                            <option value="Programming">Programming</option>
                            <option value="Mathematics">Mathematics</option>
                            <option value="Science">Science</option>
                            <option value="Languages">Languages</option>
                            <option value="Business">Business</option>
                            <option value="Arts">Arts</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Difficulty</label>
                        <select name="difficulty" className="form-select" value={formData.difficulty} onChange={handleChange}>
                            <option value="beginner">Beginner</option>
                            <option value="intermediate">Intermediate</option>
                            <option value="advanced">Advanced</option>
                        </select>
                    </div>
                </div>

                <div style={{ marginTop: '2rem' }}>
                    <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
                        <h3>Lessons</h3>
                        <button type="button" onClick={addLesson} className="btn btn-secondary btn-sm">
                            <FiPlus />
                            Add Lesson
                        </button>
                    </div>

                    {formData.lessons.map((lesson, index) => (
                        <div key={index} className="card glass" style={{ marginBottom: '1rem', padding: '1.5rem' }}>
                            <div className="flex justify-between items-center" style={{ marginBottom: '1rem' }}>
                                <h4>Lesson {index + 1}</h4>
                                <button
                                    type="button"
                                    onClick={() => removeLesson(index)}
                                    className="btn btn-danger btn-sm"
                                >
                                    <FiTrash2 />
                                </button>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Lesson Title</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={lesson.title}
                                    onChange={(e) => updateLesson(index, 'title', e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Content</label>
                                <textarea
                                    className="form-textarea"
                                    value={lesson.content}
                                    onChange={(e) => updateLesson(index, 'content', e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">YouTube Video URL (Optional)</label>
                                <input
                                    type="url"
                                    className="form-input"
                                    value={lesson.videoUrl || ''}
                                    onChange={(e) => updateLesson(index, 'videoUrl', e.target.value)}
                                    placeholder="https://www.youtube.com/watch?v=..."
                                />
                                <small style={{ color: 'var(--text-muted)', display: 'block', marginTop: '0.5rem' }}>
                                    Paste a YouTube video URL to embed a video in this lesson
                                </small>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Duration</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={lesson.duration}
                                    onChange={(e) => updateLesson(index, 'duration', e.target.value)}
                                    placeholder="e.g., 15 mins"
                                />
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex gap-md justify-end" style={{ marginTop: '2rem' }}>
                    <button
                        type="button"
                        onClick={() => navigate('/admin/courses')}
                        className="btn btn-secondary"
                    >
                        Cancel
                    </button>
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? 'Saving...' : isEdit ? 'Update Course' : 'Create Course'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CourseForm;
