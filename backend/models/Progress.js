import mongoose from 'mongoose';

const quizAttemptSchema = new mongoose.Schema({
    quiz: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Quiz',
        required: true
    },
    score: {
        type: Number,
        required: true
    },
    totalPoints: {
        type: Number,
        required: true
    },
    percentage: {
        type: Number,
        required: true
    },
    answers: [{
        questionId: mongoose.Schema.Types.ObjectId,
        selectedAnswer: String,
        isCorrect: Boolean,
        pointsEarned: Number
    }],
    timeTaken: {
        type: Number,
        comment: 'Time taken in minutes'
    },
    difficulty: {
        type: String,
        enum: ['easy', 'medium', 'hard']
    },
    attemptedAt: {
        type: Date,
        default: Date.now
    }
});

const progressSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true
    },
    completedLessons: [{
        lessonId: mongoose.Schema.Types.ObjectId,
        completedAt: {
            type: Date,
            default: Date.now
        }
    }],
    quizAttempts: [quizAttemptSchema],
    currentDifficulty: {
        type: String,
        enum: ['easy', 'medium', 'hard'],
        default: 'medium',
        comment: 'Adaptive difficulty level based on performance'
    },
    overallProgress: {
        type: Number,
        default: 0,
        min: 0,
        max: 100,
        comment: 'Overall course completion percentage'
    },
    averageScore: {
        type: Number,
        default: 0,
        comment: 'Average quiz score percentage'
    },
    totalTimeSpent: {
        type: Number,
        default: 0,
        comment: 'Total time spent in minutes'
    },
    lastAccessed: {
        type: Date,
        default: Date.now
    },
    enrolledAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

// Index for quick queries
progressSchema.index({ student: 1, course: 1 }, { unique: true });

// Method to calculate adaptive difficulty
progressSchema.methods.calculateAdaptiveDifficulty = function () {
    if (this.quizAttempts.length === 0) return 'medium';

    const recentAttempts = this.quizAttempts.slice(-3);
    const avgPercentage = recentAttempts.reduce((sum, attempt) => sum + attempt.percentage, 0) / recentAttempts.length;

    if (avgPercentage >= 80) return 'hard';
    if (avgPercentage >= 60) return 'medium';
    return 'easy';
};

// Method to update overall progress
progressSchema.methods.updateOverallProgress = async function (totalLessons) {
    if (totalLessons > 0) {
        this.overallProgress = Math.round((this.completedLessons.length / totalLessons) * 100);
    }

    if (this.quizAttempts.length > 0) {
        const totalScore = this.quizAttempts.reduce((sum, attempt) => sum + attempt.percentage, 0);
        this.averageScore = Math.round(totalScore / this.quizAttempts.length);
    }

    // Update adaptive difficulty
    this.currentDifficulty = this.calculateAdaptiveDifficulty();

    await this.save();
};

const Progress = mongoose.model('Progress', progressSchema);

export default Progress;
