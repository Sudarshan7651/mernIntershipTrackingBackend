const express = require('express');
const router = express.Router();
const { registerUser, loginUser, logoutUser, currentUser } = require('../../controllers/auth');

router.get('/me', currentUser);

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser);

module.exports = router;
