const Complaint = require('../models/Complaint');
const User = require('../models/User');
const { sendEmail } = require('../config/email');
const { complaintStatusTemplate } = require('../utils/emailTemplates');
const { validationResult } = require('express-validator');

// @desc    Get all complaints
// @route   GET /api/v1/complaints
// @access  Private
exports.getComplaints = async (req, res, next) => {
    try {
        const { status, category, page = 1, limit = 10 } = req.query;

        // Build query
        const query = {};

        // Students can only see their own complaints
        if (req.user.role === 'student') {
            query.student = req.user.id;
        }

        // Staff can see assigned complaints
        if (req.user.role === 'staff') {
            query.assignedTo = req.user.id;
        }

        // Filter by status
        if (status) {
            query.status = status;
        }

        // Filter by category
        if (category) {
            query.category = category;
        }

        // Pagination
        const skip = (parseInt(page) - 1) * parseInt(limit);
        const total = await Complaint.countDocuments(query);

        const complaints = await Complaint.find(query)
            .populate('student', 'name email hostel roomNumber')
            .populate('assignedTo', 'name email')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit));

        res.status(200).json({
            success: true,
            message: 'Complaints retrieved successfully',
            data: { complaints },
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

// @desc    Create new complaint
// @route   POST /api/v1/complaints
// @access  Private (Student)
exports.createComplaint = async (req, res, next) => {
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

        const { category, location, description, imageUrl } = req.body;

        const complaint = await Complaint.create({
            student: req.user.id,
            category,
            location,
            description,
            imageUrl,
        });

        await complaint.populate('student', 'name email hostel roomNumber');

        res.status(201).json({
            success: true,
            message: 'Complaint created successfully',
            data: { complaint },
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single complaint
// @route   GET /api/v1/complaints/:id
// @access  Private
exports.getComplaint = async (req, res, next) => {
    try {
        const complaint = await Complaint.findById(req.params.id)
            .populate('student', 'name email hostel roomNumber')
            .populate('assignedTo', 'name email');

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: 'Complaint not found',
            });
        }

        // Students can only view their own complaints
        if (
            req.user.role === 'student' &&
            complaint.student._id.toString() !== req.user.id
        ) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to view this complaint',
            });
        }

        res.status(200).json({
            success: true,
            message: 'Complaint retrieved successfully',
            data: { complaint },
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update complaint status
// @route   PUT /api/v1/complaints/:id/status
// @access  Private (Warden, Staff, Admin)
exports.updateComplaintStatus = async (req, res, next) => {
    try {
        const { status, resolutionNote } = req.body;

        if (!status) {
            return res.status(400).json({
                success: false,
                message: 'Please provide status',
            });
        }

        const complaint = await Complaint.findById(req.params.id).populate(
            'student',
            'name email'
        );

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: 'Complaint not found',
            });
        }

        complaint.status = status;
        if (resolutionNote) {
            complaint.resolutionNote = resolutionNote;
        }

        await complaint.save();

        // Send email notification to student
        try {
            await sendEmail({
                to: complaint.student.email,
                subject: 'Complaint Status Updated - SHMS',
                html: complaintStatusTemplate(
                    complaint.student.name,
                    complaint._id,
                    complaint.category,
                    status,
                    resolutionNote
                ),
            });
        } catch (emailError) {
            console.error('Email sending failed:', emailError);
            // Continue execution even if email fails
        }

        res.status(200).json({
            success: true,
            message: 'Complaint status updated successfully',
            data: { complaint },
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Assign complaint to staff
// @route   PUT /api/v1/complaints/:id/assign
// @access  Private (Warden, Admin)
exports.assignComplaint = async (req, res, next) => {
    try {
        const { staffId } = req.body;

        if (!staffId) {
            return res.status(400).json({
                success: false,
                message: 'Please provide staff ID',
            });
        }

        // Verify staff exists and has correct role
        const staff = await User.findById(staffId);
        if (!staff || staff.role !== 'staff') {
            return res.status(400).json({
                success: false,
                message: 'Invalid staff member',
            });
        }

        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: 'Complaint not found',
            });
        }

        complaint.assignedTo = staffId;
        complaint.status = 'InProgress';
        await complaint.save();

        await complaint.populate([
            { path: 'student', select: 'name email hostel roomNumber' },
            { path: 'assignedTo', select: 'name email' },
        ]);

        res.status(200).json({
            success: true,
            message: 'Complaint assigned successfully',
            data: { complaint },
        });
    } catch (error) {
        next(error);
    }
};
