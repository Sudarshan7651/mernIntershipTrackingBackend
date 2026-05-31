const express = require('express');
const router = express.Router();
const student = require('../../controllers/student/student');

router.post('/applyInternship', student.applyForInternship);

module.exports = router;