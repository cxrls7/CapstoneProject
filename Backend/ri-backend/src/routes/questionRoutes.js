const express = require('express');
const router = express.Router();
const { createQuestion, listQuestions } = require('../controllers/questionController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');

router.post('/', protect, authorize('tl', 'admin'), createQuestion); // US-06
router.get('/', protect, authorize('tl', 'admin'), listQuestions); // US-06

module.exports = router;
