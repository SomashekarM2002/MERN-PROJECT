import { useLocation, Link, useParams } from 'react-router-dom';
import { FiCheckCircle, FiXCircle, FiTrendingUp } from 'react-icons/fi';

const QuizResults = () => {
    const location = useLocation();
    const { id } = useParams();
    const result = location.state?.result;

    if (!result) {
        return (
            <div className="container">
                <div className="card">
                    <h2>No results found</h2>
                    <Link to="/student/dashboard" className="btn btn-primary">
                        Back to Dashboard
                    </Link>
                </div>
            </div>
        );
    }

    const { score, totalPoints, percentage, passed, answers, newDifficulty } = result;

    return (
        <div className="container fade-in">
            <div className={`card glass ${passed ? 'success-card' : 'danger-card'}`} style={{ textAlign: 'center', marginBottom: '2rem', padding: '3rem 2rem' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>
                    {passed ? '🎉' : '📚'}
                </div>
                <h1>{passed ? 'Congratulations!' : 'Keep Learning!'}</h1>
                <p style={{ fontSize: 'var(--font-size-xl)', color: 'var(--text-secondary)', margin: '1rem 0' }}>
                    {passed ? 'You passed the quiz!' : 'You can retake the quiz to improve'}
                </p>
                <div style={{ fontSize: '3rem', fontWeight: '800', color: passed ? 'var(--success)' : 'var(--warning)', margin: '1rem 0' }}>
                    {percentage}%
                </div>
                <p style={{ color: 'var(--text-muted)' }}>
                    Score: {score} / {totalPoints} points
                </p>
            </div>

            {newDifficulty && (
                <div className="alert alert-info" style={{ marginBottom: '2rem' }}>
                    <FiTrendingUp style={{ fontSize: '1.5rem' }} />
                    <div>
                        <strong>Adaptive Learning Update</strong>
                        <p>Your new recommended difficulty level: <strong>{newDifficulty}</strong></p>
                    </div>
                </div>
            )}

            <div className="card" style={{ marginBottom: '2rem' }}>
                <h2 style={{ marginBottom: '1.5rem' }}>Answer Review</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {answers.map((answer, idx) => (
                        <div
                            key={idx}
                            className="card"
                            style={{
                                padding: '1rem',
                                border: `2px solid ${answer.isCorrect ? 'var(--success)' : 'var(--danger)'}`,
                                background: answer.isCorrect ? 'rgba(16, 185, 129, 0.05)' : 'rgba(239, 68, 68, 0.05)'
                            }}
                        >
                            <div className="flex items-start gap-md">
                                <div style={{ fontSize: '1.5rem', flexShrink: 0 }}>
                                    {answer.isCorrect ? (
                                        <FiCheckCircle style={{ color: 'var(--success)' }} />
                                    ) : (
                                        <FiXCircle style={{ color: 'var(--danger)' }} />
                                    )}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <p style={{ fontWeight: '600', marginBottom: '0.5rem' }}>
                                        Question {idx + 1}
                                    </p>
                                    <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                                        Your answer: <strong>{answer.selectedAnswer || 'No answer'}</strong>
                                    </p>
                                    <span className={`badge ${answer.isCorrect ? 'badge-success' : 'badge-danger'}`}>
                                        {answer.isCorrect ? `+${answer.pointsEarned} points` : '0 points'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex gap-md justify-center">
                <Link to="/student/dashboard" className="btn btn-secondary">
                    Back to Dashboard
                </Link>
                <Link to={`/student/quiz/${id}`} className="btn btn-primary">
                    Retake Quiz
                </Link>
            </div>
        </div>
    );
};

export default QuizResults;
