const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const College = require('../../models/college');
const Department = require('../../models/department');
const Course = require('../../models/course');
const User = require('../../models/user');
const { errorResponse, successResponse } = require('../../utils/errorResponse');

const loginCollege = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        const college = await College.findOne({ email });
        if (!college) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        const isMatch = await bcrypt.compare(password, college.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        const token = jwt.sign({ id: college._id, role: 'college' }, process.env.JWT_SECRET);
        res.cookie('token', token);

        return res.status(200).json({
            message: 'College login successful',
            data: { ...college.toObject(), role: 'college' },
            token
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const addDepartment = async (req, res) => {

    try {
        const { name, code, hod, collegeId } = req.body;
        if (!name || !code || !hod || !collegeId) {
            return res.status(400).json({
                message: 'Please provide all required fields'
            });
        }
        const college = await College.findById(collegeId);
        if (!college) {
            return res.status(404).json({
                message: 'College not found'
            });
        }
        const existingDepartment = await Department.findOne({ code });
        if (existingDepartment) {
            return res.status(400).json({
                message: 'Department with this code already exists'
            });
        }
        const addedDepartment = await Department.create({
            name,
            code,
            hod,
            collegeId
        });
        res.status(201).json({
            message: 'Department added successfully',
            data: addedDepartment
        });
    } catch (error) {
        res.status(500).json({

            message: error.message
        });
    }
};

const deleteDepartment = async (req, res) => {
    try {
        const { departmentId } = req.params;
        if (!mongoose.Types.ObjectId.isValid(departmentId)) {
            return res.status(400).json({
                message: 'Invalid department ID'
            });
        }
        const deletedDepartment = await Department.findByIdAndDelete(departmentId);
        if (!deletedDepartment) {
            return res.status(404).json({
                message: 'Department not found'
            });
        }
        res.status(200).json({
            message: 'Department deleted successfully',
            data: deletedDepartment
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    };
};

const getHodTeachers = async (req, res) => {
    try {
        const hodTeachers = await User.find({ role: 'teacher', isHod: true }).select('_id name email');
        res.status(200).json({
            message: 'HOD teachers fetched successfully',
            data: hodTeachers
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getDepartments = async (req, res) => {
    try {
        const { collegeId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(collegeId)) {
            return res.status(400).json({ message: 'Invalid college ID' });
        }

        const departments = await Department.find({ collegeId })
            .populate('hod', 'name email')
            .populate('collegeId', 'name code');

        res.status(200).json({
            message: 'Departments fetched successfully',
            data: departments
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const addCourse = async (req, res) => {
    const { name, code, department, collegeId } = req.body;
    try {
        if (!name || !code || !department || !collegeId) {
            return res.status(400).json({
                message: 'Please provide all required fields'
            });
        };

        const courseExists = await Course.findOne({ code, collegeId });
        if (courseExists) {
            return res.status(400).json({
                message: 'Course with this code already exists'
            });
        }

        if (!mongoose.Types.ObjectId.isValid(department) || !mongoose.Types.ObjectId.isValid(collegeId)) {
            return res.status(400).json({
                message: 'Invalid department or college ID'
            });
        }
        const course = await Course.create({
            name,
            code,
            department,
            collegeId
        });
        res.status(201).json({
            message: 'Course added successfully',
            data: course
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const deleteCourse = async (req, res) => {
    try {
        const { courseId } = req.params;
        if (!mongoose.Types.ObjectId.isValid(courseId)) {
            return res.status(400).json({
                message: 'Invalid course ID'
            });
        }
        const deletedCourse = await Course.findByIdAndDelete(courseId);
        if (!deletedCourse) {
            return res.status(404).json({
                message: 'Course not found'
            });
        }
        res.status(200).json({
            message: 'Course deleted successfully',
            data: deletedCourse
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const approveStudent = async (req, res) => {
    try {
        const { studentId } = req.params;

        const updatedUser = await User.findByIdAndUpdate(
            studentId,
            { approved: true },
            { new: true }
        );

        if (!updatedUser) {
            return errorResponse(res, 404, 'Student not found');
        }

        return successResponse(res, 200, 'Student approved successfully', updatedUser);
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

const getPendingStudents = async (req, res) => {
    try {
        const { collegeId } = req.params;
        const students = await User.find({ role: 'student', approved: false, collegeId });
        return successResponse(res, 200, 'Pending students retrieved successfully', students);
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

const getStudentsByDepartment = async (req, res) => {
    try {
        const { departmentId } = req.params;
        const students = await User.find({ role: 'student', department: departmentId });
        return successResponse(res, 200, 'Students retrieved successfully', students);
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

const getApprovedStudents = async (req, res) => {
    try {
        const { collegeId } = req.params;
        const students = await User.find({ role: 'student', approved: true, collegeId });
        return successResponse(res, 200, 'Approved students retrieved successfully', students);
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

const rejectStudent = async (req, res) => {
    try {
        const { studentId } = req.params;
        const deletedUser = await User.findByIdAndDelete(studentId);
        if (!deletedUser) {
            return errorResponse(res, 404, 'Student not found');
        }
        return successResponse(res, 200, 'Student rejected successfully', null);
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

module.exports = {
    addDepartment,
    deleteDepartment,
    loginCollege,
    getHodTeachers,
    getDepartments,
    addCourse,
    deleteCourse,
    approveStudent,
    getPendingStudents,
    getStudentsByDepartment,
    getApprovedStudents,
    rejectStudent
};