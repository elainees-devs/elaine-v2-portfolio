
import { IErrorOuput } from "@/shared/types/outputs";
import type { ErrorRequestHandler } from "express";

export const errorMiddleware: ErrorRequestHandler = (
  error,
  req,
  res,
  next
) => {
  const statusCode = error.statusCode || 500;

  const response: IErrorOuput = {
    success: false,
    message:
      statusCode === 500
        ? "Internal server error"
        : error.message,
  };

  if (statusCode === 500) {
    console.error(error);
  }

  res.status(statusCode).json(response);
};