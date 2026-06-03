const express = require('express');
const router = express.Router();
const {
  loginCollege,
  addDepartment,
  deleteDepartment,
  getDepartments,
  getHodTeachers,
  addCourse,
  deleteCourse,
  getStudentsByDepartment,
  getPendingStudents,
  approveStudent,
  getApprovedStudents,
  rejectStudent
} = require('../../controllers/college');
const { protect, isCollege } = require('../../middleware/auth');

router.post('/login', loginCollege);

router.use(protect, isCollege);

// College route to add department
router.post('/addDepartment', addDepartment);

// College route to delete department
router.delete('/deleteDepartment/:departmentId', deleteDepartment);

// College route to get departments
router.get('/departments/:collegeId', getDepartments);

// College route to get HOD teachers
router.get('/hods', getHodTeachers);

// College route to add course
router.post('/addCourse', addCourse);

// College route to delete course
router.delete('/deleteCourse/:courseId', deleteCourse);

// College route to get students by department
router.get('/students/:departmentId', getStudentsByDepartment);

// College route to get pending approvals
router.get('/pending-approvals/:collegeId', getPendingStudents);

// College route to approve student
router.get('/approveStudent/:studentId', approveStudent);

// College route to get approved students
router.get('/approved-students/:collegeId', getApprovedStudents);

// College route to reject student
router.delete('/rejectStudent/:studentId', rejectStudent);

module.exports = router;
