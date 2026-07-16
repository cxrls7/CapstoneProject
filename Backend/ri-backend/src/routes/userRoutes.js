const express = require('express');
const router = express.Router();
const { getMyProgress, completeOnboarding } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.get('/me/progress', protect, getMyProgress); // US-05
router.post('/me/onboarding-complete', protect, completeOnboarding); // US-12

module.exports = router;
