const express = require('express');
const router = express.Router();
const teacher = require('../../controllers/teacher/teacher');

router.get('/approveStudent/:studentId', teacher.approveStudent);//approve student by teacher

router.get('/pending-approvals/:collegeId', teacher.pendingStudentsApprovals);//get pending students approvals for a college

module.exports = router;