import apiClient from '../utils/apiClient.js';
import {
  getCache,
  setCache,
  deleteCache,
  clearCache,
} from '../utils/cache.js';
import env from '../config/env.js';

// ==============================
// Constants
// ==============================

const CACHE_TTL = {
  CURRENT: 300,     // 5 phút
  FORECAST: 600,    // 10 phút
  FULL: 600,        // 10 phút
  SEARCH: 86400,    // 1 ngày
  ASTRONOMY: 21600, // 6 giờ
  TIMEZONE: 86400,  // 1 ngày
  IP: 86400,        // 1 ngày
  HISTORY: 21600,   // 6 giờ
  MARINE: 1800,     // 30 phút
  SPORTS: 1800,     // 30 phút
};

// ==============================
// Helpers
// ==============================

const normalizeLocationKey = (value = '') => {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-');
};

const buildCacheKey = (prefix, ...parts) => {
  const normalizedParts = parts.map((part) => normalizeLocationKey(part));
  return `${prefix}:${normalizedParts.join(':')}`;
};

const ensureApiKey = () => {
  if (!env.WEATHER_API_KEY) {
    throw new Error('WEATHER_API_KEY is missing in .env file');
  }
};

const clampForecastDays = (days) => {
  const parsed = Number(days) || 3;
  if (parsed < 1) return 1;
  if (parsed > 3) return 3; // Free plan max 3 ngày
  return parsed;
};

const clampMarineDays = (days) => {
  const parsed = Number(days) || 1;
  if (parsed < 1) return 1;
  if (parsed > 1) return 1; // Free plan marine max 1 day
  return parsed;
};

const isValidDate = (dateString) => {
  if (!dateString) return false;
  return !Number.isNaN(Date.parse(dateString));
};

const getYesterdayDate = () => {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  return date.toISOString().split('T')[0];
};

const handleWeatherApiError = (error) => {
  if (error.response) {
    const apiMessage =
      error.response.data?.error?.message ||
      error.response.data?.message ||
      'WeatherAPI request failed';

    const customError = new Error(apiMessage);
    customError.status = error.response.status || 500;
    customError.details = error.response.data;
    throw customError;
  }

  if (error.request) {
    const customError = new Error(
      'No response received from WeatherAPI. Please try again later.'
    );
    customError.status = 503;
    throw customError;
  }

  const customError = new Error(error.message || 'Unexpected server error');
  customError.status = 500;
  throw customError;
};

const requestWeatherApi = async (endpoint, params = {}) => {
  ensureApiKey();

  try {
    const response = await apiClient.get(endpoint, {
      params: {
        key: env.WEATHER_API_KEY,
        ...params,
      },
    });

    return response.data;
  } catch (error) {
    handleWeatherApiError(error);
  }
};

// ==============================
// Service Functions
// ==============================

/**
 * 1) Current Weather
 * Free plan: supported
 * Endpoint: /current.json
 */
const getCurrentWeather = async (location, aqi = 'yes') => {
  const cacheKey = buildCacheKey('weather:current', location, aqi);
  const cachedData = getCache(cacheKey);

  if (cachedData) {
    return cachedData;
  }

  const data = await requestWeatherApi('/current.json', {
    q: location,
    aqi,
  });

  setCache(cacheKey, data, CACHE_TTL.CURRENT);
  return data;
};

/**
 * 2) Forecast Weather
 * Free plan: max 3 days
 * Endpoint: /forecast.json
 */
const getForecastWeather = async (location, days = 3, aqi = 'yes', alerts = 'yes') => {
  const safeDays = clampForecastDays(days);

  const cacheKey = buildCacheKey(
    'weather:forecast',
    location,
    safeDays,
    aqi,
    alerts
  );
  const cachedData = getCache(cacheKey);

  if (cachedData) {
    return cachedData;
  }

  const data = await requestWeatherApi('/forecast.json', {
    q: location,
    days: safeDays,
    aqi,
    alerts,
  });

  setCache(cacheKey, data, CACHE_TTL.FORECAST);
  return data;
};

/**
 * 3) Full Weather (recommended main endpoint for FE)
 * Dùng forecast endpoint vì nó đã chứa:
 * - location
 * - current
 * - forecastday
 * - hourly
 * - air_quality (nếu aqi=yes)
 * - alerts (nếu alerts=yes)
 */
const getFullWeather = async (location, days = 3) => {
  const safeDays = clampForecastDays(days);

  const cacheKey = buildCacheKey('weather:full', location, safeDays);
  const cachedData = getCache(cacheKey);

  if (cachedData) {
    return cachedData;
  }

  const data = await requestWeatherApi('/forecast.json', {
    q: location,
    days: safeDays,
    aqi: 'yes',
    alerts: 'yes',
  });

  setCache(cacheKey, data, CACHE_TTL.FULL);
  return data;
};

/**
 * 4) Search / Autocomplete Locations
 * Free plan: supported
 * Endpoint: /search.json
 */
const searchLocation = async (keyword) => {
  const query = String(keyword || '').trim();

  if (!query) {
    throw new Error('Search keyword is required');
  }

  const cacheKey = buildCacheKey('weather:search', query);
  const cachedData = getCache(cacheKey);

  if (cachedData) {
    return cachedData;
  }

  const data = await requestWeatherApi('/search.json', {
    q: query,
  });

  setCache(cacheKey, data, CACHE_TTL.SEARCH);
  return data;
};

/**
 * 5) Astronomy
 * Free plan: supported
 * Endpoint: /astronomy.json
 */
const getAstronomy = async (location, date) => {
  const safeDate = isValidDate(date) ? date : new Date().toISOString().split('T')[0];

  const cacheKey = buildCacheKey('weather:astronomy', location, safeDate);
  const cachedData = getCache(cacheKey);

  if (cachedData) {
    return cachedData;
  }

  const data = await requestWeatherApi('/astronomy.json', {
    q: location,
    dt: safeDate,
  });

  setCache(cacheKey, data, CACHE_TTL.ASTRONOMY);
  return data;
};

/**
 * 6) Timezone
 * Free plan: supported
 * Endpoint: /timezone.json
 */
const getTimeZone = async (location) => {
  const cacheKey = buildCacheKey('weather:timezone', location);
  const cachedData = getCache(cacheKey);

  if (cachedData) {
    return cachedData;
  }

  const data = await requestWeatherApi('/timezone.json', {
    q: location,
  });

  setCache(cacheKey, data, CACHE_TTL.TIMEZONE);
  return data;
};

/**
 * 7) IP Lookup
 * Free plan: supported
 * Endpoint: /ip.json
 *
 * ip có thể là:
 * - IPv4 / IPv6
 * - hoặc bỏ qua ở controller nếu muốn lấy IP client
 */
const getIPLocation = async (ip) => {
  const query = String(ip || '').trim();

  if (!query) {
    throw new Error('IP address is required');
  }

  const cacheKey = buildCacheKey('weather:ip', query);
  const cachedData = getCache(cacheKey);

  if (cachedData) {
    return cachedData;
  }

  const data = await requestWeatherApi('/ip.json', {
    q: query,
  });

  setCache(cacheKey, data, CACHE_TTL.IP);
  return data;
};

/**
 * Normalize client IP from Express / proxy headers
 */
function normalizeClientIp(rawIp) {
  if (!rawIp || typeof rawIp !== 'string') return null;

  let ip = rawIp.trim();

  // x-forwarded-for can be: "client, proxy1, proxy2"
  if (ip.includes(',')) {
    ip = ip.split(',')[0].trim();
  }

  // Convert IPv6 localhost/IPv4-mapped forms
  if (ip === '::1') return '127.0.0.1';
  if (ip.startsWith('::ffff:')) {
    return ip.replace('::ffff:', '');
  }

  return ip;
}

/**
 * Extract client IP from Express request
 */
function extractClientIp(req) {
  const forwardedFor = req.headers['x-forwarded-for'];
  const realIp = req.headers['x-real-ip'];
  const reqIp = req.ip;
  const remoteAddress = req.connection?.remoteAddress || req.socket?.remoteAddress;

  return (
    normalizeClientIp(forwardedFor) ||
    normalizeClientIp(realIp) ||
    normalizeClientIp(reqIp) ||
    normalizeClientIp(remoteAddress) ||
    null
  );
}

/**
 * Detect local/private/dev IP that WeatherAPI may not resolve meaningfully
 */
function isLocalOrPrivateIp(ip) {
  if (!ip) return true;

  return (
    ip === '127.0.0.1' ||
    ip === '0.0.0.0' ||
    ip === 'localhost' ||
    ip.startsWith('192.168.') ||
    ip.startsWith('10.') ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(ip)
  );
}

/**
 * Get IP location from request client IP
 * In local/dev environment, fallback to a default city
 */
async function getIpLocationFromRequest(req) {
  const clientIp = extractClientIp(req);

  // Local dev usually gives private IP / localhost => fallback
  if (isLocalOrPrivateIp(clientIp)) {
    const fallbackData = await getTimeZone('Nam Dinh');

    return {
      mode: 'fallback',
      ip: clientIp,
      reason: 'local_or_private_ip',
      location: fallbackData?.location || null,
    };
  }

  const data = await getIPLocation(clientIp);

  return {
    mode: 'ip_lookup',
    ip: clientIp,
    reason: null,
    location: data?.location || null,
  };
}

/**
 * Auto detect location from request IP, then fetch Home Weather data
 */
async function getAutoHomeWeather(req) {
  const ipResult = await getIpLocationFromRequest(req);
  const location = ipResult?.location;

  if (!location) {
    throw new Error('Unable to resolve location from IP');
  }

  const lat = location.lat;
  const lon = location.lon;

  if (lat == null || lon == null) {
    throw new Error('Resolved IP location does not contain latitude/longitude');
  }

  const query = `${lat},${lon}`;
  const weatherData = await getFullWeather(query, 3);

  return {
    ip: {
      mode: ipResult.mode,
      address: ipResult.ip,
      reason: ipResult.reason,
    },
    weatherData,
  };
}

/**
 * 8) Historical Weather
 * Free plan: past 1 day
 * Endpoint: /history.json
 *
 * Nếu không truyền date -> mặc định lấy hôm qua
 */
const getHistoryWeather = async (location, date) => {
  const safeDate = isValidDate(date) ? date : getYesterdayDate();

  const cacheKey = buildCacheKey('weather:history', location, safeDate);
  const cachedData = getCache(cacheKey);

  if (cachedData) {
    return cachedData;
  }

  const data = await requestWeatherApi('/history.json', {
    q: location,
    dt: safeDate,
  });

  setCache(cacheKey, data, CACHE_TTL.HISTORY);
  return data;
};

/**
 * Future Weather
 * Free plan: supported
 * Endpoint: /future.json
 */
const getFutureWeather = async (location, date) => {
  const safeDate = isValidDate(date) ? date : getYesterdayDate();

  const cacheKey = buildCacheKey('weather:future', location, safeDate);
  const cachedData = getCache(cacheKey);

  if (cachedData) {
    return cachedData;
  }

  const data = await requestWeatherApi('/future.json', {
    q: location,
    dt: safeDate,
  });

  setCache(cacheKey, data, CACHE_TTL.HISTORY);
  return data;
};

/**
 * 9) Marine Weather
 * Free plan: max 1 day
 * Endpoint: /marine.json
 */
const getMarineWeather = async (location, days = 1) => {
  const safeDays = clampMarineDays(days);

  const cacheKey = buildCacheKey('weather:marine', location, safeDays);
  const cachedData = getCache(cacheKey);

  if (cachedData) {
    return cachedData;
  }

  const data = await requestWeatherApi('/marine.json', {
    q: location,
    days: safeDays,
  });

  setCache(cacheKey, data, CACHE_TTL.MARINE);
  return data;
};

/**
 * 10) Sports Weather
 * Free plan: supported
 * Endpoint: /sports.json
 *
 * Dùng q là location để lấy event gần khu vực đó
 */
const getSportsWeather = async (location) => {
  const cacheKey = buildCacheKey('weather:sports', location);
  const cachedData = getCache(cacheKey);

  if (cachedData) {
    return cachedData;
  }

  const data = await requestWeatherApi('/sports.json', {
    q: location,
  });

  setCache(cacheKey, data, CACHE_TTL.SPORTS);
  return data;
};

// ==============================
// Cache Utilities
// ==============================

const clearWeatherCacheByLocation = (location) => {
  const keyBase = normalizeLocationKey(location);

  const prefixes = [
    'weather:current',
    'weather:forecast',
    'weather:full',
    'weather:astronomy',
    'weather:timezone',
    'weather:history',
    'weather:marine',
    'weather:sports',
  ];

  let deletedCount = 0;

  prefixes.forEach((prefix) => {
    // node-cache không hỗ trợ scan key tiện như Redis
    // nên ở version 1, xóa theo các key phổ biến có thể biết trước
    // cách này hữu ích khi bạn biết chính xác pattern
    const possibleKeys = [
      `${prefix}:${keyBase}`,
      `${prefix}:${keyBase}:yes`,
      `${prefix}:${keyBase}:3:yes:yes`,
      `${prefix}:${keyBase}:1`,
      `${prefix}:${keyBase}:2`,
      `${prefix}:${keyBase}:3`,
    ];

    possibleKeys.forEach((key) => {
      deletedCount += deleteCache(key) || 0;
    });
  });

  return deletedCount;
};

const clearAllWeatherCache = () => {
  clearCache();
  return true;
};

// ==============================
// Exports
// ==============================

export {
  getCurrentWeather,
  getForecastWeather,
  getFullWeather,
  searchLocation,
  getAstronomy,
  getTimeZone,
  getIPLocation,
  getIpLocationFromRequest,
  getAutoHomeWeather,
  getHistoryWeather,
  getFutureWeather,
  getMarineWeather,
  getSportsWeather,
  clearWeatherCacheByLocation,
  clearAllWeatherCache,
};