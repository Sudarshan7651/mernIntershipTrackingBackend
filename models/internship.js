const mongoose = require('mongoose');

const internshipSchema = mongoose.Schema({
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    companyName: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    role: {
        type: String,
        required: true
    },
    workMode: {
        type: String,
        enum: ['Remote', 'Hybrid', 'Onsite'],
        required: true
    },
    stipend: {
        type: Number,
        required: true
    },
    startDate: {
        type: Date,
        required: true
    },
    endDate: {
        type: Date,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    offerLetterUrl: {
        type: String
    }
});

module.exports = mongoose.model('Internship', internshipSchema);