const express = require('express');
const router = express.Router();
const { login, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

router.post('/login', login); // US-02
router.get('/me', protect, getMe); // US-02 / US-03 (role comes back in the payload)

module.exports = router;
