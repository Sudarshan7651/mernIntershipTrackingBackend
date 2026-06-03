const internshipModel = require('../../models/internship');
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



module.exports = {
    applyForInternship,
    alreadyApplied,
    internshipDetails
};