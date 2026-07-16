const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const routes = require('./routes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// US-01: Access RI from Riwi's Moodle page
// Simple reachability check used while wiring the Moodle link/button.
app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, message: 'RI backend is up and reachable from Moodle.' });
});

app.use('/api', routes);

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found.' });
});

app.use(errorHandler);

module.exports = app;
