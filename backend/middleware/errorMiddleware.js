export const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  res.status(404);
  next(error);
};

export const errorHandler = (error, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = error.message || "Server error";
  const errors = {};

  if (error.name === "ValidationError") {
    statusCode = 400;
    message = "Validation failed";
    Object.values(error.errors).forEach((item) => {
      errors[item.path] = item.message;
    });
  }

  if (error.name === "CastError") {
    statusCode = 400;
    message = "Invalid resource identifier";
  }

  if (error.code === 11000) {
    statusCode = 409;
    message = "This time slot has already been booked";
  }

  res.status(statusCode).json({
    message,
    errors: Object.keys(errors).length ? errors : undefined
  });
};
