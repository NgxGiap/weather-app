import rateLimit from 'express-rate-limit';

export const apiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 phút
  max: 100, // tối đa 100 request mỗi 15 phút
  standardHeaders: true, // trả về rate limit info trong headers
  legacyHeaders: false, // không dùng X-RateLimit-* headers cũ
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again later.',
    code: 'TOO_MANY_REQUESTS',
  },
});
