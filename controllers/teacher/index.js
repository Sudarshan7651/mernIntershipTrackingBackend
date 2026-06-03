const { approveStudent, getPendingStudents, getStudentsByDepartment, getApprovedStudents, rejectStudent } = require('./teacher');
const { loginTeacher } = require('./login');

module.exports = {
  approveStudent,
  getPendingStudents,
  getStudentsByDepartment,
  getApprovedStudents,
  rejectStudent,
  loginTeacher,
};
