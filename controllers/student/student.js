const express = require('express');
const internshipModel = require('../../models/intership');
const userModel = require('../../models/user');

const applyForInternship = async (req, res) => {
    try {
        const { companyName, location, role, workMode, stipend, startDate, endDate, description, studentId } = req.body;
        
        // Get the file path from multer
        const offerLetterUrl = req.file ? req.file.path : null;
        
        if (!companyName || !location || !role || !workMode || !stipend || !startDate || !endDate || !description || !offerLetterUrl || !studentId) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const internship = await internshipModel.create({
            studentId,
            companyName,
            location,
            role,
            workMode,
            stipend,
            startDate,
            endDate,
            description,
            offerLetterUrl
        });

        res.status(201).json({
            message: 'Internship application submitted successfully',
            data: internship
        });
    

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }


}

module.exports = {
    applyForInternship
};
