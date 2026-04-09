function createHttpError(message, statusCode = 400, code = 'BAD_REQUEST', details = undefined) {
  const error = new Error(message);
  error.statusCode = statusCode;
  error.code = code;

  if (details !== undefined) {
    error.details = details;
  }

  return error;
}

export function requireQueryParam(paramName) {
  return function validateRequiredQuery(req, res, next) {
    const value = req.query?.[paramName];

    if (value === undefined || value === null || String(value).trim() === '') {
      return next(
        createHttpError(
          `Query parameter "${paramName}" is required`,
          400,
          'MISSING_QUERY_PARAM',
          { param: paramName }
        )
      );
    }

    next();
  };
}

export function validateDays(paramName = 'days', min = 1, max = 14) {
  return function validateDaysMiddleware(req, res, next) {
    const value = req.query?.[paramName];

    if (value === undefined || value === null || String(value).trim() === '') {
      return next();
    }

    const num = Number(value);

    if (!Number.isInteger(num)) {
      return next(
        createHttpError(
          `Query parameter "${paramName}" must be an integer`,
          400,
          'INVALID_DAYS',
          { param: paramName, min, max }
        )
      );
    }

    if (num < min || num > max) {
      return next(
        createHttpError(
          `Query parameter "${paramName}" must be between ${min} and ${max}`,
          400,
          'INVALID_DAYS_RANGE',
          { param: paramName, min, max }
        )
      );
    }

    next();
  };
}

export function validateDate(paramName = 'dt') {
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

  return function validateDateMiddleware(req, res, next) {
    const value = req.query?.[paramName];

    if (value === undefined || value === null || String(value).trim() === '') {
      return next();
    }

    const str = String(value).trim();

    if (!dateRegex.test(str)) {
      return next(
        createHttpError(
          `Query parameter "${paramName}" must be in YYYY-MM-DD format`,
          400,
          'INVALID_DATE_FORMAT',
          { param: paramName, expected: 'YYYY-MM-DD' }
        )
      );
    }

    const parsed = new Date(`${str}T00:00:00Z`);
    if (Number.isNaN(parsed.getTime())) {
      return next(
        createHttpError(
          `Query parameter "${paramName}" is not a valid date`,
          400,
          'INVALID_DATE',
          { param: paramName }
        )
      );
    }

    next();
  };
}

export function validateCoordinates(latParam = 'lat', lonParam = 'lon') {
  return function validateCoordinatesMiddleware(req, res, next) {
    const lat = req.query?.[latParam];
    const lon = req.query?.[lonParam];

    const hasLat = lat !== undefined && lat !== null && String(lat).trim() !== '';
    const hasLon = lon !== undefined && lon !== null && String(lon).trim() !== '';

    if (!hasLat && !hasLon) {
      return next();
    }

    if (!hasLat || !hasLon) {
      return next(
        createHttpError(
          `Both "${latParam}" and "${lonParam}" are required together`,
          400,
          'MISSING_COORDINATES',
          { latParam, lonParam }
        )
      );
    }

    const latNum = Number(lat);
    const lonNum = Number(lon);

    if (!Number.isFinite(latNum) || latNum < -90 || latNum > 90) {
      return next(
        createHttpError(
          `Query parameter "${latParam}" must be a valid latitude between -90 and 90`,
          400,
          'INVALID_LATITUDE',
          { param: latParam }
        )
      );
    }

    if (!Number.isFinite(lonNum) || lonNum < -180 || lonNum > 180) {
      return next(
        createHttpError(
          `Query parameter "${lonParam}" must be a valid longitude between -180 and 180`,
          400,
          'INVALID_LONGITUDE',
          { param: lonParam }
        )
      );
    }

    next();
  };
}

export function validateOptionalBoolean(paramName) {
  const allowed = ['yes', 'no', 'true', 'false', '1', '0'];

  return function validateOptionalBooleanMiddleware(req, res, next) {
    const value = req.query?.[paramName];

    if (value === undefined || value === null || String(value).trim() === '') {
      return next();
    }

    const normalized = String(value).trim().toLowerCase();

    if (!allowed.includes(normalized)) {
      return next(
        createHttpError(
          `Query parameter "${paramName}" must be one of: ${allowed.join(', ')}`,
          400,
          'INVALID_BOOLEAN_QUERY',
          { param: paramName, allowed }
        )
      );
    }

    next();
  };
}