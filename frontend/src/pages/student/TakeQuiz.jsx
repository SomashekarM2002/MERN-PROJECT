import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import { FiClock, FiCheck } from 'react-icons/fi';

const TakeQuiz = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [quiz, setQuiz] = useState(null);
    const [answers, setAnswers] = useState({});
    const [timeLeft, setTimeLeft] = useState(0);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchQuiz();
    }, [id]);

    useEffect(() => {
        if (timeLeft > 0) {
            const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            return () => clearTimeout(timer);
        } else if (timeLeft === 0 && quiz) {
            handleSubmit();
        }
    }, [timeLeft]);

    const fetchQuiz = async () => {
        try {
            const res = await api.get(`/quizzes/${id}`);
            setQuiz(res.data.quiz);
            setTimeLeft(res.data.quiz.timeLimit * 60);
            setAnswers({});
            setLoading(false);
        } catch (error) {
            console.error('Error:', error);
            setLoading(false);
        }
    };

    const handleAnswerChange = (questionIndex, answer) => {
        setAnswers({
            ...answers,
            [questionIndex]: answer
        });
    };

    const handleSubmit = async () => {
        try {
            const answerArray = quiz.questions.map((q, idx) => answers[idx] || '');
            const timeTaken = Math.ceil((quiz.timeLimit * 60 - timeLeft) / 60);

            const res = await api.post(`/quizzes/${id}/submit`, {
                answers: answerArray,
                timeTaken
            });

            navigate(`/student/quiz/${id}/results`, { state: { result: res.data.result } });
        } catch (error) {
            alert('Submission failed');
        }
    };

    if (loading) return <div className="loading-container"><div className="spinner"></div></div>;
    if (!quiz) return <div className="container"><h2>Quiz not found</h2></div>;

    const question = quiz.questions[currentQuestion];
    const progress = ((currentQuestion + 1) / quiz.questions.length) * 100;

    return (
        <div className="container fade-in">
            <div className="card glass" style={{ marginBottom: '2rem' }}>
                <div className="flex justify-between items-center">
                    <div>
                        <h2>{quiz.title}</h2>
                        <p style={{ color: 'var(--text-muted)', margin: '0.5rem 0' }}>
                            Question {currentQuestion + 1} of {quiz.questions.length}
                        </p>
                    </div>
                    <div className="flex items-center gap-md">
                        <div className="flex items-center gap-sm">
                            <FiClock />
                            <span style={{ fontSize: 'var(--font-size-lg)', fontWeight: '700' }}>
                                {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                            </span>
                        </div>
                    </div>
                </div>
                <div className="progress-bar" style={{ marginTop: '1rem' }}>
                    <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                </div>
            </div>

            <div className="card" style={{ marginBottom: '2rem' }}>
                <h3 style={{ marginBottom: '1.5rem' }}>{question.questionText}</h3>

                {question.type === 'multiple-choice' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {question.options?.map((option, idx) => (
                            <label
                                key={idx}
                                className={`card ${answers[currentQuestion] === option.text ? 'active-option' : ''}`}
                                style={{
                                    padding: '1rem 1.5rem',
                                    cursor: 'pointer',
                                    border: answers[currentQuestion] === option.text ? '2px solid var(--primary)' : '2px solid var(--border-color)',
                                    background: answers[currentQuestion] === option.text ? 'rgba(99, 102, 241, 0.1)' : 'var(--surface)'
                                }}
                            >
                                <input
                                    type="radio"
                                    name={`question-${currentQuestion}`}
                                    value={option.text}
                                    checked={answers[currentQuestion] === option.text}
                                    onChange={(e) => handleAnswerChange(currentQuestion, e.target.value)}
                                    style={{ marginRight: '1rem' }}
                                />
                                <span>{option.text}</span>
                            </label>
                        ))}
                    </div>
                )}

                {question.type === 'true-false' && (
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        {['True', 'False'].map((option) => (
                            <label
                                key={option}
                                className="card"
                                style={{
                                    flex: 1,
                                    padding: '1rem 1.5rem',
                                    cursor: 'pointer',
                                    textAlign: 'center',
                                    border: answers[currentQuestion] === option ? '2px solid var(--primary)' : '2px solid var(--border-color)',
                                    background: answers[currentQuestion] === option ? 'rgba(99, 102, 241, 0.1)' : 'var(--surface)'
                                }}
                            >
                                <input
                                    type="radio"
                                    name={`question-${currentQuestion}`}
                                    value={option}
                                    checked={answers[currentQuestion] === option}
                                    onChange={(e) => handleAnswerChange(currentQuestion, e.target.value)}
                                    style={{ marginRight: '0.5rem' }}
                                />
                                <span>{option}</span>
                            </label>
                        ))}
                    </div>
                )}

                {question.type === 'short-answer' && (
                    <input
                        type="text"
                        className="form-input"
                        placeholder="Type your answer..."
                        value={answers[currentQuestion] || ''}
                        onChange={(e) => handleAnswerChange(currentQuestion, e.target.value)}
                    />
                )}
            </div>

            <div className="flex justify-between">
                <button
                    onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                    disabled={currentQuestion === 0}
                    className="btn btn-secondary"
                >
                    Previous
                </button>

                {currentQuestion < quiz.questions.length - 1 ? (
                    <button
                        onClick={() => setCurrentQuestion(currentQuestion + 1)}
                        className="btn btn-primary"
                    >
                        Next
                    </button>
                ) : (
                    <button onClick={handleSubmit} className="btn btn-primary">
                        <FiCheck />
                        Submit Quiz
                    </button>
                )}
            </div>
        </div>
    );
};

export default TakeQuiz;
