const express = require('express');
const user = require('../models/user');

const isTeacher = (req, res, next) => {
    if (req.user && req.user.role === 'teacher') {
        next();
    } else {
        return res.status(403).json({
            message: 'Access denied'
        });
    }
};

module.exports = isTeacher;