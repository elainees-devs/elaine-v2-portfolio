import { AppError } from "@/shared/errors/app.error";
import type { RequestHandler } from "express";
import { ZodError, type ZodType } from "zod";

export const validateRequest = (
  schema: ZodType
): RequestHandler => {
  return async (req, res, next) => {
    try {
      const validatedData = await schema.parseAsync({
        body: req.body,
        params: req.params,
        query: req.query,
      });

      res.locals.validatedData = validatedData;

      next();
    } catch (error) {
      if (error instanceof ZodError) {
        next(
          new AppError("Validation failed", 400, {
            cause: error,
          })
        );
        return;
      }

      next(error);
    }
  };
};