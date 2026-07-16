const Question = require('../models/Question');
const Challenge = require('../models/Challenge');

// US-07: Auto-generate challenge by module/topic
// Pulls a random sample from the US-06 question bank and creates a draft Challenge.
const DEFAULT_QUESTION_COUNT = 5;

const generateChallenge = async ({ module, topic, difficulty, createdBy, questionCount }) => {
  if (!module) {
    const error = new Error('A module is required to generate a challenge.');
    error.statusCode = 400;
    throw error;
  }

  const matchFilter = { module };
  if (topic) matchFilter.topic = topic;
  if (difficulty) matchFilter.difficulty = difficulty;

  const pool = await Question.aggregate([
    { $match: matchFilter },
    { $sample: { size: questionCount || DEFAULT_QUESTION_COUNT } },
  ]);

  if (pool.length === 0) {
    const error = new Error('No questions available in the bank for the selected module/topic.');
    error.statusCode = 404;
    throw error;
  }

  const challenge = await Challenge.create({
    title: `${module}${topic ? ' - ' + topic : ''} Challenge`,
    module,
    topic,
    difficulty: difficulty || 'medium',
    type: 'auto',
    questions: pool.map((q) => q._id),
    createdBy,
    status: 'draft', // TL previews it before publishing (see previewChallenge/publishChallenge)
  });

  return challenge;
};

module.exports = { generateChallenge };
