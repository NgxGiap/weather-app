/**
 * Safely get nested property
 */
function safe(obj, path, defaultValue = null) {
  try {
    return path.split('.').reduce((acc, key) => acc?.[key], obj) ?? defaultValue;
  } catch {
    return defaultValue;
  }
}

/**
 * Build full icon url from WeatherAPI icon path
 */
function normalizeIcon(iconPath) {
  if (!iconPath) return null;
  if (iconPath.startsWith('//')) return `https:${iconPath}`;
  return iconPath;
}

/**
 * Normalize air quality data (keep only useful fields)
 */
function transformAirQuality(airQuality) {
  if (!airQuality) return null;

  return {
    co: airQuality.co ?? null,
    no2: airQuality.no2 ?? null,
    o3: airQuality.o3 ?? null,
    so2: airQuality.so2 ?? null,
    pm2_5: airQuality.pm2_5 ?? null,
    pm10: airQuality.pm10 ?? null,
    usEpaIndex: airQuality['us-epa-index'] ?? null,
    gbDefraIndex: airQuality['gb-defra-index'] ?? null,
  };
}

/**
 * Transform location block
 */
function transformLocation(location) {
  if (!location) return null;

  return {
    name: location.name ?? null,
    region: location.region ?? null,
    country: location.country ?? null,
    lat: location.lat ?? null,
    lon: location.lon ?? null,
    tzId: location.tz_id ?? null,
    localtimeEpoch: location.localtime_epoch ?? null,
    localtime: location.localtime ?? null,
  };
}

/**
 * Transform current weather block
 */
function transformCurrent(current) {
  if (!current) return null;

  return {
    lastUpdatedEpoch: current.last_updated_epoch ?? null,
    lastUpdated: current.last_updated ?? null,
    tempC: current.temp_c ?? null,
    tempF: current.temp_f ?? null,
    isDay: current.is_day ?? null,
    condition: {
      text: safe(current, 'condition.text'),
      icon: normalizeIcon(safe(current, 'condition.icon')),
      code: safe(current, 'condition.code'),
    },
    windMph: current.wind_mph ?? null,
    windKph: current.wind_kph ?? null,
    windDegree: current.wind_degree ?? null,
    windDir: current.wind_dir ?? null,
    pressureMb: current.pressure_mb ?? null,
    pressureIn: current.pressure_in ?? null,
    precipMm: current.precip_mm ?? null,
    precipIn: current.precip_in ?? null,
    humidity: current.humidity ?? null,
    cloud: current.cloud ?? null,
    feelslikeC: current.feelslike_c ?? null,
    feelslikeF: current.feelslike_f ?? null,
    windchillC: current.windchill_c ?? null,
    windchillF: current.windchill_f ?? null,
    heatindexC: current.heatindex_c ?? null,
    heatindexF: current.heatindex_f ?? null,
    dewpointC: current.dewpoint_c ?? null,
    dewpointF: current.dewpoint_f ?? null,
    visKm: current.vis_km ?? null,
    visMiles: current.vis_miles ?? null,
    uv: current.uv ?? null,
    gustMph: current.gust_mph ?? null,
    gustKph: current.gust_kph ?? null,
    airQuality: transformAirQuality(current.air_quality),
  };
}

/**
 * Transform 1 hour item
 */
function transformHour(hour) {
  if (!hour) return null;

  return {
    timeEpoch: hour.time_epoch ?? null,
    time: hour.time ?? null,
    tempC: hour.temp_c ?? null,
    tempF: hour.temp_f ?? null,
    isDay: hour.is_day ?? null,
    condition: {
      text: safe(hour, 'condition.text'),
      icon: normalizeIcon(safe(hour, 'condition.icon')),
      code: safe(hour, 'condition.code'),
    },
    windKph: hour.wind_kph ?? null,
    windMph: hour.wind_mph ?? null,
    windDir: hour.wind_dir ?? null,
    pressureMb: hour.pressure_mb ?? null,
    precipMm: hour.precip_mm ?? null,
    precipIn: hour.precip_in ?? null,
    humidity: hour.humidity ?? null,
    cloud: hour.cloud ?? null,
    feelslikeC: hour.feelslike_c ?? null,
    feelslikeF: hour.feelslike_f ?? null,
    windchillC: hour.windchill_c ?? null,
    heatindexC: hour.heatindex_c ?? null,
    dewpointC: hour.dewpoint_c ?? null,
    willItRain: hour.will_it_rain ?? null,
    chanceOfRain: hour.chance_of_rain ?? null,
    willItSnow: hour.will_it_snow ?? null,
    chanceOfSnow: hour.chance_of_snow ?? null,
    visKm: hour.vis_km ?? null,
    uv: hour.uv ?? null,
    gustKph: hour.gust_kph ?? null,
    airQuality: transformAirQuality(hour.air_quality),
  };
}

/**
 * Transform daily summary
 */
function transformDay(day) {
  if (!day) return null;

  return {
    maxTempC: day.maxtemp_c ?? null,
    maxTempF: day.maxtemp_f ?? null,
    minTempC: day.mintemp_c ?? null,
    minTempF: day.mintemp_f ?? null,
    avgTempC: day.avgtemp_c ?? null,
    avgTempF: day.avgtemp_f ?? null,
    maxWindMph: day.maxwind_mph ?? null,
    maxWindKph: day.maxwind_kph ?? null,
    totalPrecipMm: day.totalprecip_mm ?? null,
    totalPrecipIn: day.totalprecip_in ?? null,
    totalSnowCm: day.totalsnow_cm ?? null,
    avgVisKm: day.avgvis_km ?? null,
    avgVisMiles: day.avgvis_miles ?? null,
    avgHumidity: day.avghumidity ?? null,
    dailyWillItRain: day.daily_will_it_rain ?? null,
    dailyChanceOfRain: day.daily_chance_of_rain ?? null,
    dailyWillItSnow: day.daily_will_it_snow ?? null,
    dailyChanceOfSnow: day.daily_chance_of_snow ?? null,
    condition: {
      text: safe(day, 'condition.text'),
      icon: normalizeIcon(safe(day, 'condition.icon')),
      code: safe(day, 'condition.code'),
    },
    uv: day.uv ?? null,
    airQuality: transformAirQuality(day.air_quality),
  };
}

/**
 * Transform astro block
 */
function transformAstro(astro) {
  if (!astro) return null;

  return {
    sunrise: astro.sunrise ?? null,
    sunset: astro.sunset ?? null,
    moonrise: astro.moonrise ?? null,
    moonset: astro.moonset ?? null,
    moonPhase: astro.moon_phase ?? null,
    moonIllumination: astro.moon_illumination ?? null,
    isMoonUp: astro.is_moon_up ?? null,
    isSunUp: astro.is_sun_up ?? null,
  };
}

/**
 * Transform single forecast day
 */
function transformForecastDay(dayItem, options = {}) {
  if (!dayItem) return null;

  const includeHours = options.includeHours ?? true;
  const limitHours = options.limitHours ?? null;

  let hours = Array.isArray(dayItem.hour) ? dayItem.hour : [];

  if (typeof limitHours === 'number') {
  hours = hours.slice(0, Math.max(0, limitHours));
  }

  return {
    date: dayItem.date ?? null,
    dateEpoch: dayItem.date_epoch ?? null,
    day: transformDay(dayItem.day),
    astro: transformAstro(dayItem.astro),
    hours: includeHours ? hours.map(transformHour) : [],
  };
}

/**
 * Transform weather alerts
 */
function transformAlerts(alerts) {
  const alertList = alerts?.alert;

  if (!Array.isArray(alertList)) return [];

  return alertList.map((alert) => ({
    headline: alert.headline ?? null,
    msgtype: alert.msgtype ?? null,
    severity: alert.severity ?? null,
    urgency: alert.urgency ?? null,
    areas: alert.areas ?? null,
    category: alert.category ?? null,
    certainty: alert.certainty ?? null,
    event: alert.event ?? null,
    note: alert.note ?? null,
    effective: alert.effective ?? null,
    expires: alert.expires ?? null,
    desc: alert.desc ?? null,
    instruction: alert.instruction ?? null,
  }));
}

/**
 * Transform search/autocomplete item
 */
function transformSearchItem(item) {
  if (!item) return null;

  return {
    id: item.id ?? null,
    name: item.name ?? null,
    region: item.region ?? null,
    country: item.country ?? null,
    lat: item.lat ?? null,
    lon: item.lon ?? null,
    url: item.url ?? null,
  };
}

/**
 * Transform current endpoint response
 */
function transformCurrentWeather(data) {
  return {
    location: transformLocation(data?.location),
    current: transformCurrent(data?.current),
  };
}

/**
 * Transform forecast endpoint response
 */
function transformForecastWeather(data, options = {}) {
  const forecastDays = safe(data, 'forecast.forecastday', []);

  return {
    location: transformLocation(data?.location),
    current: transformCurrent(data?.current),
    forecast: {
      days: forecastDays.map((item) =>
        transformForecastDay(item, {
          includeHours: options.includeHours ?? true,
          limitHours: options.limitHours ?? null,
        })
      ),
    },
    alerts: transformAlerts(data?.alerts),
  };
}

/**
 * Transform full endpoint response
 * This is the MAIN response for frontend
 */
function transformFullWeatherResponse(data, options = {}) {
  const forecastDays = safe(data, 'forecast.forecastday', []);

  return {
    location: transformLocation(data?.location),
    current: transformCurrent(data?.current),
    forecast: {
      days: forecastDays.map((item, index) =>
        transformForecastDay(item, {
          includeHours: options.includeHours ?? true,
          // Day 1 thường FE cần hourly nhiều nhất
          limitHours:
            index === 0
              ? options.todayHourLimit ?? null
              : options.otherDaysHourLimit ?? 0,
        })
      ),
    },
    alerts: transformAlerts(data?.alerts),
    meta: {
      provider: 'WeatherAPI',
      cached: options.cached ?? false,
      generatedAt: new Date().toISOString(),
    },
  };
}

/**
 * Transform astronomy endpoint response
 */
function transformAstronomy(data) {
  return {
    location: transformLocation(data?.location),
    astronomy: {
      astro: transformAstro(safe(data, 'astronomy.astro')),
    },
  };
}

/**
 * Transform timezone endpoint response
 */
function transformTimeZone(data) {
  return {
    location: transformLocation(data?.location),
  };
}

/**
 * Transform IP location endpoint response
 */
function transformIPLocation(data) {
  return {
    location: transformLocation(data?.location),
    ip: data?.ip || null,
  };
}

/**
 * Transform history endpoint response
 */
function transformHistoryWeather(data, options = {}) {
  const forecastDays = safe(data, 'forecast.forecastday', []);

  return {
    location: transformLocation(data?.location),
    forecast: {
      days: forecastDays.map((item) =>
        transformForecastDay(item, {
          includeHours: options.includeHours ?? true,
          limitHours: options.limitHours ?? null,
        })
      ),
    },
  };
}

/**
 * Transform future endpoint response (same structure as history)
 */
function transformFutureWeather(data, options = {}) {
  const forecastDays = safe(data, 'forecast.forecastday', []);

  return {
    location: transformLocation(data?.location),
    forecast: {
      days: forecastDays.map((item) =>
        transformForecastDay(item, {
          includeHours: options.includeHours ?? true,
          limitHours: options.limitHours ?? null,
        })
      ),
    },
  };
}

/**
 * Transform marine endpoint response
 */
function transformMarineWeather(data, options = {}) {
  const forecastDays = safe(data, 'forecast.forecastday', []);

  return {
    location: transformLocation(data?.location),
    forecast: {
      days: forecastDays.map((item) =>
        transformForecastDay(item, {
          includeHours: options.includeHours ?? true,
          limitHours: options.limitHours ?? null,
        })
      ),
    },
  };
}

/**
 * Transform sports endpoint response
 */
function transformSportsWeather(data) {
  return {
    location: transformLocation(data?.location),
    sports: {
      football: Array.isArray(data?.football) ? data.football : [],
      cricket: Array.isArray(data?.cricket) ? data.cricket : [],
      golf: Array.isArray(data?.golf) ? data.golf : [],
    },
  };
}

/**
 * Transform search endpoint response
 */
function transformSearchResults(data) {
  if (!Array.isArray(data)) return [];
  return data.map(transformSearchItem);
}

/**
 * Format local hour label from WeatherAPI time string
 * Example: "2026-03-16 14:00" -> "14:00"
 */
function getHourLabel(timeStr) {
  if (!timeStr || typeof timeStr !== 'string') return null;
  const parts = timeStr.split(' ');
  return parts[1] || timeStr;
}

/**
 * Build simple hourly item for Home Screen
 */
function transformHomeHourlyItem(hour) {
  if (!hour) return null;

  return {
    time: getHourLabel(hour.time),
    tempC: hour.temp_c ?? null,
    tempF: hour.temp_f ?? null,
    icon: normalizeIcon(safe(hour, 'condition.icon')),
    conditionText: safe(hour, 'condition.text'),
    chanceOfRain: hour.chance_of_rain ?? 0,
    willItRain: hour.will_it_rain ?? 0,
    windKph: hour.wind_kph ?? null,
  };
}

/**
 * Build simple next-day forecast card item
 */
function transformHomeDailyCard(dayItem) {
  if (!dayItem) return null;

  return {
    date: dayItem.date ?? null,
    dayName: new Date(dayItem.date).toLocaleDateString('en-US', {
      weekday: 'short',
    }),
    icon: normalizeIcon(safe(dayItem, 'day.condition.icon')),
    conditionText: safe(dayItem, 'day.condition.text'),
    minTempC: safe(dayItem, 'day.mintemp_c'),
    maxTempC: safe(dayItem, 'day.maxtemp_c'),
    minTempF: safe(dayItem, 'day.mintemp_f'),
    maxTempF: safe(dayItem, 'day.maxtemp_f'),
    chanceOfRain: safe(dayItem, 'day.daily_chance_of_rain', 0),
  };
}

/**
 * Build highlight cards data
 */
function transformHomeHighlights(current, todayForecastDay) {
  return {
    feelsLikeC: current?.feelslike_c ?? null,
    feelsLikeF: current?.feelslike_f ?? null,
    humidity: current?.humidity ?? null,
    windKph: current?.wind_kph ?? null,
    windMph: current?.wind_mph ?? null,
    uv: current?.uv ?? null,
    visibilityKm: current?.vis_km ?? null,
    visibilityMiles: current?.vis_miles ?? null,
    pressureMb: current?.pressure_mb ?? null,
    pressureIn: current?.pressure_in ?? null,
    precipitationMm: current?.precip_mm ?? null,
    precipitationIn: current?.precip_in ?? null,
    airQuality: transformAirQuality(current?.air_quality),
    today: {
      maxTempC: safe(todayForecastDay, 'day.maxtemp_c'),
      minTempC: safe(todayForecastDay, 'day.mintemp_c'),
      maxTempF: safe(todayForecastDay, 'day.maxtemp_f'),
      minTempF: safe(todayForecastDay, 'day.mintemp_f'),
      avgHumidity: safe(todayForecastDay, 'day.avghumidity'),
      chanceOfRain: safe(todayForecastDay, 'day.daily_chance_of_rain', 0),
      uv: safe(todayForecastDay, 'day.uv'),
    },
  };
}

/**
 * MAIN: Transform Home Screen weather response
 * Optimized for frontend home page
 */
function transformHomeWeatherResponse(data) {
  const location = transformLocation(data?.location);
  const current = transformCurrent(data?.current);
  const forecastDays = safe(data, 'forecast.forecastday', []);
  const todayForecastDay = forecastDays[0] || null;

  return {
    location,
    current,
    
    forecast: {
      days: forecastDays.map((item, index) =>
        transformForecastDay(item, {
          includeHours: index === 0, // chỉ include hours cho ngày hôm nay
        })
      ),
    },

    highlights: transformHomeHighlights(current, todayForecastDay),

    astronomy: {
      sunrise: safe(todayForecastDay, 'astro.sunrise'),
      sunset: safe(todayForecastDay, 'astro.sunset'),
      moonrise: safe(todayForecastDay, 'astro.moonrise'),
      moonset: safe(todayForecastDay, 'astro.moonset'),
      moonPhase: safe(todayForecastDay, 'astro.moon_phase'),
      moonIllumination: safe(todayForecastDay, 'astro.moon_illumination'),
    },

    alerts: transformAlerts(data?.alerts),

    meta: {
      provider: 'WeatherAPI',
      generatedAt: new Date().toISOString(),
    },
  };
}

export {
  transformCurrentWeather,
  transformForecastWeather,
  transformFullWeatherResponse,
  transformAstronomy,
  transformTimeZone,
  transformHistoryWeather,
  transformFutureWeather,
  transformMarineWeather,
  transformSportsWeather,
  transformSearchResults,
  transformIPLocation,
  transformHomeWeatherResponse,
};