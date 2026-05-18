import { Request, Response } from 'express';

const getHealthStatus = (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
};

export const healthController = {
  getHealthStatus,
};
