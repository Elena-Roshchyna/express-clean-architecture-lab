import type { NextFunction, Request, Response } from 'express';
import { AppError } from '../../shared/errors/app-error.js';

export function requireJsonMiddleware(
    req: Request,
    _res: Response,
    next: NextFunction,
): void {
    const contentType = req.header("content-type");

    if (!contentType || !contentType.includes("application/json")) {
    return next(
      new AppError("Unsupported Media Type: Content-Type must be application/json", 415)
    );
  }

  
  next();
}