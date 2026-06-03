const express = require('express');
const router = express.Router();
const { applyForInternship } = require('../../controllers/student');
const { protect } = require('../../middleware/auth');
const { alreadyApplied, internshipDetails } = require('../../controllers/student');

router.use(protect);
router.post('/applyInternship', require('../../middleware/upload').single('offerLetterUrl'), applyForInternship);
router.get('/alreadyApplied', alreadyApplied);
router.get('/internshipDetails', internshipDetails);


module.exports = router;
