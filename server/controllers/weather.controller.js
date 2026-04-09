import * as weatherService from '../services/weather.service.js';
import * as weatherTransformer from '../utils/weather.transformer.js';
import { successResponse } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

function getClientIp(req) {
  const xForwardedFor = req.headers['x-forwarded-for'];

  if (xForwardedFor) {
    const firstIp = String(xForwardedFor).split(',')[0].trim();
    if (firstIp) return firstIp;
  }

  const realIp = req.headers['x-real-ip'];
  if (realIp) return String(realIp).trim();

  return req.ip;
}

function buildQueryFromCoordinates(lat, lon) {
  return `${lat},${lon}`;
}

function getTransformer(name) {
  return weatherTransformer[name];
}

export const currentWeather = asyncHandler(async (req, res) => {
  const q = String(req.query.q).trim();
  const aqi = req.query.aqi || 'yes';

  const data = await weatherService.getCurrentWeather(q, aqi);

  const transformer = getTransformer('transformCurrentWeather');
  const result = typeof transformer === 'function' ? transformer(data) : data;

  return successResponse(res, 'Current weather fetched successfully', result);
});

export const forecastWeather = asyncHandler(async (req, res) => {
  const q = String(req.query.q).trim();
  const days = Number(req.query.days || 3);
  const aqi = req.query.aqi || 'yes';
  const alerts = req.query.alerts || 'yes';

  const data = await weatherService.getForecastWeather(q, days, aqi, alerts);

  const transformer = getTransformer('transformForecastWeather');
  const result = typeof transformer === 'function' ? transformer(data) : data;

  return successResponse(res, 'Forecast weather fetched successfully', result);
});

export const searchWeatherLocation = asyncHandler(async (req, res) => {
  const q = String(req.query.q).trim();

  const data = await weatherService.searchLocation(q);

  const transformer = getTransformer('transformSearchResults');
  const result = typeof transformer === 'function' ? transformer(data) : data;

  return successResponse(res, 'Locations fetched successfully', result);
});

export const historyWeather = asyncHandler(async (req, res) => {
  const q = String(req.query.q).trim();
  const dt = String(req.query.dt).trim();

  const data = await weatherService.getHistoryWeather(q, dt);

  const transformer = getTransformer('transformHistoryWeather');
  const result = typeof transformer === 'function' ? transformer(data) : data;

  return successResponse(res, 'History weather fetched successfully', result);
});

export const futureWeather = asyncHandler(async (req, res) => {
  const q = String(req.query.q).trim();
  const dt = String(req.query.dt).trim();

  const data = await weatherService.getFutureWeather(q, dt);

  const transformer = getTransformer('transformFutureWeather');
  const result = typeof transformer === 'function' ? transformer(data) : data;

  return successResponse(res, 'Future weather fetched successfully', result);
});

export const astronomyWeather = asyncHandler(async (req, res) => {
  const q = String(req.query.q).trim();
  const dt = req.query.dt ? String(req.query.dt).trim() : undefined;

  const data = await weatherService.getAstronomy(q, dt);

  const transformer = getTransformer('transformAstronomy');
  const result = typeof transformer === 'function' ? transformer(data) : data;

  return successResponse(res, 'Astronomy data fetched successfully', result);
});

export const marineWeather = asyncHandler(async (req, res) => {
  const q = String(req.query.q).trim();
  const days = Number(req.query.days || 3);

  const data = await weatherService.getMarineWeather(q, days);

  const transformer = getTransformer('transformMarineWeather');
  const result = typeof transformer === 'function' ? transformer(data) : data;

  return successResponse(res, 'Marine weather fetched successfully', result);
});

export const ipLocation = asyncHandler(async (req, res) => {
  const q = req.query.q ? String(req.query.q).trim() : '';
  const ip = q || getClientIp(req);

  const data = await weatherService.getIPLocation(ip);

  const transformer = getTransformer('transformIPLocation');
  const result = typeof transformer === 'function' ? transformer(data) : data;

  return successResponse(res, 'IP location fetched successfully', result);
});

export const sportsWeather = asyncHandler(async (req, res) => {
  const q = String(req.query.q).trim();

  const data = await weatherService.getSportsWeather(q);

  const transformer = getTransformer('transformSportsWeather');
  const result = typeof transformer === 'function' ? transformer(data) : data;

  return successResponse(res, 'Sports weather fetched successfully', result);
});

export const timeZoneWeather = asyncHandler(async (req, res) => {
  const q = String(req.query.q).trim();

  const data = await weatherService.getTimeZone(q);

  const transformer = getTransformer('transformTimeZone');
  const result = typeof transformer === 'function' ? transformer(data) : data;

  return successResponse(res, 'Timezone fetched successfully', result);
});

export const homeWeather = asyncHandler(async (req, res) => {
  const q = String(req.query.q).trim();
  const days = Number(req.query.days || 3);

  const data = await weatherService.getForecastWeather(q, days, 'yes', 'yes');

  const transformer = getTransformer('transformHomeWeatherResponse');
  const result = typeof transformer === 'function' ? transformer(data) : data;

  return successResponse(res, 'Home weather fetched successfully', result);
});

export const homeWeatherAuto = asyncHandler(async (req, res) => {
  const ipData = await weatherService.getIpLocationFromRequest(req);

  const lat = ipData?.location?.lat;
  const lon = ipData?.location?.lon;

  if (lat === undefined || lon === undefined) {
    const error = new Error('Unable to resolve location from client IP');
    error.statusCode = 500;
    error.code = 'IP_LOCATION_RESOLVE_FAILED';
    throw error;
  }

  const q = buildQueryFromCoordinates(lat, lon);
  const days = Number(req.query.days || 3);

  const weatherData = await weatherService.getForecastWeather(q, days, 'yes', 'yes');

  const transformer = getTransformer('transformHomeWeatherResponse');
  let result = typeof transformer === 'function' ? transformer(weatherData) : weatherData;

  // Gắn meta an toàn
  if (result && typeof result === 'object' && !Array.isArray(result)) {
    result = {
      ...result,
      meta: {
        ...(result.meta || {}),
        locationSource: 'ip',
        resolvedQuery: q,
      },
    };
  }

  return successResponse(res, 'Home weather (auto by IP) fetched successfully', result);
});