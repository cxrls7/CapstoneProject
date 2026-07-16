const express = require('express');
const router = express.Router();

router.use('/auth', require('./authRoutes'));
router.use('/users', require('./userRoutes'));
router.use('/questions', require('./questionRoutes'));
router.use('/challenges', require('./challengeRoutes'));
router.use('/reports', require('./reportRoutes'));

module.exports = router;
