const express = require('express');
const { body } = require('express-validator');
const {
    getComplaints,
    createComplaint,
    getComplaint,
    updateComplaintStatus,
    assignComplaint,
} = require('../controllers/complaintController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');

const router = express.Router();

// Validation rules
const complaintValidation = [
    body('category')
        .isIn(['Electrical', 'Plumbing', 'Furniture', 'Cleaning', 'Internet', 'Security', 'Other'])
        .withMessage('Invalid category'),
    body('location').trim().notEmpty().withMessage('Location is required'),
    body('description')
        .trim()
        .notEmpty()
        .withMessage('Description is required')
        .isLength({ max: 500 })
        .withMessage('Description cannot exceed 500 characters'),
];

router
    .route('/')
    .get(protect, getComplaints)
    .post(protect, authorize('student'), complaintValidation, createComplaint);

router.route('/:id').get(protect, getComplaint);

router
    .route('/:id/status')
    .put(protect, authorize('warden', 'staff', 'admin'), updateComplaintStatus);

router
    .route('/:id/assign')
    .put(protect, authorize('warden', 'admin'), assignComplaint);

module.exports = router;
