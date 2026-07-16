const User = require('../models/User');
const PointsTransaction = require('../models/PointsTransaction');
const { getLevelForPoints } = require('./levelService');

// US-04: Earn points on challenge completion
const DIFFICULTY_MULTIPLIER = { easy: 1, medium: 1.5, hard: 2 };

const calculatePointsForAttempt = (correctCount, difficulty) => {
  const base = correctCount * 10;
  return Math.round(base * (DIFFICULTY_MULTIPLIER[difficulty] || 1));
};

const awardPoints = async (userId, points, reason, challengeAttemptId = null) => {
  await PointsTransaction.create({
    user: userId,
    points,
    reason,
    challengeAttempt: challengeAttemptId,
  });

  const user = await User.findById(userId);
  user.points += points;
  user.level = getLevelForPoints(user.points); // keeps US-05 level in sync
  await user.save();

  return user;
};

module.exports = { calculatePointsForAttempt, awardPoints };
