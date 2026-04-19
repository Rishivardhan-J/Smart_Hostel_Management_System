const express = require('express');
const { body } = require('express-validator');
const {
    getMessReviews,
    createMessReview,
    getMessStats,
} = require('../controllers/messController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');

const router = express.Router();

// Validation rules
const reviewValidation = [
    body('mealType')
        .isIn(['Breakfast', 'Lunch', 'Dinner', 'Snacks'])
        .withMessage('Invalid meal type'),
    body('rating')
        .isInt({ min: 1, max: 5 })
        .withMessage('Rating must be between 1 and 5'),
    body('comment')
        .optional()
        .isLength({ max: 300 })
        .withMessage('Comment cannot exceed 300 characters'),
];

router
    .route('/reviews')
    .get(protect, getMessReviews)
    .post(protect, authorize('student'), reviewValidation, createMessReview);

router.route('/stats').get(protect, authorize('warden', 'admin'), getMessStats);

module.exports = router;
