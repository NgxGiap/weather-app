import dotenv from 'dotenv';

dotenv.config();

const env = {
  PORT: process.env.PORT || 3000,
  WEATHER_API_KEY: process.env.WEATHER_API_KEY || '',
  WEATHER_API_BASE_URL:
    process.env.WEATHER_API_BASE_URL || 'https://api.weatherapi.com/v1',
};

export default env;