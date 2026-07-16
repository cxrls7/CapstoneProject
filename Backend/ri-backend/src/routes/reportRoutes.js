const express = require('express');
const router = express.Router();
const { getIndividualReport, getMyHistory } = require('../controllers/reportController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');

router.get('/attempt/:attemptId', protect, authorize('tl', 'admin'), getIndividualReport); // US-09
router.get('/me/history', protect, authorize('coder'), getMyHistory); // US-10

module.exports = router;
