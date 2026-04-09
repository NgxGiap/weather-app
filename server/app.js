import express from 'express';
import cors from 'cors';
import weatherRoutes from './routes/weather.routes.js';
import { apiRateLimiter } from './middleware/rateLimiter.js';
import { successResponse } from './utils/apiResponse.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: process.env.CORS_ORIGIN || ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
}));
app.use('/api', apiRateLimiter);

app.get('/', (req, res) => {
  return successResponse(res, 'Weather App API is running', {
    service: 'weather-app-api',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      weather: '/api/weather',
    },
  });
});

app.get('/api/health', (req, res) => {
  return successResponse(res, 'API is healthy', {
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/weather', weatherRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;