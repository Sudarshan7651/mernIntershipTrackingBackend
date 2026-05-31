const mongoose = require('mongoose');
const user = require('../../models/user');

const approveStudent = async (req, res) => {
    try {

        let { studentId } = req.params;

        const updatedUser = await user.findByIdAndUpdate(
            studentId,
            { approved: true },
            { new: true }
        );

        if (!updatedUser) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student approved successfully',
            data: updatedUser
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

const pendingStudentsApprovals = async (req, res) => {
    try {
        const students = await user.find({ role: 'student', approved: false });
        res.status(200).json({
            message: 'Pending students retrieved successfully',
            data: students
        });

    }catch(error){
        res.status(500).json({            
            message: error.message
        });
    }
};
module.exports = { 
    approveStudent,
    pendingStudentsApprovals
 };