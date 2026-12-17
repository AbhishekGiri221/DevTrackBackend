import { ErrorRequestHandler } from "express";
import jwt from "jsonwebtoken";
import { AppError } from "../utils/AppError";
import { ZodError } from "zod";


interface ErrorBody {
    code: string;
    message: string;
    details?: unknown;
}

export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
    let status = 500;
    let body: ErrorBody = { code: 'INTERNAL_ERROR', message: 'Something went wrong. Please try again.' };

    if (err instanceof AppError) {
        status = err.statusCode;
        body = { code: err.code, message: err.message, details: err.details }
    } else if (err instanceof ZodError) {
        status = 400;
        body = {
            code: 'VALIDATION_ERROR',
            message: 'Some of the information you provided is invalid.',
            details: err.issues.map((issue) => ({ path: issue.path.join('.'), message: issue.message })),
        };
    }
   else if (err?.type === 'entity.parse.failed') {
    status = 400;
    body = { code: 'INVALID_JSON', message: 'Request body contains invalid JSON.' };
  } else if (err?.type === 'entity.too.large') {
    status = 413;
    body = { code: 'PAYLOAD_TOO_LARGE', message: 'Request body is too large.' };
  } else if (err instanceof jwt.TokenExpiredError) {
    status = 401;
    body = { code: 'TOKEN_EXPIRED', message: 'Your session has expired. Please sign in again.' };
  } else if (err instanceof jwt.JsonWebTokenError) {
    status = 401;
    body = { code: 'INVALID_TOKEN', message: 'Invalid authentication token.' };
  } 

  res.status(status).json({ error: body });
};
