const mongoose = require('mongoose');

// US-04: Earn points on challenge completion -> auditable transaction log
const pointsTransactionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    points: { type: Number, required: true },
    reason: { type: String, required: true },
    challengeAttempt: { type: mongoose.Schema.Types.ObjectId, ref: 'ChallengeAttempt' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('PointsTransaction', pointsTransactionSchema);
