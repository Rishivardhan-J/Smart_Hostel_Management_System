const mongoose = require('mongoose');

const ComplaintSchema = new mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'Student reference is required'],
        },
        category: {
            type: String,
            required: [true, 'Please provide a complaint category'],
            enum: [
                'Electrical',
                'Plumbing',
                'Furniture',
                'Cleaning',
                'Internet',
                'Security',
                'Other',
            ],
        },
        location: {
            type: String,
            required: [true, 'Please provide the location'],
            trim: true,
        },
        description: {
            type: String,
            required: [true, 'Please provide a description'],
            maxlength: [500, 'Description cannot be more than 500 characters'],
        },
        imageUrl: {
            type: String,
        },
        status: {
            type: String,
            enum: ['Pending', 'InProgress', 'Resolved'],
            default: 'Pending',
        },
        assignedTo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        },
        resolutionNote: {
            type: String,
            maxlength: [300, 'Resolution note cannot be more than 300 characters'],
        },
    },
    {
        timestamps: true,
    }
);

// Indexes for efficient querying
ComplaintSchema.index({ student: 1, createdAt: -1 });
ComplaintSchema.index({ status: 1, createdAt: -1 });
ComplaintSchema.index({ assignedTo: 1 });
ComplaintSchema.index({ category: 1 });

module.exports = mongoose.model('Complaint', ComplaintSchema);
