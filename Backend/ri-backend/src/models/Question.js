const mongoose = require('mongoose');

// US-06: Basic question bank (initial module)
// Modules mirror Riwi's training route mentioned in the project poster.
const MODULES = ['Programming Fundamentals', 'Python', 'HTML & CSS', 'JavaScript', 'Databases'];
const DIFFICULTIES = ['easy', 'medium', 'hard'];

const questionSchema = new mongoose.Schema(
  {
    module: { type: String, enum: MODULES, required: true },
    topic: { type: String, required: true, trim: true },
    difficulty: { type: String, enum: DIFFICULTIES, required: true },
    text: { type: String, required: true },
    options: {
      type: [String],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length >= 2,
        message: 'A question needs at least 2 options.',
      },
    },
    correctOptionIndex: { type: Number, required: true, min: 0 },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

questionSchema.statics.MODULES = MODULES;
questionSchema.statics.DIFFICULTIES = DIFFICULTIES;

module.exports = mongoose.model('Question', questionSchema);
