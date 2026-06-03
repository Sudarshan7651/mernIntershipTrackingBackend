const mongoose = require('mongoose');
const user = require('../../models/user');
const { errorResponse, successResponse } = require('../../utils/errorResponse');

const approveStudent = async (req, res) => {
    try {
        const { studentId } = req.params;

        const updatedUser = await user.findByIdAndUpdate(
            studentId,
            { approved: true },
            { new: true }
        );

        if (!updatedUser) {
            return errorResponse(res, 'Student not found', 404);
        }

        return successResponse(res, updatedUser, 'Student approved successfully', 200);
    } catch (error) {
        return errorResponse(res, error.message, 500);
    }
};

const getPendingStudents = async (req, res) => {
    try {
        const { collegeId } = req.params;
        const students = await user.find({ role: 'student', approved: false, collegeId });
        return successResponse(res, students, 'Pending students retrieved successfully', 200);
    } catch (error) {
        return errorResponse(res, error.message, 500);
    }
};

const getStudentsByDepartment = async (req, res) => {
    try {
        const { departmentId } = req.params;
        const students = await user.find({ role: 'student', department: departmentId });
        return successResponse(res, students, 'Students retrieved successfully', 200);
    } catch (error) {
        return errorResponse(res, error.message, 500);
    }
};

const getApprovedStudents = async (req, res) => {
    try {
        const { collegeId } = req.params;
        const students = await user.find({ role: 'student', approved: true, collegeId });
        return successResponse(res, students, 'Approved students retrieved successfully', 200);
    } catch (error) {
        return errorResponse(res, error.message, 500);
    }
};

const rejectStudent = async (req, res) => {
    try {
        const { studentId } = req.params;
        const deletedUser = await user.findByIdAndDelete(studentId);
        if (!deletedUser) {
            return errorResponse(res, 'Student not found', 404);
        }
        return successResponse(res, null, 'Student rejected successfully', 200);
    } catch (error) {
        return errorResponse(res, error.message, 500);
    }
};

module.exports = { 
    approveStudent,
    getPendingStudents,
    getStudentsByDepartment,
    getApprovedStudents,
    rejectStudent
};