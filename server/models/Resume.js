const mongoose = require('mongoose');

const ResumeSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    filename: {
        type: String,
        required: true
    },
    filepath: {
        type: String,
        required: true
    },
    uploadDate: {
        type: Date,
        default: Date.now
    },
    fileSize: {
        type: Number,
        required: true
    },
    extractedText: {
        type: String,
        default: ''
    },
    isScanned: {
        type: Boolean,
        default: false
    },
    status: {
        type: String,
        enum: ['uploaded', 'extracting', 'extracted', 'analyzing', 'completed', 'failed'],
        default: 'uploaded'
    },
    analysis: {
        skills: [String],
        experience: String,
        education: [{
            degree: String,
            specialization: String,
            institution: String,
            year: String
        }],
        jobRoles: [String],
        summary: String
    }
});

module.exports = mongoose.model('Resume', ResumeSchema);
