const asyncHandler = require('../utils/asyncHandler');
const { loginWithMoodle } = require('../services/authService');

// US-02: Login with Moodle credentials
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required.' });
  }

  const { user, token } = await loginWithMoodle(email, password);

  res.status(200).json({
    success: true,
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      points: user.points,
      level: user.level,
      onboardingCompleted: user.onboardingCompleted,
    },
  });
});

// US-02: session check — confirms the token is still valid and returns the current user
const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({ success: true, user: req.user });
});

module.exports = { login, getMe };
