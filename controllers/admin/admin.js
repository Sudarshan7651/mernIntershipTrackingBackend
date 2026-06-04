const mongoose = require('mongoose');
const College = require('../../models/college');
const User = require('../../models/user');
const Internship = require('../../models/internship');
const { hashPassword } = require('../../utils/passwordHash');
const { errorResponse, successResponse } = require('../../utils/errorResponse');

const addCollege = async (req, res) => {
  try {
    const { name, email, password, code, location } = req.body;
    if (!name || !email || !password || !code || !location) {
      return errorResponse(res, 'All fields are required', 400);
    }
    const existingCollege = await College.findOne({ $or: [{ email }, { code }] });
    if (existingCollege) {
      return errorResponse(res, 'College with this email or code already exists', 400);
    }
    const hashedPassword = await hashPassword(password);
    const newCollege = new College({
      name,
      email,
      password: hashedPassword,
      code,
      location,
    });
    await newCollege.save();
    return successResponse(res, newCollege, 'College added successfully', 201);
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

const getAllColleges = async (req, res) => {
  try {
    const colleges = await College.find().select('-password');
    return successResponse(res, 200, 'Colleges fetched successfully', colleges);
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

const deleteCollege = async (req, res) => {
  try {
    const { collegeId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(collegeId)) {
      return errorResponse(res, 'Invalid college ID', 400);
    }
    const deletedCollege = await College.findByIdAndDelete(collegeId);
    if (!deletedCollege) {
      return errorResponse(res, 'College not found', 404);
    }
    return successResponse(res, null, 'College deleted successfully', 200);
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

const editCollege = async (req, res) => {
  try {
    const { collegeId } = req.params;
    const { name, email, code, location } = req.body;
    if (!mongoose.Types.ObjectId.isValid(collegeId)) {
      return errorResponse(res, 'Invalid college ID', 400);
    }
    const updatedCollege = await College.findByIdAndUpdate(
      collegeId,
      { name, email, code, location },
      { new: true, runValidators: true }
    ).select('-password');
    if (!updatedCollege) {
      return errorResponse(res, 'College not found', 404);
    }
    return successResponse(res, updatedCollege, 'College updated successfully', 200);
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

const getSystemStats = async (req, res) => {
  try {
    const totalColleges = await College.countDocuments();
    const totalUsers = await User.countDocuments();
    const totalInternships = await Internship.countDocuments();
    return successResponse(res, { totalColleges, totalUsers, totalInternships }, 'System stats fetched successfully', 200);
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

module.exports = {
  addCollege,
  getAllColleges,
  deleteCollege,
  editCollege,
  getSystemStats,
};