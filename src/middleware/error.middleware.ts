import { AppError } from "@/shared/errors/app.error";
import { IErrorOuput } from "@/shared/types/outputs";

import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";

function extractZodError(error: unknown): ZodError | null {
  if (error instanceof ZodError) {
    return error;
  }

  if (
    error instanceof AppError &&
    error.cause instanceof ZodError
  ) {
    return error.cause;
  }

  return null;
}

export const errorMiddleware: ErrorRequestHandler = (
  error,
  _req,
  res,
  _next
) => {
  void _next;

  const isAppError = error instanceof AppError;
  const zodError = extractZodError(error);

  const statusCode =
    zodError !== null
      ? 400
      : isAppError &&
          Number.isInteger(error.statusCode) &&
          error.statusCode >= 400 &&
          error.statusCode <= 599
      ? error.statusCode
      : 500;

  const response: IErrorOuput = {
    success: false,
    message: isAppError
      ? error.message
      : "Internal server error",
  };

  if (zodError !== null) {
    response.errors = zodError.issues.reduce<
      Record<string, string[]>
    >((errors, issue) => {
      const field = issue.path.join(".") || "_";

      errors[field] ??= [];
      errors[field].push(issue.message);

      return errors;
    }, {});
  }

  if (statusCode === 500) {
    console.error(error);
  }

  res.status(statusCode).json(response);
};