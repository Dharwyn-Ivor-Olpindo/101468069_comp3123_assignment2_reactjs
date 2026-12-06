const express = require('express');
const { signup, login, getMe } = require('../controllers/authController');
const { signupValidation, loginValidation } = require('../validators/authValidator');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/auth/signup', signupValidation, signup);
router.post('/auth/login', loginValidation, login);
router.get('/auth/me', protect, getMe);

module.exports = router;