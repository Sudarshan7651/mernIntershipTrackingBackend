const express = require('express');
const router = express.Router();
const { getAllColleges, addCollege, deleteCollege, editCollege, getSystemStats } = require('../../controllers/admin');
const { protect, isAdmin } = require('../../middleware/auth');

router.get('/colleges', getAllColleges);

router.use(protect, isAdmin);
router.post('/addCollege', addCollege);
router.delete('/deleteCollege/:collegeId', deleteCollege);
router.put('/editCollege/:collegeId', editCollege);
router.get('/stats', getSystemStats);

module.exports = router;
