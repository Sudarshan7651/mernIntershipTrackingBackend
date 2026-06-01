module.exports = {
  // Auth messages
  AUTH: {
    REGISTER_SUCCESS: 'User registered successfully',
    LOGIN_SUCCESS: 'Login successful',
    LOGOUT_SUCCESS: 'Logout successful',
    INVALID_CREDENTIALS: 'Invalid email or password',
    USER_EXISTS: 'User with this email already exists',
    PRN_EXISTS: 'User with this PRN already exists',
    ACCOUNT_NOT_APPROVED: 'Your account is not approved yet. Please wait for approval.',
    ACCESS_DENIED: 'Access denied',
  },

  // Validation messages
  VALIDATION: {
    REQUIRED_FIELDS: 'Please provide all required fields',
    INVALID_ID: 'Invalid ID format',
  },

  // Student messages
  STUDENT: {
    APPROVE_SUCCESS: 'Student approved successfully',
    STUDENT_NOT_FOUND: 'Student not found',
    APPROVE_PENDING: 'Pending students retrieved successfully',
    INTERNSHIP_APPLY_SUCCESS: 'Internship application submitted successfully',
  },

  // College messages
  COLLEGE: {
    LOGIN_SUCCESS: 'College login successful',
    ADD_SUCCESS: 'College added successfully',
    DELETE_SUCCESS: 'College deleted successfully',
    FETCH_SUCCESS: 'Colleges fetched successfully',
    COLLEGE_NOT_FOUND: 'College not found',
    COLLEGE_EXISTS: 'College with this email already exists',
  },

  // Department messages
  DEPARTMENT: {
    ADD_SUCCESS: 'Department added successfully',
    DELETE_SUCCESS: 'Department deleted successfully',
    DEPARTMENT_NOT_FOUND: 'Department not found',
    DEPARTMENT_EXISTS: 'Department with this code already exists',
  },

  // General messages
  SERVER_ERROR: 'Server Error',
};
