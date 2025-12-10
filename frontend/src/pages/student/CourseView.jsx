import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../utils/api';
import { getYoutubeVideoId } from '../../utils/youtubeHelper';
import { FiBook, FiCheckCircle, FiX } from 'react-icons/fi';

const CourseView = () => {
    const { id } = useParams();
    const [course, setCourse] = useState(null);
    const [progress, setProgress] = useState(null);
    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [enrolled, setEnrolled] = useState(false);
    const [selectedLesson, setSelectedLesson] = useState(null);

    useEffect(() => {
        fetchCourseData();
    }, [id]);

    const fetchCourseData = async () => {
        try {
            const [courseRes, progressRes, quizzesRes] = await Promise.all([
                api.get(`/courses/${id}`),
                api.get(`/progress/course/${id}`).catch(() => null),
                api.get(`/quizzes/course/${id}`)
            ]);

            setCourse(courseRes.data.course);
            setProgress(progressRes?.data.progress);
            setEnrolled(!!progressRes?.data.progress);
            setQuizzes(quizzesRes.data.quizzes);
            setLoading(false);
        } catch (error) {
            console.error('Error:', error);
            setLoading(false);
        }
    };

    const handleEnroll = async () => {
        try {
            await api.post(`/courses/${id}/enroll`);
            alert('Enrolled successfully!');
            fetchCourseData();
        } catch (error) {
            alert(error.response?.data?.message || 'Enrollment failed');
        }
    };

    const markLessonComplete = async (lessonId) => {
        try {
            await api.post('/progress/update', { courseId: id, lessonId });
            fetchCourseData();
        } catch (error) {
            console.error('Error:', error);
        }
    };

    if (loading) return <div className="loading-container"><div className="spinner"></div></div>;
    if (!course) return <div className="container"><h2>Course not found</h2></div>;

    const youtubeVideoId = selectedLesson?.videoUrl ? getYoutubeVideoId(selectedLesson.videoUrl) : null;

    return (
        <div className="container fade-in">
            {/* Lesson Viewer Modal */}
            {selectedLesson && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0, 0, 0, 0.8)',
                    zIndex: 1000,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '2rem'
                }} onClick={() => setSelectedLesson(null)}>
                    <div className="card glass" style={{
                        maxWidth: '900px',
                        width: '100%',
                        maxHeight: '90vh',
                        overflow: 'auto',
                        position: 'relative'
                    }} onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-between items-start" style={{ marginBottom: '1.5rem' }}>
                            <h2>{selectedLesson.title}</h2>
                            <button
                                onClick={() => setSelectedLesson(null)}
                                className="btn btn-secondary btn-sm"
                                style={{ minWidth: 'auto', padding: '0.5rem' }}
                            >
                                <FiX />
                            </button>
                        </div>

                        {/* YouTube Video Player */}
                        {youtubeVideoId && (
                            <div style={{
                                position: 'relative',
                                paddingBottom: '56.25%', // 16:9 aspect ratio
                                height: 0,
                                overflow: 'hidden',
                                marginBottom: '2rem',
                                borderRadius: 'var(--border-radius)',
                                background: '#000'
                            }}>
                                <iframe
                                    style={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        width: '100%',
                                        height: '100%',
                                        border: 'none'
                                    }}
                                    src={`https://www.youtube.com/embed/${youtubeVideoId}`}
                                    title="YouTube video player"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            </div>
                        )}

                        <div style={{
                            lineHeight: '1.8',
                            color: 'var(--text-secondary)',
                            whiteSpace: 'pre-wrap',
                            marginBottom: '2rem'
                        }}>
                            {selectedLesson.content}
                        </div>

                        {enrolled && (
                            <div className="flex gap-md justify-end">
                                <button
                                    onClick={() => setSelectedLesson(null)}
                                    className="btn btn-secondary"
                                >
                                    Close
                                </button>
                                {!progress?.completedLessons?.some(l => l.lessonId === selectedLesson._id) && (
                                    <button
                                        onClick={() => {
                                            markLessonComplete(selectedLesson._id);
                                            setSelectedLesson(null);
                                        }}
                                        className="btn btn-primary"
                                    >
                                        <FiCheckCircle />
                                        Mark as Complete
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}

            <div className="card glass" style={{ marginBottom: '2rem' }}>
                <div className="flex justify-between items-start">
                    <div>
                        <h1>{course.title}</h1>
                        <p style={{ color: 'var(--text-secondary)', margin: '1rem 0' }}>{course.description}</p>
                        <div className="flex gap-sm">
                            <span className="badge badge-primary">{course.category}</span>
                            <span className={`badge badge-${course.difficulty}`}>{course.difficulty}</span>
                            <span className="badge badge-secondary">{course.lessons?.length || 0} Lessons</span>
                        </div>
                    </div>
                    {!enrolled && (
                        <button onClick={handleEnroll} className="btn btn-primary">
                            Enroll Now
                        </button>
                    )}
                </div>
            </div>

            {enrolled && (
                <div style={{ marginBottom: '2rem' }}>
                    <h2>Your Progress: {progress?.overallProgress || 0}%</h2>
                    <div className="progress-bar" style={{ marginTop: '1rem' }}>
                        <div className="progress-fill" style={{ width: `${progress?.overallProgress || 0}%` }}></div>
                    </div>
                </div>
            )}

            <div className="grid grid-2" style={{ marginBottom: '3rem' }}>
                <div>
                    <h2 style={{ marginBottom: '1.5rem' }}>Lessons</h2>
                    {course.lessons && course.lessons.length > 0 ? (
                        course.lessons.map((lesson, idx) => {
                            const completed = progress?.completedLessons?.some(l => l.lessonId === lesson._id);
                            const hasVideo = lesson.videoUrl && getYoutubeVideoId(lesson.videoUrl);
                            return (
                                <div
                                    key={lesson._id || idx}
                                    className="card"
                                    style={{
                                        marginBottom: '1rem',
                                        cursor: enrolled ? 'pointer' : 'default',
                                        transition: 'all var(--transition)'
                                    }}
                                    onClick={() => enrolled && setSelectedLesson(lesson)}
                                >
                                    <div className="flex justify-between items-start">
                                        <div style={{ flex: 1 }}>
                                            <h4>{lesson.title}</h4>
                                            <p style={{ color: 'var(--text-secondary)', margin: '0.5rem 0' }}>
                                                {lesson.content?.substring(0, 100)}...
                                            </p>
                                            <div className="flex gap-sm items-center">
                                                <span className="badge badge-secondary">{lesson.duration || '10 mins'}</span>
                                                {hasVideo && <span className="badge badge-primary">📹 Video</span>}
                                                {enrolled && (
                                                    <span style={{ color: 'var(--primary-light)', fontSize: 'var(--font-size-sm)' }}>
                                                        Click to view full lesson →
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        {enrolled && completed && (
                                            <FiCheckCircle style={{ color: 'var(--success)', fontSize: '1.5rem' }} />
                                        )}
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <p style={{ color: 'var(--text-muted)' }}>No lessons available</p>
                    )}
                </div>

                <div>
                    <h2 style={{ marginBottom: '1.5rem' }}>Quizzes</h2>
                    {quizzes.length > 0 ? (
                        quizzes.map((quiz) => (
                            <div key={quiz._id} className="card" style={{ marginBottom: '1rem' }}>
                                <h4>{quiz.title}</h4>
                                <p style={{ color: 'var(--text-secondary)', margin: '0.5rem 0' }}>{quiz.description}</p>
                                <div className="flex gap-sm" style={{ margin: '1rem 0' }}>
                                    <span className={`badge badge-${quiz.difficulty}`}>{quiz.difficulty}</span>
                                    <span className="badge badge-secondary">{quiz.questions?.length || 0} Questions</span>
                                </div>
                                {enrolled && (
                                    <Link to={`/student/quiz/${quiz._id}`} className="btn btn-primary btn-sm">
                                        Take Quiz
                                    </Link>
                                )}
                            </div>
                        ))
                    ) : (
                        <p style={{ color: 'var(--text-muted)' }}>No quizzes available</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CourseView;
