import { AppError } from "@/shared/errors/app.error";
import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";



interface JwtPayload {
  userId: string;
}

export const authMiddleware: RequestHandler = (
  req,
  res,
  next
) => {
  try {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
      throw new AppError("Authentication required", 401);
    }

    const token = authorization.split(" ")[1];

    if (!token) {
      throw new AppError("Invalid authorization token", 401);
    }

    const secret = process.env.JWT_ACCESS_SECRET;

    if (!secret) {
      throw new AppError("Authentication configuration error", 500);
    }

    const decoded = jwt.verify(token, secret);

    if (
      typeof decoded === "string" ||
      typeof decoded.userId !== "string"
    ) {
      throw new AppError("Invalid authentication token", 401);
    }

    req.user = {
      userId: decoded.userId,
    };

    next();
  } catch (error) {
    if (error instanceof AppError) {
      next(error);
      return;
    }

    if (
      error instanceof jwt.JsonWebTokenError ||
      error instanceof jwt.TokenExpiredError
    ) {
      next(new AppError("Invalid or expired token", 401));
      return;
    }

    next(error);
  }
};