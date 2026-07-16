const mongoose = require('mongoose');

/**
 * User
 * - US-02 Login with Moodle credentials -> moodleId/email identify the user
 * - US-03 Role-based views (Coder vs TL) -> role field
 * - US-04 Earn points on challenge completion -> points field
 * - US-05 Level and progress bar -> level field (derived from points)
 * - US-12 Onboarding screen -> onboardingCompleted flag
 */
const userSchema = new mongoose.Schema(
  {
    moodleId: { type: String, required: true, unique: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    role: { type: String, enum: ['coder', 'tl', 'admin'], default: 'coder' },
    points: { type: Number, default: 0, min: 0 },
    level: { type: Number, default: 1, min: 1 },
    onboardingCompleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
