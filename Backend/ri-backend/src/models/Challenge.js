const mongoose = require('mongoose');

/**
 * Challenge
 * - US-07 Auto-generate challenge by module/topic (type: 'auto')
 * - Also supports TL-built custom challenges (type: 'custom') for future sprints
 */
const challengeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    module: { type: String, required: true },
    topic: { type: String },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], required: true },
    type: { type: String, enum: ['auto', 'custom'], default: 'auto' },
    questions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Question' }],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    assignedTo: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    status: { type: String, enum: ['draft', 'published', 'archived'], default: 'draft' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Challenge', challengeSchema);
