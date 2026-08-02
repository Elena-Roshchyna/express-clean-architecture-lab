import { randomUUID } from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';

declare global {
    namespace Express {
        interface Request {
            requestId?: string;
        }
    }
}

export function requestIdMiddleware(
    req: Request,
    _res: Response,
    next: NextFunction
): void {

    req.requestId = randomUUID();

    next();
}
