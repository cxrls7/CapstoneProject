// US-06: Basic question bank (initial module)
// Run with: npm run seed
require('dotenv').config();
const connectDB = require('../config/db');
const Question = require('../models/Question');

const sampleQuestions = [
  // Programming Fundamentals
  { module: 'Programming Fundamentals', topic: 'Variables', difficulty: 'easy', text: 'What symbol is commonly used to assign a value to a variable?', options: ['=', '==', '=>', '->'], correctOptionIndex: 0 },
  { module: 'Programming Fundamentals', topic: 'Loops', difficulty: 'easy', text: 'Which loop runs at least once regardless of the condition?', options: ['for', 'while', 'do-while', 'foreach'], correctOptionIndex: 2 },
  { module: 'Programming Fundamentals', topic: 'Conditionals', difficulty: 'medium', text: 'What does an "else if" allow you to do?', options: ['Repeat code', 'Check another condition if the first is false', 'Stop the program', 'Declare a variable'], correctOptionIndex: 1 },
  { module: 'Programming Fundamentals', topic: 'Functions', difficulty: 'medium', text: 'What keyword is commonly used to return a value from a function?', options: ['return', 'break', 'yield only', 'exit'], correctOptionIndex: 0 },
  { module: 'Programming Fundamentals', topic: 'Data Types', difficulty: 'easy', text: 'Which of these is NOT a primitive data type?', options: ['Boolean', 'String', 'Array', 'Number'], correctOptionIndex: 2 },

  // Python
  { module: 'Python', topic: 'Syntax', difficulty: 'easy', text: 'How do you define a function in Python?', options: ['function myFunc():', 'def myFunc():', 'func myFunc():', 'define myFunc():'], correctOptionIndex: 1 },
  { module: 'Python', topic: 'Lists', difficulty: 'easy', text: 'Which method adds an item to the end of a Python list?', options: ['add()', 'push()', 'append()', 'insert()'], correctOptionIndex: 2 },
  { module: 'Python', topic: 'Dictionaries', difficulty: 'medium', text: 'How do you access a value in a Python dictionary by key "name"?', options: ['dict.name', 'dict["name"]', 'dict->name', 'dict(name)'], correctOptionIndex: 1 },
  { module: 'Python', topic: 'Loops', difficulty: 'medium', text: 'What does "range(5)" generate?', options: ['1 to 5', '0 to 4', '0 to 5', '1 to 4'], correctOptionIndex: 1 },
  { module: 'Python', topic: 'Exceptions', difficulty: 'hard', text: 'Which block is used to catch exceptions in Python?', options: ['catch', 'except', 'rescue', 'handle'], correctOptionIndex: 1 },

  // HTML & CSS
  { module: 'HTML & CSS', topic: 'Tags', difficulty: 'easy', text: 'Which tag is used to create a hyperlink in HTML?', options: ['<link>', '<a>', '<href>', '<url>'], correctOptionIndex: 1 },
  { module: 'HTML & CSS', topic: 'Selectors', difficulty: 'medium', text: 'Which CSS selector targets an element by class?', options: ['#class', '.class', '*class', '@class'], correctOptionIndex: 1 },
  { module: 'HTML & CSS', topic: 'Box Model', difficulty: 'medium', text: 'Which CSS property adds space INSIDE an element, between content and border?', options: ['margin', 'padding', 'border', 'spacing'], correctOptionIndex: 1 },
  { module: 'HTML & CSS', topic: 'Flexbox', difficulty: 'hard', text: 'Which property aligns flex items along the main axis?', options: ['align-items', 'justify-content', 'flex-direction', 'align-self'], correctOptionIndex: 1 },
  { module: 'HTML & CSS', topic: 'Forms', difficulty: 'easy', text: 'Which HTML tag is used to create a form?', options: ['<form>', '<input>', '<field>', '<data>'], correctOptionIndex: 0 },

  // JavaScript
  { module: 'JavaScript', topic: 'Variables', difficulty: 'easy', text: 'Which keyword declares a block-scoped variable in JavaScript?', options: ['var', 'let', 'global', 'static'], correctOptionIndex: 1 },
  { module: 'JavaScript', topic: 'Functions', difficulty: 'medium', text: 'What is an arrow function syntax example?', options: ['function() => {}', '() => {}', '=> function() {}', 'func => () {}'], correctOptionIndex: 1 },
  { module: 'JavaScript', topic: 'Arrays', difficulty: 'medium', text: 'Which method transforms every element of an array and returns a new array?', options: ['forEach()', 'map()', 'filter()', 'reduce()'], correctOptionIndex: 1 },
  { module: 'JavaScript', topic: 'Async', difficulty: 'hard', text: 'What does "await" do inside an async function?', options: ['Stops the function permanently', 'Pauses execution until the Promise resolves', 'Declares a variable', 'Creates a loop'], correctOptionIndex: 1 },
  { module: 'JavaScript', topic: 'DOM', difficulty: 'easy', text: 'Which method selects an element by its id?', options: ['document.querySelectorAll()', 'document.getElementById()', 'document.getElement()', 'document.selectId()'], correctOptionIndex: 1 },

  // Databases
  { module: 'Databases', topic: 'SQL Basics', difficulty: 'easy', text: 'Which SQL statement retrieves data from a table?', options: ['GET', 'SELECT', 'FETCH', 'SHOW'], correctOptionIndex: 1 },
  { module: 'Databases', topic: 'Keys', difficulty: 'medium', text: 'What does a PRIMARY KEY guarantee for a column?', options: ['It can repeat', 'It uniquely identifies each row', 'It stores text only', 'It is always a foreign key'], correctOptionIndex: 1 },
  { module: 'Databases', topic: 'Joins', difficulty: 'hard', text: 'Which JOIN returns only matching rows from both tables?', options: ['LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN', 'FULL JOIN'], correctOptionIndex: 2 },
  { module: 'Databases', topic: 'Normalization', difficulty: 'hard', text: 'What is the main goal of database normalization?', options: ['Increase redundancy', 'Reduce redundancy and improve integrity', 'Delete tables', 'Slow down queries'], correctOptionIndex: 1 },
  { module: 'Databases', topic: 'NoSQL', difficulty: 'medium', text: 'Which of these is a NoSQL database?', options: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite'], correctOptionIndex: 2 },
];

const run = async () => {
  await connectDB();
  await Question.deleteMany({});
  await Question.insertMany(sampleQuestions);
  console.log(`[RI] Seeded ${sampleQuestions.length} questions into the question bank.`);
  process.exit(0);
};

run().catch((err) => {
  console.error('[RI] Seeding failed:', err.message);
  process.exit(1);
});
