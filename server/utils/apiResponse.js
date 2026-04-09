export function successResponse(res, message = 'Success', data = null, status = 200, meta = undefined) {
  const payload = {
    success: true,
    message,
    data,
  };

  if (meta !== undefined) {
    payload.meta = meta;
  }

  return res.status(status).json(payload);
}

export function errorResponse(
  res,
  message = 'Internal Server Error',
  status = 500,
  code = 'INTERNAL_SERVER_ERROR',
  details = undefined
) {
  const payload = {
    success: false,
    message,
    code,
  };

  if (details !== undefined) {
    payload.details = details;
  }

  return res.status(status).json(payload);
}