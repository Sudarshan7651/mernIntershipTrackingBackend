const College = require('../../models/college');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const addCollege = async (req, res) => {
    try{
        const { name, email, password, code, location } = req.body;
        if (!name || !email || !password || !code || !location) {
            return res.status(400).json({
                message: 'Please provide all required fields'
            });
        }
        const existingCollege = await College.findOne({ email });
        if (existingCollege) {
            return res.status(400).json({
                message: 'College with this email already exists'
            });
        }
        const addedCollege = await College.create({
            name,
            email,
            password: await bcrypt.hash(password, 10),
            code,
            location
        });
        res.status(201).json({
            message: 'College added successfully',
            data: addedCollege
        });
    }
    catch(error){
        res.status(500).json({
            message: error.message
        });
    }
};

const getAllColleges = async (req, res) => {
    try {
        const colleges = await College.find().select('_id name email code location');
        res.status(200).json({
            message: 'Colleges fetched successfully',
            data: colleges
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteCollege = async (req, res) => {
    try{
        const { collegeId } = req.params;
        if (!mongoose.Types.ObjectId.isValid(collegeId)) {
            return res.status(400).json({
                message: 'Invalid college ID'
            });
        }
        const deletedCollege = await College.findByIdAndDelete(collegeId);
        if (!deletedCollege) {
            return res.status(404).json({
                message: 'College not found'
            });
        }
        res.status(200).json({
            message: 'College deleted successfully',
            data: deletedCollege
        });
    }catch(error){
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { addCollege, deleteCollege, getAllColleges };