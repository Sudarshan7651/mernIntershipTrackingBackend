const User = require('../../models/user');
const { comparePassword } = require('../../utils/passwordHash');
const { errorResponse, successResponse } = require('../../utils/errorResponse');
const { generateToken } = require('../../utils/jwt');

const loginTeacher = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return errorResponse(res, 'Please provide all required fields', 400);
        }
        
        const user = await User.findOne({ email });

        if (!user) {
            return errorResponse(res, 'Invalid email or password', 400);
        }

        const isMatch = await comparePassword(password, user.password);
        if (!isMatch) {
            return errorResponse(res, 'Invalid email or password', 400);
        }

        if (user.role !== 'teacher') {
            return errorResponse(res, 'Access denied', 403);
        }

        const token = generateToken(user._id);
        res.cookie('token', token);

        return successResponse(res, { user, token }, 'Teacher Login successful', 200);
    } catch (error) {
        return errorResponse(res, error.message, 500);
    }
}

module.exports = {
    loginTeacher
};