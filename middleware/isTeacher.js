/**
 * isTeacher – standalone role-check middleware.
 * Kept for backward compatibility; prefer using the central
 * auth.js middleware (protect + isTeacher) instead.
 */
const isTeacher = (req, res, next) => {
  if (req.user && req.user.role === 'teacher') {
    return next();
  }
  return res.status(403).json({ message: 'Access denied. Teachers only.' });
};

module.exports = isTeacher;