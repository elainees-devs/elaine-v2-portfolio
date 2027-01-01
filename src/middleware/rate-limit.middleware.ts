import { rateLimit } from "express-rate-limit";
import { AppError } from "@/shared/errors/app.error";

export const apiRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,

  standardHeaders: true,
  legacyHeaders: false,

  handler: (_req, _res, next) => {
    next(
      new AppError(
        "Too many requests. Please try again later.",
        429
      )
    );
  },
});

export const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,

  standardHeaders: true,
  legacyHeaders: false,

  handler: (_req, _res, next) => {
    next(
      new AppError(
        "Too many authentication attempts. Please try again later.",
        429
      )
    );
  },
});