const internshipModel = require('../../models/internship');
const User = require('../../models/user');
const course = require('../../models/course');
const { errorResponse, successResponse } = require('../../utils/errorResponse');

const applyForInternship = async (req, res) => {
    try {
        const {
            companyName,
            location,
            role,
            workMode,
            stipend,
            startDate,
            endDate,
            description,
            studentId
        } = req.body;

        const offerLetterUrl = req.file ? req.file.path : null;

        if (
            !companyName ||
            !location ||
            !role ||
            !workMode ||
            !stipend ||
            !startDate ||
            !endDate ||
            !description ||
            !offerLetterUrl ||
            !studentId
        ) {
            return errorResponse(
                res,
                400,
                'All fields are required'
            );
        }

        const existingApplication = await internshipModel.findOne({
            studentId
        });

        if (existingApplication) {
            return errorResponse(
                res,
                400,
                'You have already applied for an internship'
            );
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

        return successResponse(
            res,
            201,
            'Internship application submitted successfully',
            internship
        );
    } catch (error) {
        console.error('Apply Internship Error:', error);

        return errorResponse(
            res,
            500,
            'Server Error'
        );
    }
};

const alreadyApplied = async (req, res) => {
    try {

        const studentId = req.user._id;

        const internship = await internshipModel.findOne({
            studentId
        });

        return successResponse(
            res,
            200,
            'Application status fetched successfully',
            {
                isApplied: !!internship
            }
        );
    } catch (error) {
        console.error('Already Applied Error:', error);

        return errorResponse(
            res,
            500,
            'Server Error'
        );
    }
};

const internshipDetails = async (req,res)=>{
    try {
        const user = req.user._id;
        const internship = await internshipModel.findOne({studentId: user});
        return successResponse(
            res,
            200,
            'Internship details fetched successfully',
            internship
        );
    } catch (error) {
        console.error('Internship Details Error:', error);
        return errorResponse(
            res,
            500,
            'Server Error'
        );
    }
}

const addcourse = async (req,res)=>{
    try {
        const user = req.user._id;
        const { courseId } = req.body;

        if (!courseId) {
            return errorResponse(
                res,
                400,
                'Course ID is required'
            );
        }
        
        const userData = await User.findById(user);
        if (!userData) {
            return errorResponse(
                res,
                404,
                'User not found'
            );
        }

        if (userData.studentCourse) {
            return errorResponse(
                res,
                400,
                'You are already pursuing a course'
            );
        }
        userData.studentCourse = courseId;
        await userData.save();

        return successResponse(
            res,
            200,
            'Course added successfully',
            userData
        );
    }catch(error){
        console.error('Add Course Error:', error);
        return errorResponse(
            res,
            500,
            'Server Error'
        );
    }
}

const courseAvailable = async (req,res)=>{
    try {
        const courses = await course.find({});
        return successResponse(
            res,
            200,
            'Courses fetched successfully',
            courses
        );
    } catch (error) {
        console.error('Course Available Error:', error);
        return errorResponse(
            res,
            500,
            'Server Error'
        );
    }
}

const pursuingcourse = async (req,res)=>{
    try {
        const user = req.user._id;
        const userData = await User.findById(user);
        if(!userData.studentCourse){
            return errorResponse(
                res,
                404,
                'You are not pursuing any course'
            );
        }
        return successResponse(
            res,
            200,
            'already pursuing course ',
            userData.studentCourse
        );
    } catch (error) {
        console.error('Course Available Error:', error);
        return errorResponse(
            res,
            500,
            'Server Error'
        );
    }
}

module.exports = {
    applyForInternship,
    alreadyApplied,
    internshipDetails,
    addcourse,
    pursuingcourse,
    courseAvailable
};