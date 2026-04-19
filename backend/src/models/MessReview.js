const mongoose = require('mongoose');

const MessReviewSchema = new mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'Student reference is required'],
        },
        date: {
            type: Date,
            default: Date.now,
        },
        mealType: {
            type: String,
            required: [true, 'Please provide meal type'],
            enum: ['Breakfast', 'Lunch', 'Dinner', 'Snacks'],
        },
        rating: {
            type: Number,
            required: [true, 'Please provide a rating'],
            min: [1, 'Rating must be at least 1'],
            max: [5, 'Rating cannot be more than 5'],
        },
        comment: {
            type: String,
            maxlength: [300, 'Comment cannot be more than 300 characters'],
        },
    },
    {
        timestamps: true,
    }
);

// Indexes for efficient querying
MessReviewSchema.index({ student: 1, date: -1 });
MessReviewSchema.index({ mealType: 1, date: -1 });
MessReviewSchema.index({ rating: 1 });

// Prevent multiple reviews for same meal on same day by same student
MessReviewSchema.index(
    { student: 1, mealType: 1, date: 1 },
    {
        unique: true,
        partialFilterExpression: { date: { $exists: true } }
    }
);

module.exports = mongoose.model('MessReview', MessReviewSchema);
