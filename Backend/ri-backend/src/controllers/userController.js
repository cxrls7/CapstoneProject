const asyncHandler = require('../utils/asyncHandler');
const { getProgressToNextLevel } = require('../services/levelService');

// US-05: Level and progress bar
const getMyProgress = asyncHandler(async (req, res) => {
  const progress = getProgressToNextLevel(req.user.points);
  res.status(200).json({ success: true, points: req.user.points, ...progress });
});

// US-12: Onboarding screen for new coders — mark as completed once shown/skipped
const completeOnboarding = asyncHandler(async (req, res) => {
  req.user.onboardingCompleted = true;
  await req.user.save();
  res.status(200).json({ success: true, onboardingCompleted: true });
});

module.exports = { getMyProgress, completeOnboarding };
