/**
 * Moodle Service (MOCK)
 * -----------------------------------------------------------------
 * US-01 Access RI from Riwi's Moodle page
 * US-02 Login with Moodle credentials
 *
 * Riwi's real Moodle API/SSO credentials were not available during
 * Sprint 1, so this service simulates Moodle's authentication response
 * with an in-memory user list. This keeps the rest of the app (JWT
 * issuance, roles, etc.) fully functional and demo-able.
 *
 * TO SWITCH TO THE REAL MOODLE API LATER:
 * Replace the body of verifyMoodleCredentials() with a call to
 * Moodle's web service (e.g. core_user_get_users_by_field after
 * validating credentials via Moodle's token/OAuth2 endpoint), keeping
 * the same return shape: { moodleId, name, email, role } | null
 * -----------------------------------------------------------------
 */

const mockMoodleUsers = [
  { moodleId: 'moodle-001', name: 'Karen Ortiz', email: 'karen.ortiz@riwi.io', role: 'tl', password: 'demo1234' },
  { moodleId: 'moodle-002', name: 'Carlos Molina', email: 'carlos.molina@riwi.io', role: 'coder', password: 'demo1234' },
  { moodleId: 'moodle-003', name: 'Gianna Solano', email: 'gianna.solano@riwi.io', role: 'coder', password: 'demo1234' },
];

const verifyMoodleCredentials = async (email, password) => {
  const match = mockMoodleUsers.find((u) => u.email === email && u.password === password);
  if (!match) return null;
  const { password: _pw, ...moodleProfile } = match;
  return moodleProfile;
};

module.exports = { verifyMoodleCredentials };
