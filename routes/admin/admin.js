const express = require('express');
const router = express.Router();
const admin  = require('../../controllers/admin/admin'); 

// Admin route to get all colleges

router.get('/colleges', admin.getAllColleges);
router.post('/addCollege', admin.addCollege);
router.delete('/deleteCollege/:collegeId', admin.deleteCollege);

module.exports = router;