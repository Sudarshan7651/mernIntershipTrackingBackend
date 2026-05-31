const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const dotenv = require('dotenv');
dotenv.config();
const jwt = require('jsonwebtoken');
const User = require('../models/user');

const registerUser = async (req, res) => {
    const { name, email, password, collegeId, prn } = req.body;

    if (!name || !email || !password || !collegeId || !prn) {
        return res.status(400).json({
            message: 'Please provide all required fields'
        });
    }

    if (await User.findOne({ email })) {
        return res.status(400).json({
            message: 'User with this email already exists'
        });
    }

    if (await User.findOne({ prn })) {
        return res.status(400).json({
            message: 'User with this PRN already exists'
        });
    }

    const user = await User.create({
        name,
        email,
        password: await bcrypt.hash(password, 10),
        collegeId,
        prn
    });

    res.status(201).json({
        message: 'User registered successfully',
        data: user
    });

}

const loginUser = async (req, res) => {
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

    if (user.approved==false) {
        return res.status(403).json({
            message: 'Your account is not approved yet. Please wait for approval.'
        });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.status(400).json({
            message: 'Invalid email or password'
        });
    }

    const token = jwt.sign({
        id: user._id
    }, process.env.JWT_SECRET
    );
    res.cookie('token', token);

    res.status(200).json({
        message: 'Login successful',
        data: user,
        token
    });
}

const logoutUser = async (req, res) => {
    res.clearCookie('token');
    res.status(200).json({
        message: 'Logout successful'
    });
}

const currentUser = async (req, res) => {
    const user = await User.findById(req.user.id);
    res.json({ data: user });
};

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    currentUser
};