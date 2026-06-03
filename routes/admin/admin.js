const express = require('express');
const router = express.Router();
const admin  = require('../../controllers/admin/admin');

// Admin route to get all colleges
router.get('/colleges', admin.getAllColleges);

// Admin route to add college
router.post('/addCollege', admin.addCollege);

// Admin route to delete college
router.delete('/deleteCollege/:collegeId', admin.deleteCollege);

// Admin route to edit college
router.put('/editCollege/:collegeId', admin.editCollege);

// Admin route to get system stats
router.get('/stats', admin.getSystemStats);

module.exports = router;