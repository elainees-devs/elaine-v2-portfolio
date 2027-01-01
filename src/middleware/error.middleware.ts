import { AppError } from "@/shared/errors/app.error";
import { IErrorOuput } from "@/shared/types/outputs";
import type { ErrorRequestHandler } from "express";

export const errorMiddleware: ErrorRequestHandler = (
  error,
  _req,
  res,
  _next
) => {
  const isOperationalError = error instanceof AppError;

  const statusCode =
    isOperationalError &&
    Number.isInteger(error.statusCode) &&
    error.statusCode >= 400 &&
    error.statusCode <= 599
      ? error.statusCode
      : 500;

  const response: IErrorOuput = {
    success: false,
    message: isOperationalError
      ? error.message
      : "Internal server error",
  };

  if (statusCode === 500) {
    console.error(error);
  }

  res.status(statusCode).json(response);
};