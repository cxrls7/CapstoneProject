const ChallengeAttempt = require('../models/ChallengeAttempt');

// US-09: Automatic individual performance report (generated right after a challenge)
const buildIndividualReport = async (attemptId) => {
  const attempt = await ChallengeAttempt.findById(attemptId)
    .populate('challenge', 'title module topic difficulty')
    .populate('coder', 'name email');

  if (!attempt) {
    const error = new Error('Challenge attempt not found.');
    error.statusCode = 404;
    throw error;
  }

  return {
    coder: attempt.coder,
    challenge: attempt.challenge,
    score: attempt.score,
    correctCount: attempt.correctCount,
    totalCount: attempt.totalCount,
    timeTakenSeconds: attempt.timeTakenSeconds,
    topicsMissed: attempt.topicsMissed,
    completedAt: attempt.completedAt,
  };
};

// US-10: Personal performance history view
const getPersonalHistory = async (coderId) => {
  const attempts = await ChallengeAttempt.find({ coder: coderId, completedAt: { $ne: null } })
    .sort({ completedAt: -1 })
    .populate('challenge', 'title module topic difficulty');

  return attempts.map((a) => ({
    challengeTitle: a.challenge?.title,
    module: a.challenge?.module,
    score: a.score,
    completedAt: a.completedAt,
  }));
};

module.exports = { buildIndividualReport, getPersonalHistory };
