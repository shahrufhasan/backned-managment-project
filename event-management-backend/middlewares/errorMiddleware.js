// Global Error Handler
const errorHandler = (err, req, res, next) => {
  // Set default status code
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode).json({
    message: err.message, // Error message
    stack: process.env.NODE_ENV === "production" ? null : err.stack, // Stack trace only in dev
  });
};

module.exports = errorHandler;
