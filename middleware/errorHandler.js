const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Default error
  let statusCode = 500;
  let message = 'Internal Server Error';

  // Handle specific error types
  if (err.code === 'ER_NO_SUCH_TABLE') {
    statusCode = 500;
    message = 'Database table does not exist';
  } else if (err.code === 'ER_ACCESS_DENIED_ERROR') {
    statusCode = 500;
    message = 'Database connection failed';
  } else if (err.code === 'ER_PARSE_ERROR') {
    statusCode = 400;
    message = 'Database query error';
  }

  // Send error response
  res.status(statusCode).json({
    error: message,
    details: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
};

export default errorHandler;