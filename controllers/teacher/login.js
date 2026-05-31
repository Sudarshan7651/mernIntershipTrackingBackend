const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const dotenv = require('dotenv');
dotenv.config();
const jwt = require('jsonwebtoken');
const User = require('../../models/user');

const loginTeacher = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: 'Please provide all required fields'
        });
    }
    const user = await User.findOne({ email });

    if (!user) {
        return res.status(400).json({
            message: 'Invalid email or password'
        });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.status(400).json({
            message: 'Invalid email or password'
        });
    }

    if (user.role !== 'teacher') {
        return res.status(403).json({
            message: 'Access denied'
        });
    }

    const token = jwt.sign({
        id: user._id
    }, process.env.JWT_SECRET
    );
    res.cookie('token', token);

    res.status(200).json({
        message: 'Teacher Login successful',
        data: user,
        token
    });
}

module.exports = {
    loginTeacher
};