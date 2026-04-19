const express = require('express');
const { body } = require('express-validator');
const {
    getLeaveRequests,
    createLeaveRequest,
    getLeaveRequest,
    approveLeaveRequest,
} = require('../controllers/leaveController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');

const router = express.Router();

// Validation rules
const leaveValidation = [
    body('fromDate').isISO8601().withMessage('Valid from date is required'),
    body('toDate').isISO8601().withMessage('Valid to date is required'),
    body('reason')
        .trim()
        .notEmpty()
        .withMessage('Reason is required')
        .isLength({ max: 500 })
        .withMessage('Reason cannot exceed 500 characters'),
    body('addressDuringLeave')
        .trim()
        .notEmpty()
        .withMessage('Address during leave is required')
        .isLength({ max: 200 })
        .withMessage('Address cannot exceed 200 characters'),
    body('parentEmail').isEmail().withMessage('Valid parent email is required'),
    body('advisorEmail').isEmail().withMessage('Valid advisor email is required'),
];

router
    .route('/')
    .get(protect, getLeaveRequests)
    .post(protect, authorize('student'), leaveValidation, createLeaveRequest);

router.route('/:id').get(protect, getLeaveRequest);

router
    .route('/:id/approve')
    .put(protect, authorize('warden', 'advisor', 'admin'), approveLeaveRequest);

module.exports = router;
