const jwt = require('jsonwebtoken');
const User = require('../models/user');
const College = require('../models/college');

/**
 * protect – verifies the JWT from the Authorization header or the `token` cookie
 * and attaches the full user/college document to req.user.
 */
const protect = async (req, res, next) => {
  try {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
    } else if (req.headers['token']) {
      token = req.headers['token'];
    }

    if (!token) {
      return res.status(401).json({ message: 'Not authorized. No token provided.' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // College accounts carry role: 'college' in the payload
    if (decoded.role === 'college') {
      const college = await College.findById(decoded.id).select('-password');
      if (!college) return res.status(401).json({ message: 'College account not found.' });
      req.user = { ...college.toObject(), role: 'college' };
    } else {
      const user = await User.findById(decoded.id).select('-password');
      if (!user) return res.status(401).json({ message: 'User not found.' });
      req.user = user.toObject();
    }

    next();
  } catch (error) {
    return res.status(401).json({ message: 'Not authorized. Token is invalid or expired.' });
  }
};

/** isAdmin – must come after protect */
const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') return next();
  return res.status(403).json({ message: 'Access denied. Admins only.' });
};

/** isTeacher – must come after protect */
const isTeacher = (req, res, next) => {
  if (req.user && req.user.role === 'teacher') return next();
  return res.status(403).json({ message: 'Access denied. Teachers only.' });
};

/** isCollege – must come after protect */
const isCollege = (req, res, next) => {
  if (req.user && req.user.role === 'college') return next();
  return res.status(403).json({ message: 'Access denied. College accounts only.' });
};

module.exports = { protect, isAdmin, isTeacher, isCollege };
