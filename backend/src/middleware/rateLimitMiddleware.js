import { rateLimit } from "express-rate-limit";

export const createRateLimitMiddleware = (options = {}) =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (_req, res) => {
      res.status(429).json({
        message: "Too many requests, please try again later.",
      });
    },
    ...options,
  });

export const rateLimitMiddleware = createRateLimitMiddleware();
