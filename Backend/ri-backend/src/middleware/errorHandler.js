// Centralized error handler — every asyncHandler-wrapped controller funnels errors here
const errorHandler = (err, req, res, next) => {
  console.error('[RI] Error:', err.stack || err.message);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal server error.',
  });
};

module.exports = errorHandler;
