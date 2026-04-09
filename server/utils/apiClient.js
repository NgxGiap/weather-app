import axios from 'axios';
import env from '../config/env.js';

const apiClient = axios.create({
  baseURL: env.WEATHER_API_BASE_URL,
  timeout: 10000, // 10 giây
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;