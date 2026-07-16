const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { verifyMoodleCredentials } = require('./moodleService');

const generateToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

// US-02: Login with Moodle credentials
// Verifies against Moodle (mocked for Sprint 1), auto-provisions the local
// User record on first login (so Riwi's Moodle stays the single source of truth
// for identity), and returns a JWT for subsequent requests.
const loginWithMoodle = async (email, password) => {
  const moodleProfile = await verifyMoodleCredentials(email, password);

  if (!moodleProfile) {
    const error = new Error('Invalid Moodle credentials.');
    error.statusCode = 401;
    throw error;
  }

  let user = await User.findOne({ moodleId: moodleProfile.moodleId });
  if (!user) {
    user = await User.create({
      moodleId: moodleProfile.moodleId,
      name: moodleProfile.name,
      email: moodleProfile.email,
      role: moodleProfile.role,
    });
  }

  const token = generateToken(user._id);
  return { user, token };
};

module.exports = { loginWithMoodle, generateToken };
