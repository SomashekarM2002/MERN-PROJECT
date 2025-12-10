import express from 'express';
import Progress from '../models/Progress.js';
import Course from '../models/Course.js';
import User from '../models/User.js';
import auth from '../middleware/auth.js';
import roleCheck from '../middleware/roleCheck.js';

const router = express.Router();

// @route   GET /api/progress/my-progress
// @desc    Get student's overall progress
// @access  Private/Student
router.get('/my-progress', auth, async (req, res) => {
    try {
        const progress = await Progress.find({ student: req.user._id })
            .populate('course', 'title description thumbnailUrl category')
            .sort({ lastAccessed: -1 });

        const stats = {
            totalCoursesEnrolled: progress.length,
            averageProgress: progress.reduce((sum, p) => sum + p.overallProgress, 0) / (progress.length || 1),
            averageScore: progress.reduce((sum, p) => sum + p.averageScore, 0) / (progress.length || 1),
            totalQuizzesTaken: progress.reduce((sum, p) => sum + p.quizAttempts.length, 0)
        };

        res.json({
            success: true,
            stats,
            progress
        });
    } catch (error) {
        console.error('Get progress error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// @route   GET /api/progress/course/:courseId
// @desc    Get progress for specific course
// @access  Private
router.get('/course/:courseId', auth, async (req, res) => {
    try {
        const progress = await Progress.findOne({
            student: req.user._id,
            course: req.params.courseId
        })
            .populate('course')
            .populate({
                path: 'quizAttempts.quiz',
                select: 'title difficulty'
            });

        if (!progress) {
            return res.status(404).json({
                success: false,
                message: 'No progress found for this course'
            });
        }

        res.json({
            success: true,
            progress
        });
    } catch (error) {
        console.error('Get course progress error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// @route   POST /api/progress/update
// @desc    Update lesson completion
// @access  Private/Student
router.post('/update', auth, async (req, res) => {
    try {
        const { courseId, lessonId } = req.body;

        let progress = await Progress.findOne({
            student: req.user._id,
            course: courseId
        });

        if (!progress) {
            progress = new Progress({
                student: req.user._id,
                course: courseId
            });
        }

        // Check if lesson already completed
        const alreadyCompleted = progress.completedLessons.some(
            l => l.lessonId.toString() === lessonId
        );

        if (!alreadyCompleted) {
            progress.completedLessons.push({
                lessonId,
                completedAt: new Date()
            });
        }

        progress.lastAccessed = new Date();

        // Update overall progress
        const course = await Course.findById(courseId);
        await progress.updateOverallProgress(course.lessons.length);

        res.json({
            success: true,
            message: 'Progress updated successfully',
            progress
        });
    } catch (error) {
        console.error('Update progress error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// @route   GET /api/progress/analytics
// @desc    Get analytics for all students (Admin only)
// @access  Private/Admin
router.get('/analytics', [auth, roleCheck('admin')], async (req, res) => {
    try {
        const allProgress = await Progress.find()
            .populate('student', 'name email')
            .populate('course', 'title category');

        const totalStudents = await User.countDocuments({ role: 'student' });
        const totalCourses = await Course.countDocuments();

        const analytics = {
            overview: {
                totalStudents,
                totalCourses,
                totalEnrollments: allProgress.length,
                averageCoursesPerStudent: (allProgress.length / totalStudents).toFixed(2)
            },
            performance: {
                averageProgress: (allProgress.reduce((sum, p) => sum + p.overallProgress, 0) / allProgress.length).toFixed(2),
                averageScore: (allProgress.reduce((sum, p) => sum + p.averageScore, 0) / allProgress.length).toFixed(2),
                totalQuizAttempts: allProgress.reduce((sum, p) => sum + p.quizAttempts.length, 0)
            },
            difficultyDistribution: {
                easy: allProgress.filter(p => p.currentDifficulty === 'easy').length,
                medium: allProgress.filter(p => p.currentDifficulty === 'medium').length,
                hard: allProgress.filter(p => p.currentDifficulty === 'hard').length
            },
            recentActivity: allProgress
                .sort((a, b) => b.lastAccessed - a.lastAccessed)
                .slice(0, 10)
        };

        res.json({
            success: true,
            analytics
        });
    } catch (error) {
        console.error('Get analytics error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

export default router;
