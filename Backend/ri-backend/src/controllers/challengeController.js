const asyncHandler = require('../utils/asyncHandler');
const Challenge = require('../models/Challenge');
const ChallengeAttempt = require('../models/ChallengeAttempt');
const { generateChallenge } = require('../services/challengeGeneratorService');
const { calculatePointsForAttempt, awardPoints } = require('../services/pointsService');
const { buildIndividualReport } = require('../services/reportService');

// US-07: TL selects a module/topic to auto-generate a challenge
const createAutoChallenge = asyncHandler(async (req, res) => {
  const { module, topic, difficulty, questionCount } = req.body;
  const challenge = await generateChallenge({
    module,
    topic,
    difficulty,
    questionCount,
    createdBy: req.user._id,
  });
  res.status(201).json({ success: true, challenge });
});

// US-07: TL previews a generated challenge before publishing it
const previewChallenge = asyncHandler(async (req, res) => {
  const challenge = await Challenge.findById(req.params.id).populate('questions');
  if (!challenge) {
    return res.status(404).json({ success: false, message: 'Challenge not found.' });
  }
  res.status(200).json({ success: true, challenge });
});

// US-07: TL publishes a previewed challenge, optionally assigning it to specific coders
const publishChallenge = asyncHandler(async (req, res) => {
  const { assignedTo } = req.body;
  const challenge = await Challenge.findById(req.params.id);
  if (!challenge) {
    return res.status(404).json({ success: false, message: 'Challenge not found.' });
  }
  challenge.status = 'published';
  if (Array.isArray(assignedTo)) challenge.assignedTo = assignedTo;
  await challenge.save();
  res.status(200).json({ success: true, challenge });
});

// US-08: Coder fetches a published challenge to answer it (correct answers hidden)
const getChallengeForCoder = asyncHandler(async (req, res) => {
  const challenge = await Challenge.findOne({ _id: req.params.id, status: 'published' }).populate(
    'questions',
    'text options module topic difficulty'
  );
  if (!challenge) {
    return res.status(404).json({ success: false, message: 'Challenge not available.' });
  }
  res.status(200).json({ success: true, challenge });
});

// US-08: Coder submits answers -> grade, save attempt, award points (US-04), build report (US-09)
const submitChallengeAttempt = asyncHandler(async (req, res) => {
  const { answers, timeTakenSeconds } = req.body; // answers: [{ questionId, selectedOptionIndex }]

  const challenge = await Challenge.findById(req.params.id).populate('questions');
  if (!challenge) {
    return res.status(404).json({ success: false, message: 'Challenge not found.' });
  }

  let correctCount = 0;
  const topicsMissed = new Set();

  const gradedAnswers = (answers || []).map((a) => {
    const question = challenge.questions.find((q) => q._id.toString() === a.questionId);
    const isCorrect = !!question && question.correctOptionIndex === a.selectedOptionIndex;
    if (isCorrect) {
      correctCount += 1;
    } else if (question) {
      topicsMissed.add(question.topic);
    }
    return { question: a.questionId, selectedOptionIndex: a.selectedOptionIndex, isCorrect };
  });

  const totalCount = challenge.questions.length;
  const score = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  const attempt = await ChallengeAttempt.create({
    challenge: challenge._id,
    coder: req.user._id,
    answers: gradedAnswers,
    score,
    correctCount,
    totalCount,
    timeTakenSeconds,
    topicsMissed: Array.from(topicsMissed),
    completedAt: new Date(),
  });

  // US-04: points event triggered by challenge completion
  const points = calculatePointsForAttempt(correctCount, challenge.difficulty);
  const updatedUser = await awardPoints(
    req.user._id,
    points,
    `Completed challenge: ${challenge.title}`,
    attempt._id
  );

  // US-09: report generated automatically right after completion
  const report = await buildIndividualReport(attempt._id);

  res.status(201).json({
    success: true,
    attempt,
    pointsAwarded: points,
    totalPoints: updatedUser.points,
    level: updatedUser.level,
    report,
  });
});

module.exports = {
  createAutoChallenge,
  previewChallenge,
  publishChallenge,
  getChallengeForCoder,
  submitChallengeAttempt,
};
