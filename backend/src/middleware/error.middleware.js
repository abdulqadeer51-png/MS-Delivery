import { env } from '../config/env.js';
import { AppError } from '../utils/AppError.js';

export function notFoundHandler(req, _res, next) {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, _req, res, _next) {
  const statusCode = err.statusCode || 500;
  const isProd = env.nodeEnv === 'production';

  // Map common PostgreSQL / Supabase constraint errors to clear HTTP statuses
  if (err.code === '23505') {
    return res.status(409).json({
      success: false,
      message: 'A record with this unique identifier already exists.',
    });
  }
  if (err.code === '23503') {
    return res.status(400).json({
      success: false,
      message: 'Referenced record does not exist.',
    });
  }

  const payload = {
    success: false,
    message: err.isOperational ? err.message : 'Internal server error.',
  };

  if (err.details) {
    payload.errors = err.details;
  }

  if (!isProd && !err.isOperational) {
    payload.debug = err.message;
  }

  return res.status(statusCode).json(payload);
}
