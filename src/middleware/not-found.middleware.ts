import { AppError } from "@/shared/errors/app.error";
import type { RequestHandler } from "express";

export const notFoundMiddleware: RequestHandler = (
  req,
  _res,
  next
) => {
  next(
    new AppError(
      `Route ${req.method} ${req.originalUrl} not found`,
      404
    )
  );
};