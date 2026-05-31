const express = require('express');
const router = express.Router();
const college = require('../../controllers/college/college');

router.post('/login', college.loginCollege);
router.get('/hods', college.getHodTeachers);
router.get('/departments/:collegeId', college.getDepartments);
router.post('/addDepartment', college.addDepartment);
router.delete('/deleteDepartment/:departmentId', college.deleteDepartment);


router.post('/addCourse', college.addCourse);
router.delete('/deleteCourse/:courseId', college.deleteCourse);

module.exports = router;