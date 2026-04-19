const LeaveRequest = require('../models/LeaveRequest');
const { sendEmail } = require('../config/email');
const {
    leaveApprovalTemplate,
    leaveRequestNotificationTemplate,
} = require('../utils/emailTemplates');
const { validationResult } = require('express-validator');

// @desc    Get all leave requests
// @route   GET /api/v1/leaves
// @access  Private
exports.getLeaveRequests = async (req, res, next) => {
    try {
        const { status, page = 1, limit = 10 } = req.query;

        // Build query
        const query = {};

        // Students can only see their own leave requests
        if (req.user.role === 'student') {
            query.student = req.user.id;
        }

        // Filter by status
        if (status) {
            query.status = status;
        }

        // Pagination
        const skip = (parseInt(page) - 1) * parseInt(limit);
        const total = await LeaveRequest.countDocuments(query);

        const leaves = await LeaveRequest.find(query)
            .populate('student', 'name email hostel roomNumber')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit));

        res.status(200).json({
            success: true,
            message: 'Leave requests retrieved successfully',
            data: { leaves },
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

// @desc    Create new leave request
// @route   POST /api/v1/leaves
// @access  Private (Student)
exports.createLeaveRequest = async (req, res, next) => {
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

        const {
            fromDate,
            toDate,
            reason,
            addressDuringLeave,
            parentEmail,
            advisorEmail,
        } = req.body;

        const leave = await LeaveRequest.create({
            student: req.user.id,
            fromDate,
            toDate,
            reason,
            addressDuringLeave,
            parentEmail,
            advisorEmail,
        });

        await leave.populate('student', 'name email hostel roomNumber');

        // Send notification emails to parent and advisor
        try {
            const emailPromises = [
                sendEmail({
                    to: parentEmail,
                    subject: 'Leave Request Approval Required - SHMS',
                    html: leaveRequestNotificationTemplate(
                        req.user.name,
                        fromDate,
                        toDate,
                        reason
                    ),
                }),
                sendEmail({
                    to: advisorEmail,
                    subject: 'Leave Request Approval Required - SHMS',
                    html: leaveRequestNotificationTemplate(
                        req.user.name,
                        fromDate,
                        toDate,
                        reason
                    ),
                }),
            ];

            await Promise.all(emailPromises);
        } catch (emailError) {
            console.error('Email notification failed:', emailError);
            // Continue execution even if email fails
        }

        res.status(201).json({
            success: true,
            message: 'Leave request created successfully',
            data: { leave },
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single leave request
// @route   GET /api/v1/leaves/:id
// @access  Private
exports.getLeaveRequest = async (req, res, next) => {
    try {
        const leave = await LeaveRequest.findById(req.params.id).populate(
            'student',
            'name email hostel roomNumber'
        );

        if (!leave) {
            return res.status(404).json({
                success: false,
                message: 'Leave request not found',
            });
        }

        // Students can only view their own leave requests
        if (
            req.user.role === 'student' &&
            leave.student._id.toString() !== req.user.id
        ) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to view this leave request',
            });
        }

        res.status(200).json({
            success: true,
            message: 'Leave request retrieved successfully',
            data: { leave },
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Approve/Reject leave request
// @route   PUT /api/v1/leaves/:id/approve
// @access  Private (Warden, Advisor, Admin)
exports.approveLeaveRequest = async (req, res, next) => {
    try {
        const { approve, rejectionReason, approvalType } = req.body;

        if (approve === undefined) {
            return res.status(400).json({
                success: false,
                message: 'Please provide approval status',
            });
        }

        const leave = await LeaveRequest.findById(req.params.id).populate(
            'student',
            'name email'
        );

        if (!leave) {
            return res.status(404).json({
                success: false,
                message: 'Leave request not found',
            });
        }

        // Update approval based on type
        if (approvalType === 'parent') {
            leave.parentApproved = approve;
        } else if (approvalType === 'advisor') {
            leave.advisorApproved = approve;
        } else {
            // Default: warden/admin approves both
            leave.parentApproved = approve;
            leave.advisorApproved = approve;
        }

        // Update overall status
        if (!approve) {
            leave.status = 'Rejected';
            if (rejectionReason) {
                leave.rejectionReason = rejectionReason;
            }
        } else if (leave.parentApproved && leave.advisorApproved) {
            leave.status = 'Approved';
        }

        await leave.save();

        // Send email notification to student
        try {
            await sendEmail({
                to: leave.student.email,
                subject: `Leave Request ${leave.status} - SHMS`,
                html: leaveApprovalTemplate(
                    leave.student.name,
                    leave.fromDate,
                    leave.toDate,
                    leave.status,
                    leave.rejectionReason
                ),
            });
        } catch (emailError) {
            console.error('Email sending failed:', emailError);
            // Continue execution even if email fails
        }

        res.status(200).json({
            success: true,
            message: `Leave request ${leave.status.toLowerCase()} successfully`,
            data: { leave },
        });
    } catch (error) {
        next(error);
    }
};
