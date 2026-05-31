const express = require('express');
const router = express.Router();
const { loginTeacher } = require('../../controllers/teacher/login');

router.post('/login', loginTeacher);

module.exports = router;