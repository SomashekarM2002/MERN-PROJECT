import express from 'express';
import { body, validationResult } from 'express-validator';
import Quiz from '../models/Quiz.js';
import Progress from '../models/Progress.js';
import Course from '../models/Course.js';
import auth from '../middleware/auth.js';
import roleCheck from '../middleware/roleCheck.js';

const router = express.Router();

// @route   GET /api/quizzes/course/:courseId
// @desc    Get all quizzes for a course (adaptive filtering)
// @access  Private
router.get('/course/:courseId', auth, async (req, res) => {
    try {
        const { courseId } = req.params;

        // Get student's current difficulty level
        let difficulty = req.query.difficulty;

        if (req.user.role === 'student') {
            const progress = await Progress.findOne({
                student: req.user._id,
                course: courseId
            });

            if (progress) {
                difficulty = progress.currentDifficulty;
            }
        }

        let query = { course: courseId, isPublished: true };

        if (difficulty) {
            query.difficulty = difficulty;
        }

        const quizzes = await Quiz.find(query)
            .select('-questions.correctAnswer -questions.options.isCorrect')
            .populate('createdBy', 'name');

        res.json({
            success: true,
            count: quizzes.length,
            recommendedDifficulty: difficulty,
            quizzes
        });
    } catch (error) {
        console.error('Get quizzes error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// @route   GET /api/quizzes/:id
// @desc    Get single quiz
// @access  Private
router.get('/:id', auth, async (req, res) => {
    try {
        let quiz = await Quiz.findById(req.params.id)
            .populate('course', 'title')
            .populate('createdBy', 'name');

        if (!quiz) {
            return res.status(404).json({
                success: false,
                message: 'Quiz not found'
            });
        }

        // Hide correct answers for students
        if (req.user.role === 'student') {
            quiz = quiz.toObject();
            quiz.questions = quiz.questions.map(q => {
                const question = { ...q };
                delete question.correctAnswer;
                if (question.options) {
                    question.options = question.options.map(opt => ({
                        text: opt.text,
                        _id: opt._id
                    }));
                }
                return question;
            });
        }

        res.json({
            success: true,
            quiz
        });
    } catch (error) {
        console.error('Get quiz error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// @route   POST /api/quizzes
// @desc    Create new quiz
// @access  Private/Admin
router.post('/', [auth, roleCheck('admin')], [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('course').notEmpty().withMessage('Course is required'),
    body('questions').isArray({ min: 1 }).withMessage('At least one question is required')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        // Verify course exists
        const course = await Course.findById(req.body.course);
        if (!course) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            });
        }

        const quizData = {
            ...req.body,
            createdBy: req.user._id
        };

        const quiz = new Quiz(quizData);
        await quiz.save();

        res.status(201).json({
            success: true,
            message: 'Quiz created successfully',
            quiz
        });
    } catch (error) {
        console.error('Create quiz error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// @route   PUT /api/quizzes/:id
// @desc    Update quiz
// @access  Private/Admin
router.put('/:id', [auth, roleCheck('admin')], async (req, res) => {
    try {
        const quiz = await Quiz.findById(req.params.id);

        if (!quiz) {
            return res.status(404).json({
                success: false,
                message: 'Quiz not found'
            });
        }

        const updatedQuiz = await Quiz.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.json({
            success: true,
            message: 'Quiz updated successfully',
            quiz: updatedQuiz
        });
    } catch (error) {
        console.error('Update quiz error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// @route   DELETE /api/quizzes/:id
// @desc    Delete quiz
// @access  Private/Admin
router.delete('/:id', [auth, roleCheck('admin')], async (req, res) => {
    try {
        const quiz = await Quiz.findById(req.params.id);

        if (!quiz) {
            return res.status(404).json({
                success: false,
                message: 'Quiz not found'
            });
        }

        await Quiz.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: 'Quiz deleted successfully'
        });
    } catch (error) {
        console.error('Delete quiz error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// @route   POST /api/quizzes/:id/submit
// @desc    Submit quiz attempt
// @access  Private/Student
router.post('/:id/submit', auth, async (req, res) => {
    try {
        const { answers, timeTaken } = req.body;

        const quiz = await Quiz.findById(req.params.id);
        if (!quiz) {
            return res.status(404).json({
                success: false,
                message: 'Quiz not found'
            });
        }

        // Calculate score
        let score = 0;
        const processedAnswers = [];

        quiz.questions.forEach((question, index) => {
            const userAnswer = answers[index];
            let isCorrect = false;
            let pointsEarned = 0;

            if (question.type === 'multiple-choice') {
                const correctOption = question.options.find(opt => opt.isCorrect);
                isCorrect = userAnswer === correctOption?.text;
            } else if (question.type === 'true-false') {
                isCorrect = userAnswer?.toLowerCase() === question.correctAnswer?.toLowerCase();
            } else if (question.type === 'short-answer') {
                isCorrect = userAnswer?.toLowerCase().trim() === question.correctAnswer?.toLowerCase().trim();
            }

            if (isCorrect) {
                pointsEarned = question.points || 1;
                score += pointsEarned;
            }

            processedAnswers.push({
                questionId: question._id,
                selectedAnswer: userAnswer,
                isCorrect,
                pointsEarned
            });
        });

        const percentage = Math.round((score / quiz.totalPoints) * 100);

        // Update or create progress
        let progress = await Progress.findOne({
            student: req.user._id,
            course: quiz.course
        });

        if (!progress) {
            progress = new Progress({
                student: req.user._id,
                course: quiz.course
            });
        }

        progress.quizAttempts.push({
            quiz: quiz._id,
            score,
            totalPoints: quiz.totalPoints,
            percentage,
            answers: processedAnswers,
            timeTaken,
            difficulty: quiz.difficulty,
            attemptedAt: new Date()
        });

        progress.lastAccessed = new Date();

        // Update adaptive difficulty and progress
        const course = await Course.findById(quiz.course);
        await progress.updateOverallProgress(course.lessons.length);

        res.json({
            success: true,
            message: 'Quiz submitted successfully',
            result: {
                score,
                totalPoints: quiz.totalPoints,
                percentage,
                passed: percentage >= quiz.passingScore,
                answers: processedAnswers,
                newDifficulty: progress.currentDifficulty
            }
        });
    } catch (error) {
        console.error('Submit quiz error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

export default router;
