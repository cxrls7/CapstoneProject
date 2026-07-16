const asyncHandler = require('../utils/asyncHandler');
const Question = require('../models/Question');

// US-06: Basic question bank — TL adds a question to the bank
const createQuestion = asyncHandler(async (req, res) => {
  const { module, topic, difficulty, text, options, correctOptionIndex } = req.body;

  const question = await Question.create({
    module,
    topic,
    difficulty,
    text,
    options,
    correctOptionIndex,
    createdBy: req.user._id,
  });

  res.status(201).json({ success: true, question });
});

// US-06: TL searches/filters the question bank by module, topic, or difficulty
const listQuestions = asyncHandler(async (req, res) => {
  const { module, topic, difficulty } = req.query;
  const filter = {};
  if (module) filter.module = module;
  if (topic) filter.topic = topic;
  if (difficulty) filter.difficulty = difficulty;

  const questions = await Question.find(filter).sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: questions.length, questions });
});

module.exports = { createQuestion, listQuestions };
