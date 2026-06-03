const User = require('../../models/user');
const { hashPassword, comparePassword } = require('../../utils/passwordHash');
const { errorResponse, successResponse } = require('../../utils/errorResponse');
const { generateToken } = require('../../utils/jwt');

const registerUser = async (req, res) => {
  try {
    const { name, email, password, collegeId, prn } = req.body;

    if (!name || !email || !password || !collegeId || !prn) {
      return errorResponse(res, 400, 'Please provide all required fields');
    }

    if (await User.findOne({ email })) {
      return errorResponse(res, 400, 'User with this email already exists');
    }

    if (await User.findOne({ prn })) {
      return errorResponse(res, 400, 'User with this PRN already exists');
    }

    const hashedPassword = await hashPassword(password);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      collegeId,
      prn,
    });

    return successResponse(res, 201, 'User registered successfully', user);
  } catch (error) {
    return errorResponse(res, 500, 'Server error during registration', error);
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return errorResponse(res, 400, 'Please provide all required fields');
    }

    const user = await User.findOne({ email });
    if (!user) {
      return errorResponse(res, 400, 'Invalid email or password');
    }

    if (user.approved === false) {
      return errorResponse(res, 403, 'Your account is not approved yet. Please wait for approval.');
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return errorResponse(res, 400, 'Invalid email or password');
    }

    const token = generateToken(user._id);
    res.cookie('token', token);

    return successResponse(res, 200, 'Login successful', { user, token });
  } catch (error) {
    return errorResponse(res, 500, 'Server error during login', error);
  }
};

const logoutUser = async (req, res) => {
  try {
    res.clearCookie('token');
    return successResponse(res, 200, 'Logout successful');
  } catch (error) {
    return errorResponse(res, 500, 'Server error during logout', error);
  }
};

const currentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user._id || req.user.id).select('-password');
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }
    return successResponse(res, 200, 'Current user retrieved', user);
  } catch (error) {
    return errorResponse(res, 500, 'Server error fetching current user', error);
  }
};

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  currentUser,
};
