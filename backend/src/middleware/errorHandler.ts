import { Request, Response, NextFunction } from 'express';
import { config } from '../config';

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error(err);

  return res.status(500).json({
    status: 'error',
    message: 'An unexpected error occurred while processing the request.',
    details: config.NODE_ENV === 'development' ? err.message : undefined,
  });
};
