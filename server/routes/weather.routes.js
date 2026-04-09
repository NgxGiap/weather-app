import express from 'express';
import {
  currentWeather,
  forecastWeather,
  searchWeatherLocation,
  historyWeather,
  futureWeather,
  astronomyWeather,
  marineWeather,
  ipLocation,
  sportsWeather,
  timeZoneWeather,
  homeWeather,
  homeWeatherAuto,
} from '../controllers/weather.controller.js';

import {
  requireQueryParam,
  validateDays,
  validateDate,
} from '../middleware/validators.js';

import { asyncHandler } from '../utils/asyncHandler.js';

const router = express.Router();

// Current weather
router.get('/current', requireQueryParam('q'), currentWeather);

// Forecast weather
router.get(
  '/forecast',
  requireQueryParam('q'),
  validateDays('days', 1, 14),
  forecastWeather
);

// Search location
router.get('/search', requireQueryParam('q'), searchWeatherLocation);

// History weather
router.get(
  '/history',
  requireQueryParam('q'),
  requireQueryParam('dt'),
  validateDate('dt'),
  historyWeather
);

// Future weather
router.get(
  '/future',
  requireQueryParam('q'),
  requireQueryParam('dt'),
  validateDate('dt'),
  futureWeather
);

// Astronomy
router.get(
  '/astronomy',
  requireQueryParam('q'),
  astronomyWeather
);

// Marine
router.get(
  '/marine',
  requireQueryParam('q'),
  validateDays('days', 1, 14),
  marineWeather
);

// IP lookup
// - GET /api/weather/ip?q=8.8.8.8
// - GET /api/weather/ip
router.get('/ip', ipLocation);

// Sports
router.get('/sports', requireQueryParam('q'), sportsWeather);

// Timezone
router.get('/timezone', requireQueryParam('q'), timeZoneWeather);

// Home optimized for FE
router.get(
  '/home',
  requireQueryParam('q'),
  validateDays('days', 1, 14),
  homeWeather
);

// Home auto by client IP
router.get(
  '/home/auto',
  validateDays('days', 1, 14),
  homeWeatherAuto
);

// Full weather (alias for /home with auto IP fallback)
router.get(
  '/full',
  validateDays('days', 1, 14),
  asyncHandler(async (req, res, next) => {
    const q = req.query.q?.trim();
    if (q === 'auto:ip' || !q) {
      return homeWeatherAuto(req, res, next);
    }
    return homeWeather(req, res, next);
  })
);

export default router;