const MessReview = require('../models/MessReview');
const { validationResult } = require('express-validator');

// @desc    Get all mess reviews
// @route   GET /api/v1/mess/reviews
// @access  Private
exports.getMessReviews = async (req, res, next) => {
    try {
        const { mealType, page = 1, limit = 10 } = req.query;

        // Build query
        const query = {};

        // Students can only see their own reviews
        if (req.user.role === 'student') {
            query.student = req.user.id;
        }

        // Filter by meal type
        if (mealType) {
            query.mealType = mealType;
        }

        // Pagination
        const skip = (parseInt(page) - 1) * parseInt(limit);
        const total = await MessReview.countDocuments(query);

        const reviews = await MessReview.find(query)
            .populate('student', 'name email hostel')
            .sort({ date: -1 })
            .skip(skip)
            .limit(parseInt(limit));

        res.status(200).json({
            success: true,
            message: 'Mess reviews retrieved successfully',
            data: { reviews },
            meta: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                pages: Math.ceil(total / parseInt(limit)),
            },
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Create mess review
// @route   POST /api/v1/mess/reviews
// @access  Private (Student)
exports.createMessReview = async (req, res, next) => {
    try {
        // Validate input
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: errors.array(),
            });
        }

        const { mealType, rating, comment } = req.body;

        // Check if review already exists for today's meal
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const existingReview = await MessReview.findOne({
            student: req.user.id,
            mealType,
            date: { $gte: today },
        });

        if (existingReview) {
            return res.status(400).json({
                success: false,
                message: `You have already reviewed ${mealType} today`,
            });
        }

        const review = await MessReview.create({
            student: req.user.id,
            mealType,
            rating,
            comment,
            date: new Date(),
        });

        await review.populate('student', 'name email hostel');

        res.status(201).json({
            success: true,
            message: 'Mess review created successfully',
            data: { review },
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get mess statistics
// @route   GET /api/v1/mess/stats
// @access  Private (Warden, Admin)
exports.getMessStats = async (req, res, next) => {
    try {
        const { startDate, endDate } = req.query;

        // Build date filter
        const dateFilter = {};
        if (startDate) {
            dateFilter.$gte = new Date(startDate);
        }
        if (endDate) {
            dateFilter.$lte = new Date(endDate);
        }

        const matchStage = Object.keys(dateFilter).length
            ? { date: dateFilter }
            : {};

        // Aggregate statistics
        const stats = await MessReview.aggregate([
            { $match: matchStage },
            {
                $group: {
                    _id: '$mealType',
                    averageRating: { $avg: '$rating' },
                    totalReviews: { $sum: 1 },
                    ratings: {
                        $push: {
                            rating: '$rating',
                            date: '$date',
                        },
                    },
                },
            },
            {
                $project: {
                    mealType: '$_id',
                    averageRating: { $round: ['$averageRating', 2] },
                    totalReviews: 1,
                    _id: 0,
                },
            },
            { $sort: { mealType: 1 } },
        ]);

        // Overall statistics
        const overallStats = await MessReview.aggregate([
            { $match: matchStage },
            {
                $group: {
                    _id: null,
                    totalReviews: { $sum: 1 },
                    averageRating: { $avg: '$rating' },
                    ratingDistribution: {
                        $push: '$rating',
                    },
                },
            },
            {
                $project: {
                    totalReviews: 1,
                    averageRating: { $round: ['$averageRating', 2] },
                    _id: 0,
                },
            },
        ]);

        // Rating distribution
        const ratingDistribution = await MessReview.aggregate([
            { $match: matchStage },
            {
                $group: {
                    _id: '$rating',
                    count: { $sum: 1 },
                },
            },
            { $sort: { _id: 1 } },
        ]);

        res.status(200).json({
            success: true,
            message: 'Mess statistics retrieved successfully',
            data: {
                byMealType: stats,
                overall: overallStats[0] || { totalReviews: 0, averageRating: 0 },
                ratingDistribution: ratingDistribution.map((r) => ({
                    rating: r._id,
                    count: r.count,
                })),
            },
        });
    } catch (error) {
        next(error);
    }
};
