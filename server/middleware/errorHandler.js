export function notFoundHandler(req, res, next) {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  error.statusCode = 404;
  error.code = 'ROUTE_NOT_FOUND';
  next(error);
}

export function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || err.status || 500;
  const code = err.code || 'INTERNAL_SERVER_ERROR';
  const message = err.message || 'Internal Server Error';

  const payload = {
    success: false,
    message,
    code,
  };

  // Chỉ show stack khi đang dev
  if (process.env.NODE_ENV !== 'production') {
    payload.stack = err.stack;
  }

  // Nếu có details thì trả về luôn
  if (err.details !== undefined) {
    payload.details = err.details;
  }

  // Log lỗi để debug
  console.error(`[ERROR] ${req.method} ${req.originalUrl}`);
  console.error(err);

  res.status(statusCode).json(payload);
}