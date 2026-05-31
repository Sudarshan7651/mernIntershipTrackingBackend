const mongoose = require('mongoose');
const collegeSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100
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
        trim: true
    },
    code: {
        type: String,
        required: true,
        unique: true,
        maxlength: 20
    },
    location: {
        type: String,
        required: true,
        trim: true,
        maxlength: 200
    },
});

module.exports = mongoose.model('College', collegeSchema);