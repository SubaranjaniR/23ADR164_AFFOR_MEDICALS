import { Request, Response } from 'express';
import { notificationService } from '../services/notificationService';
import { asyncHandler } from '../middleware/asyncHandler';

const getTopNotifications = asyncHandler(async (_req: Request, res: Response) => {
  const notifications = await notificationService.getTopNotifications();

  return res.status(200).json({ notifications });
});

export const notificationsController = {
  getTopNotifications,
};
