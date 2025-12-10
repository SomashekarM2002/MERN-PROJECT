import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import { FiPlus, FiTrash2 } from 'react-icons/fi';

const QuizForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = !!id;

    const [courses, setCourses] = useState([]);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        course: '',
        difficulty: 'medium',
        timeLimit: 30,
        passingScore: 60,
        questions: []
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchCourses();
        if (isEdit) {
            fetchQuiz();
        }
    }, [id]);

    const fetchCourses = async () => {
        try {
            const res = await api.get('/courses');
            setCourses(res.data.courses);
        } catch (error) {
            console.error('Error fetching courses:', error);
        }
    };

    const fetchQuiz = async () => {
        try {
            const res = await api.get(`/quizzes/${id}`);
            setFormData(res.data.quiz);
        } catch (error) {
            alert('Failed to fetch quiz');
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const addQuestion = () => {
        setFormData({
            ...formData,
            questions: [
                ...formData.questions,
                {
                    questionText: '',
                    type: 'multiple-choice',
                    options: [
                        { text: '', isCorrect: false },
                        { text: '', isCorrect: false },
                        { text: '', isCorrect: false },
                        { text: '', isCorrect: false }
                    ],
                    correctAnswer: '',
                    points: 1,
                    difficulty: 'medium',
                    explanation: ''
                }
            ]
        });
    };

    const updateQuestion = (index, field, value) => {
        const newQuestions = [...formData.questions];
        newQuestions[index][field] = value;
        setFormData({ ...formData, questions: newQuestions });
    };

    const updateOption = (qIndex, oIndex, field, value) => {
        const newQuestions = [...formData.questions];
        newQuestions[qIndex].options[oIndex][field] = value;

        // If marking as correct, unmark others
        if (field === 'isCorrect' && value) {
            newQuestions[qIndex].options.forEach((opt, idx) => {
                if (idx !== oIndex) opt.isCorrect = false;
            });
        }

        setFormData({ ...formData, questions: newQuestions });
    };

    const removeQuestion = (index) => {
        const newQuestions = formData.questions.filter((_, i) => i !== index);
        setFormData({ ...formData, questions: newQuestions });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (isEdit) {
                await api.put(`/quizzes/${id}`, formData);
                alert('Quiz updated successfully!');
            } else {
                await api.post('/quizzes', formData);
                alert('Quiz created successfully!');
            }
            navigate('/admin/quizzes');
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to save quiz');
            setLoading(false);
        }
    };

    return (
        <div className="container fade-in">
            <h1>{isEdit ? 'Edit Quiz' : 'Create New Quiz'}</h1>

            <form onSubmit={handleSubmit} className="card" style={{ marginTop: '2rem' }}>
                <div className="form-group">
                    <label className="form-label">Quiz Title</label>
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
                        <label className="form-label">Course</label>
                        <select name="course" className="form-select" value={formData.course} onChange={handleChange} required>
                            <option value="">Select a course</option>
                            {courses.map((course) => (
                                <option key={course._id} value={course._id}>
                                    {course.title}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Difficulty</label>
                        <select name="difficulty" className="form-select" value={formData.difficulty} onChange={handleChange}>
                            <option value="easy">Easy</option>
                            <option value="medium">Medium</option>
                            <option value="hard">Hard</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Time Limit (minutes)</label>
                        <input
                            type="number"
                            name="timeLimit"
                            className="form-input"
                            value={formData.timeLimit}
                            onChange={handleChange}
                            min="1"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Passing Score (%)</label>
                        <input
                            type="number"
                            name="passingScore"
                            className="form-input"
                            value={formData.passingScore}
                            onChange={handleChange}
                            min="0"
                            max="100"
                            required
                        />
                    </div>
                </div>

                <div style={{ marginTop: '2rem' }}>
                    <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
                        <h3>Questions</h3>
                        <button type="button" onClick={addQuestion} className="btn btn-secondary btn-sm">
                            <FiPlus />
                            Add Question
                        </button>
                    </div>

                    {formData.questions.map((question, qIndex) => (
                        <div key={qIndex} className="card glass" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
                            <div className="flex justify-between items-center" style={{ marginBottom: '1rem' }}>
                                <h4>Question {qIndex + 1}</h4>
                                <button
                                    type="button"
                                    onClick={() => removeQuestion(qIndex)}
                                    className="btn btn-danger btn-sm"
                                >
                                    <FiTrash2 />
                                </button>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Question Text</label>
                                <textarea
                                    className="form-textarea"
                                    value={question.questionText}
                                    onChange={(e) => updateQuestion(qIndex, 'questionText', e.target.value)}
                                    required
                                    style={{ minHeight: '80px' }}
                                />
                            </div>

                            <div className="grid grid-3">
                                <div className="form-group">
                                    <label className="form-label">Question Type</label>
                                    <select
                                        className="form-select"
                                        value={question.type}
                                        onChange={(e) => updateQuestion(qIndex, 'type', e.target.value)}
                                    >
                                        <option value="multiple-choice">Multiple Choice</option>
                                        <option value="true-false">True/False</option>
                                        <option value="short-answer">Short Answer</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Points</label>
                                    <input
                                        type="number"
                                        className="form-input"
                                        value={question.points}
                                        onChange={(e) => updateQuestion(qIndex, 'points', Number(e.target.value))}
                                        min="1"
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Difficulty</label>
                                    <select
                                        className="form-select"
                                        value={question.difficulty}
                                        onChange={(e) => updateQuestion(qIndex, 'difficulty', e.target.value)}
                                    >
                                        <option value="easy">Easy</option>
                                        <option value="medium">Medium</option>
                                        <option value="hard">Hard</option>
                                    </select>
                                </div>
                            </div>

                            {question.type === 'multiple-choice' && (
                                <div className="form-group">
                                    <label className="form-label">Options</label>
                                    {question.options.map((option, oIndex) => (
                                        <div key={oIndex} className="flex items-center gap-md" style={{ marginBottom: '0.75rem' }}>
                                            <input
                                                type="checkbox"
                                                checked={option.isCorrect}
                                                onChange={(e) => updateOption(qIndex, oIndex, 'isCorrect', e.target.checked)}
                                                title="Mark as correct answer"
                                            />
                                            <input
                                                type="text"
                                                className="form-input"
                                                value={option.text}
                                                onChange={(e) => updateOption(qIndex, oIndex, 'text', e.target.value)}
                                                placeholder={`Option ${oIndex + 1}`}
                                                required
                                                style={{ flex: 1 }}
                                            />
                                        </div>
                                    ))}
                                </div>
                            )}

                            {(question.type === 'true-false' || question.type === 'short-answer') && (
                                <div className="form-group">
                                    <label className="form-label">Correct Answer</label>
                                    {question.type === 'true-false' ? (
                                        <select
                                            className="form-select"
                                            value={question.correctAnswer}
                                            onChange={(e) => updateQuestion(qIndex, 'correctAnswer', e.target.value)}
                                            required
                                        >
                                            <option value="">Select...</option>
                                            <option value="True">True</option>
                                            <option value="False">False</option>
                                        </select>
                                    ) : (
                                        <input
                                            type="text"
                                            className="form-input"
                                            value={question.correctAnswer}
                                            onChange={(e) => updateQuestion(qIndex, 'correctAnswer', e.target.value)}
                                            placeholder="Enter the correct answer"
                                            required
                                        />
                                    )}
                                </div>
                            )}

                            <div className="form-group">
                                <label className="form-label">Explanation (Optional)</label>
                                <textarea
                                    className="form-textarea"
                                    value={question.explanation}
                                    onChange={(e) => updateQuestion(qIndex, 'explanation', e.target.value)}
                                    placeholder="Explain the correct answer"
                                    style={{ minHeight: '60px' }}
                                />
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex gap-md justify-end" style={{ marginTop: '2rem' }}>
                    <button
                        type="button"
                        onClick={() => navigate('/admin/quizzes')}
                        className="btn btn-secondary"
                    >
                        Cancel
                    </button>
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? 'Saving...' : isEdit ? 'Update Quiz' : 'Create Quiz'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default QuizForm;
