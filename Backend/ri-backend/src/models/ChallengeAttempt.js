const mongoose = require('mongoose');

// US-08: Complete auto-generated challenge -> stores the coder's graded attempt
const answerSchema = new mongoose.Schema(
  {
    question: { type: mongoose.Schema.Types.ObjectId, ref: 'Question', required: true },
    selectedOptionIndex: { type: Number, required: true },
    isCorrect: { type: Boolean, required: true },
  },
  { _id: false }
);

const challengeAttemptSchema = new mongoose.Schema(
  {
    challenge: { type: mongoose.Schema.Types.ObjectId, ref: 'Challenge', required: true },
    coder: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    answers: [answerSchema],
    score: { type: Number, default: 0 }, // percentage 0-100
    correctCount: { type: Number, default: 0 },
    totalCount: { type: Number, default: 0 },
    timeTakenSeconds: { type: Number, default: 0 },
    topicsMissed: [{ type: String }],
    completedAt: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ChallengeAttempt', challengeAttemptSchema);
