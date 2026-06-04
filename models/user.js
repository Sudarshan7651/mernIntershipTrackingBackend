const mongoose = require('mongoose');

const UserSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
        maxlength: 20,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
        maxlength: 100,
        trim: true
    },
    prn: {
        type: String,
        unique: true,
        required: true,
        trim: true,
        minlength: 5,
        maxlength: 20
    },
    role: {
        type: String,
        enum: ['student', 'admin', 'teacher'],
        default: 'student'
    },
    isHod: {
        type: Boolean,
        default: false
    },
    approved: {
        type: Boolean,
        default: false
    },
    department: {
        type:mongoose.Schema.Types.ObjectId,
        ref: 'Department'
    },
    collegeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'College'
    },
    studentCourse: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true,
        default:null
    },
    teacherCourses: [{
        type: Array,
        default: []
    }]
    
});

module.exports = mongoose.model('User', UserSchema);