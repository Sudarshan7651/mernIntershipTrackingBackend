const express = require('express');
const router = express.Router();
const student = require('../../controllers/student/student');
const upload = require('../../middleware/upload');

router.post('/applyInternship', upload.single('offerLetterUrl'), student.applyForInternship);

module.exports = router;
