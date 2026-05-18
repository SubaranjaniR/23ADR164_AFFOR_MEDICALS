import { Request, Response, NextFunction } from 'express';

export const logger = (req: Request, res: Response, next: NextFunction) => {
  const startedAt = process.hrtime();

  res.on('finish', () => {
    const [seconds, nanoseconds] = process.hrtime(startedAt);
    const durationMs = (seconds * 1000 + nanoseconds / 1e6).toFixed(2);

    console.log(
      `${new Date().toISOString()} | ${req.method} ${req.originalUrl} | ${res.statusCode} | ${durationMs}ms`
    );
  });

  next();
};
