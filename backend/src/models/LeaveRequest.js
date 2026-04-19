const mongoose = require('mongoose');

const LeaveRequestSchema = new mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'Student reference is required'],
        },
        fromDate: {
            type: Date,
            required: [true, 'Please provide start date'],
        },
        toDate: {
            type: Date,
            required: [true, 'Please provide end date'],
            validate: {
                validator: function (value) {
                    return value >= this.fromDate;
                },
                message: 'End date must be after or equal to start date',
            },
        },
        reason: {
            type: String,
            required: [true, 'Please provide a reason'],
            maxlength: [500, 'Reason cannot be more than 500 characters'],
        },
        addressDuringLeave: {
            type: String,
            required: [true, 'Please provide address during leave'],
            maxlength: [200, 'Address cannot be more than 200 characters'],
        },
        parentEmail: {
            type: String,
            required: [true, 'Please provide parent email'],
            match: [
                /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                'Please provide a valid parent email',
            ],
        },
        advisorEmail: {
            type: String,
            required: [true, 'Please provide advisor email'],
            match: [
                /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                'Please provide a valid advisor email',
            ],
        },
        status: {
            type: String,
            enum: ['Pending', 'Approved', 'Rejected'],
            default: 'Pending',
        },
        parentApproved: {
            type: Boolean,
            default: false,
        },
        advisorApproved: {
            type: Boolean,
            default: false,
        },
        rejectionReason: {
            type: String,
            maxlength: [200, 'Rejection reason cannot be more than 200 characters'],
        },
    },
    {
        timestamps: true,
    }
);

// Indexes for efficient querying
LeaveRequestSchema.index({ student: 1, createdAt: -1 });
LeaveRequestSchema.index({ status: 1, createdAt: -1 });
LeaveRequestSchema.index({ fromDate: 1, toDate: 1 });

module.exports = mongoose.model('LeaveRequest', LeaveRequestSchema);
