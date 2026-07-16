const express = require('express');
const router = express.Router();
const {
  createAutoChallenge,
  previewChallenge,
  publishChallenge,
  getChallengeForCoder,
  submitChallengeAttempt,
} = require('../controllers/challengeController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');

// US-07: TL-only actions
router.post('/generate', protect, authorize('tl', 'admin'), createAutoChallenge);
router.get('/:id/preview', protect, authorize('tl', 'admin'), previewChallenge);
router.patch('/:id/publish', protect, authorize('tl', 'admin'), publishChallenge);

// US-08: Coder-only actions
router.get('/:id', protect, authorize('coder'), getChallengeForCoder);
router.post('/:id/submit', protect, authorize('coder'), submitChallengeAttempt);

module.exports = router;
